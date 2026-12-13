export async function digest(value) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}

// Keep jobs independent of the contact record which Laravel clears on import.
export async function queueJob(db, secret, key, channel, lang, destination) {
  const normalized = channel === "email" ? destination.toLowerCase() : destination.replace(/\D/g, "");
  const recipient = await digest(secret + ":" + channel + ":" + normalized);
  return db.prepare(`INSERT OR IGNORE INTO demo_delivery (id,channel,lang,destination,recipient_key)
    SELECT id,?,?,?,? FROM demo_inbox WHERE submission = ?
    AND (SELECT COUNT(*) FROM demo_delivery WHERE recipient_key = ? AND created > unixepoch()-3600) < 3`)
    .bind(channel, lang, destination, recipient, key, recipient);
}

export async function claim(db, channel) {
  const lease = crypto.randomUUID();
  const job = await db.prepare(`UPDATE demo_delivery SET lease=?, due=unixepoch()+300, attempts=attempts+1
    WHERE channel=? AND id=(
      SELECT d.id FROM demo_delivery d JOIN demo_tracking t ON t.id=d.id
      WHERE d.destination IS NOT NULL AND d.channel=? AND d.due<=unixepoch()
      AND (t.expires IS NULL OR t.expires>unixepoch())
      ORDER BY d.due LIMIT 1
    ) RETURNING id,lang,destination`).bind(lease, channel, channel).first();
  if (!job) return null;
  const { submission } = await db.prepare("SELECT submission FROM demo_inbox WHERE id=?").bind(job.id).first();
  const token = await digest("tracking:" + submission);
  const link = "https://hiilsans.com/" + (job.lang === "so" ? "so/" : "") + "track/#" + token;
  const somali = job.lang === "so";
  const subject = somali ? "Hiilsan — Codsigaaga waan helnay" : "Hiilsan — We received your demo request";
  const text = somali
    ? "Waad ku mahadsan tahay codsigaaga. Kooxdayadu way kula soo xiriiri doontaa.\n\nLa soco codsigaaga\n" + link + "\n\nXiriirkan adiga oo keliya ayaa loogu talagalay."
    : "Thanks for requesting a Hiilsan demo. Our team will be in touch.\n\nTrack your request\n" + link + "\n\nKeep this link private. Anyone with it can view your request status.";
  return { id: job.id, lease, destination: job.destination, subject, text };
}

export async function finish(db, channel, job, failure = null) {
  if (!failure) {
    await db.prepare(`UPDATE demo_delivery SET sent=unixepoch(), destination=NULL, lease=NULL, failure=NULL
      WHERE id=? AND channel=? AND lease=?`).bind(job.id, channel, job.lease).run();
  } else {
    await db.prepare(`UPDATE demo_delivery SET lease=NULL, failure=?,
      due=unixepoch()+min(3600,60*(1 << min(6,attempts-1)))
      WHERE id=? AND channel=? AND lease=?`).bind(failure, job.id, channel, job.lease).run();
  }
}
