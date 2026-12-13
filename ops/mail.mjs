import { claim, finish } from "./delivery.mjs";

const mailWorker = {
  // Private Pages service binding. No public URL or recipient parameters.
  async fetch(request, env) {
    if (request.method !== "POST") return new Response(null, { status: 405 });
    const db = env.DEMO_DB;
    await db.prepare("DELETE FROM demo_delivery WHERE created < unixepoch()-7776000 OR (sent IS NOT NULL AND NOT EXISTS (SELECT 1 FROM demo_tracking WHERE demo_tracking.id=demo_delivery.id))").run();
    for (let i = 0; i < 8; i++) {
      const job = await claim(db, "email");
      if (!job) break;
      try {
        await env.MAIL.send({
          from: { name: "Hiilsan", email: "requests@notify.hiilsans.com" },
          to: job.destination,
          subject: job.subject,
          text: job.text,
        });
      } catch (error) {
        const reason = /^E_[A-Z_]+$/.test(error.code) ? error.code : "send_failed";
        await finish(db, "email", job, reason);
        continue;
      }
      await finish(db, "email", job);
    }
    return new Response(null, { status: 204 });
  },
};

export default mailWorker;
