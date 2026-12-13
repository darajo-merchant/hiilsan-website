// Copies the plan prices from the Hiilsan app into src/content/plans.json, so the
// website shows the prices and the first cycle the platform set (Billing > Plans).
// Runs before every production build. If the app can't be reached or answers with
// anything unexpected, the saved file is kept and the build goes on.
// Run on its own: npm run sync:plans   Other source: PLANS_URL=https://... npm run sync:plans
import { readFile, writeFile } from "node:fs/promises";

const URL_ =
  process.env.PLANS_URL ?? "https://www.hiilsans.com/api/public/plans";
const FILE = new URL("../src/content/plans.json", import.meta.url);

async function main() {
  const warn = async (why) => {
    const saved = JSON.parse(await readFile(FILE, "utf8"));
    console.warn(`\n!! Plan prices NOT updated: ${why}`);
    if (process.env.REQUIRE_SYNC === "1") {
      // The automatic deploy (GitHub Actions) runs because prices changed: publishing the old
      // ones would hide that, so it fails and the run shows red instead.
      console.warn("!! REQUIRE_SYNC=1: stopping instead of publishing the saved prices.\n");
      process.exitCode = 1;
      return false;
    }
    if (!saved.synced_at && process.env.ALLOW_UNSYNCED !== "1") {
      // The saved file still holds the app's code defaults, which may not be the live prices.
      console.error(
        "!! The saved prices have never come from the live app, so the deploy stops here.\n!! Deploy the app first, or set ALLOW_UNSYNCED=1 to publish the saved prices anyway.\n",
      );
      process.exitCode = 1;
      return false;
    }
    console.warn(
      `!! The site will use the prices saved on ${saved.synced_at ?? "(never synced)"}.\n`,
    );
    return false;
  };

  let d;
  let from = URL_;
  if (process.env.PLANS_JSON) {
    // GitHub Actions: the app sends its prices with the rebuild request, because
    // Cloudflare refuses requests to the app from GitHub's servers (403).
    from = "the app's rebuild request";
    try {
      d = JSON.parse(process.env.PLANS_JSON);
    } catch {
      return warn("PLANS_JSON could not be read as JSON");
    }
  } else {
    let res;
    try {
      res = await fetch(URL_, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(10000),
        redirect: "error",
      });
    } catch (e) {
      return warn(`could not reach ${URL_} (${e.cause?.code ?? e.name})`);
    }
    if (!res.ok) return warn(`${URL_} answered ${res.status}`);
    if (!(res.headers.get("content-type") ?? "").includes("application/json"))
      return warn("the answer was not JSON (a sign-in or error page?)");

    try {
      d = await res.json();
    } catch {
      return warn("the answer could not be read as JSON");
    }
  }

  const cents = (n) => Number.isInteger(n) && n >= 0 && n <= 1_000_000;
  const ok =
    d &&
    d.currency === "USD" &&
    ["monthly", "yearly"].includes(d.default_cycle) &&
    Number.isInteger(d.yearly_saving) &&
    d.yearly_saving >= 0 &&
    d.yearly_saving < 100 &&
    Array.isArray(d.plans) &&
    d.plans.length >= 1 &&
    d.plans.length <= 4 &&
    d.plans.every(
      (p) =>
        /^[a-z]{2,20}$/.test(p.key) &&
        typeof p.name === "string" &&
        p.name.length <= 30 &&
        Number.isInteger(p.seats) &&
        p.seats > 0 &&
        cents(p.monthly) &&
        cents(p.yearly) &&
        p.yearly <= p.monthly,
    ) &&
    d.plans.some((p) => p.key === d.popular);
  if (!ok) return warn("the answer did not look like a plan list");

  const next = {
    source: from === URL_ ? URL_ : "https://www.hiilsans.com/api/public/plans (sent by the app)",
    synced_at: new Date().toISOString(),
    currency: d.currency,
    default_cycle: d.default_cycle,
    yearly_saving: d.yearly_saving,
    popular: d.popular,
    plans: d.plans.map(({ key, name, seats, monthly, yearly }) => ({
      key,
      name,
      seats,
      monthly,
      yearly,
    })),
  };

  const before = JSON.parse(await readFile(FILE, "utf8"));
  const same =
    JSON.stringify({ ...before, source: 0, synced_at: 0 }) ===
    JSON.stringify({ ...next, source: 0, synced_at: 0 });
  await writeFile(FILE, JSON.stringify(next, null, 2) + "\n");
  const line = next.plans
    .map((p) => `${p.name} $${p.monthly / 100}/$${p.yearly / 100}`)
    .join(", ");
  console.log(
    `Plan prices ${same ? "unchanged" : "UPDATED"}: ${line}; shown first: ${next.default_cycle}`,
  );
  return true;
}

await main();
