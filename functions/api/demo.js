import { claim, digest, finish, queueJob } from "../../ops/delivery.mjs";

// Cloudflare Pages Function. Only the Laravel importer receives the internal IDs.
const categories = new Set([
  "general", "restaurant", "cafe", "supermarket", "retail", "pharmacy", "hospital",
  "travel", "airline", "ecommerce", "hotel", "electronics", "perfume", "clothing",
  "laundry", "wholesale", "other",
]);
const plans = new Set(["basic", "premium", "pro"]);
const cycles = new Set(["monthly", "yearly"]);
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const reply = (status, data = {}) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });


function validate(body) {
  const limits = { business_name: 150, owner_name: 120, phone: 40, city: 120, email: 150, message: 1000 };
  const data = {};
  for (const [field, limit] of Object.entries(limits)) {
    const value = body[field] ?? "";
    if (typeof value !== "string" || value.length > limit || value.includes("\0")) return null;
    data[field] = value.trim() || null;
  }
  if (!data.business_name || !data.owner_name || !categories.has(body.business_type)) return null;
  if (!/^\+?(?:[0-9] ?){7,15}$/.test(data.phone)) return null;
  if (data.email && !/^[a-zA-Z0-9._%+'-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.email)) return null;
  const staff = body.staff_count;
  if (staff !== null && (!Number.isInteger(staff) || staff < 0 || staff > 100000)) return null;
  // The plan picked on the form: optional, and only from the fixed list.
  const plan = body.plan ?? null;
  if (plan !== null && !plans.has(plan)) return null;
  const cycle = plan === null ? null : body.cycle;
  if (plan !== null && !cycles.has(cycle)) return null;
  return { ...data, business_type: body.business_type, staff_count: staff, plan, cycle };
}

async function enqueue(request, db, secret) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403);
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") return reply(415);
  if (!request.body || Number(request.headers.get("Content-Length")) > 12000) return reply(413);
  const reader = request.body.getReader();
  const buffer = new Uint8Array(12000);
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (length + value.length > buffer.length) {
      await reader.cancel();
      return reply(413);
    }
    buffer.set(value, length);
    length += value.length;
  }
  let body;
  try {
    body = JSON.parse(new TextDecoder().decode(buffer.subarray(0, length)));
  } catch {
    return reply(400);
  }
  if (typeof body?.submission !== "string" || !uuid.test(body.submission)) return reply(400);
  const data = validate(body);
  if (!data) return reply(422);

  const minute = Math.floor(Date.now() / 60000);
  const bucket = await digest(secret + ":" + request.headers.get("CF-Connecting-IP") + ":" + minute);
  const limit = await db.prepare(
    "INSERT INTO demo_limits VALUES (?, ?, 1) ON CONFLICT(bucket) DO UPDATE SET hits = hits + 1 RETURNING hits"
  ).bind(bucket, minute).first();
  if (limit.hits > 6) return reply(429);

  const payload = JSON.stringify(data);
  const key = await digest(body.submission + payload);
  const tracking = await digest("tracking:" + key);
  const linkHash = await digest(tracking);
  const lang = body.locale === "so" ? "so" : "en";
  const jobs = [];
  // Cloudflare Free only permits verified test recipients.
  if (data.email?.toLowerCase() === "info@hiilsans.com") {
    jobs.push(await queueJob(db, secret, key, "email", lang, data.email.toLowerCase()));
  }
  if (body.whatsapp === true) jobs.push(await queueJob(db, secret, key, "whatsapp", lang, data.phone));
  await db.batch([
    db.prepare("DELETE FROM demo_limits WHERE minute < ?").bind(minute - 1),
    db.prepare("DELETE FROM demo_inbox WHERE delivered < unixepoch() - 604800 AND NOT EXISTS (SELECT 1 FROM demo_tracking t WHERE t.id = demo_inbox.id)"),
    db.prepare("INSERT INTO demo_inbox (id, submission, payload, received) VALUES (?, ?, ?, unixepoch()) ON CONFLICT(submission) DO NOTHING")
      .bind(crypto.randomUUID(), key, payload),
    db.prepare("DELETE FROM demo_tracking WHERE expires <= unixepoch()"),
    db.prepare(`INSERT INTO demo_tracking (id, link_hash, business, received)
      SELECT id, ?, ?, received FROM demo_inbox WHERE submission = ?
      ON CONFLICT(link_hash) DO NOTHING`).bind(linkHash, data.business_name, key),
    ...jobs,
  ]);
  return reply(202, { accepted: true, tracking });
}

export async function onRequest({ request, env, waitUntil }) {
  const db = env.DEMO_DB;
  const secret = env.DEMO_SYNC_SECRET;
  if (!db || !secret || secret.length < 32) return reply(503);
  try {
    if (request.method === "POST" && request.headers.has("X-Tracking-Link")) {
      const token = request.headers.get("X-Tracking-Link");
      if (!/^[0-9a-f]{64}$/.test(token)) return reply(404);
      const row = await db.prepare(`SELECT business, received, status, synced FROM demo_tracking
        WHERE link_hash = ? AND (expires IS NULL OR expires > unixepoch())`).bind(await digest(token)).first();
      return row ? reply(200, row) : reply(404);
    }
    if (request.method === "POST") {
      const receipt = await enqueue(request, db, secret);
      if (receipt.ok && env.DEMO_MAIL) {
        waitUntil(env.DEMO_MAIL.fetch("https://mail.internal/dispatch", { method: "POST" }));
      }
      return receipt;
    }
    if (await digest(request.headers.get("Authorization") || "") !== await digest("Bearer " + secret)) return reply(403);
    if (request.method === "PUT") {
      const task = await request.json();
      if (task.action === "claim") return reply(200, { job: await claim(db, "whatsapp") });
      if (!uuid.test(task.id) || !uuid.test(task.lease) || !["sent", "retry"].includes(task.action)) return reply(400);
      await finish(db, "whatsapp", task, task.action === "retry" ? "send_failed" : null);
      return reply(200, { acknowledged: true });
    }
    if (request.method === "GET") {
      // The regular importer poll also retries any outstanding mail deliveries.
      if (env.DEMO_MAIL) waitUntil(env.DEMO_MAIL.fetch("https://mail.internal/dispatch", { method: "POST" }));
      await db.prepare("DELETE FROM demo_tracking WHERE expires <= unixepoch()").run();
      const { results } = await db.prepare(
        "SELECT id, payload FROM demo_inbox WHERE delivered IS NULL ORDER BY received, id LIMIT 25"
      ).all();
      const { results: tracking } = await db.prepare(`SELECT t.id FROM demo_tracking t
        WHERE (expires IS NULL OR expires > unixepoch())
        AND NOT EXISTS (SELECT 1 FROM demo_inbox i WHERE i.id = t.id AND i.delivered IS NULL)
        ORDER BY synced, t.id LIMIT 50`).all();
      return reply(200, { requests: results.map(row => ({ id: row.id, data: JSON.parse(row.payload) })), tracking: tracking.map(row => row.id) });
    }
    if (request.method === "PATCH") {
      const updates = (await request.json())?.updates;
      const allowed = ["pending", "approved", "rejected", "contact"];
      if (!Array.isArray(updates) || !updates.length || updates.length > 75 ||
        !updates.every(item => uuid.test(item.id) && allowed.includes(item.status))) return reply(400);
      await db.batch(updates.map(({ id, status }) => db.prepare(`UPDATE demo_tracking SET
        status = ?, synced = unixepoch(), expires = COALESCE(expires, unixepoch() + 7776000)
        WHERE id = ?`).bind(status, id)));
      return reply(200, { synced: true });
    }
    if (request.method === "DELETE") {
      const body = await request.json().catch(() => null);
      if (!Array.isArray(body?.ids) || !body.ids.length || body.ids.length > 25 || !body.ids.every(id => uuid.test(id))) return reply(400);
      await db.batch(body.ids.map(id => db.prepare(
        "UPDATE demo_inbox SET payload = NULL, delivered = unixepoch() WHERE id = ? AND delivered IS NULL"
      ).bind(id)));
      return reply(200, { acknowledged: true });
    }
    return reply(405);
  } catch {
    return reply(503);
  }
}
