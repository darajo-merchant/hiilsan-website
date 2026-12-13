# Plan prices come from the app

Date: 2026-12-13. Written by Claude.

## What changed

- The pricing section (`Pricing` in `src/components/Sections.tsx`, used on the home page and `/pricing/`) shows the plans from `src/content/plans.json`: Basic, Premium and Pro, each monthly or yearly.
- A Monthly / Yearly switch is made of two hidden radio buttons and CSS, so it works without JavaScript. The cycle the platform chose is checked in the built HTML. Both prices sit in one grid cell, so switching never moves the cards.
- The free demo is a band under the plans, so no more than three cards sit in a row.
- The Ask helper's price answer and its plan advice ("we are 8 staff") read the same file. They're `prices()` and `plan()` in `src/content/assistant.ts`, and the component passes the data in, which keeps `assistant.ts` free of runtime imports so `node scripts/assistant/test.mjs` still runs.
- Plan blurbs and extra points are kept in `copy.ts` under `pricing.extras`, keyed by plan key, in both languages. Prices, names and team member counts come only from `plans.json`.

## Where the prices come from

- The app has a public endpoint, `GET /api/public/plans` (`SubscriptionPlan::publicCatalog()`). It returns list prices only, with no offers and no business data.
- In the app, Billing, Plans, the platform admin sets the prices and chooses which cycle is shown first.
- `npm run deploy:production` runs `scripts/sync-plans.mjs` before the build. It checks the answer strictly: JSON only, known keys, whole cents, and yearly never above monthly. If the answer is anything else, it keeps the saved file.
- If the saved file has never been synced from the live app (`synced_at` is null), the deploy stops. `ALLOW_UNSYNCED=1` overrides that.
- `PLANS_URL` points the sync at another source.
- `npm run build` alone never fetches anything.

## Rules

- Don't hand-edit prices in `plans.json`. Change them in the app, then deploy the site.
- Never write prices into copy. Grep for `$` before committing pricing text.
- Deploy the app first. The website sync gets a 404 until the endpoint is live.

## Tests

- `node scripts/assistant/test.mjs`: 103 checks, including plan advice that follows the seat limits.
- App: `tests/Feature/PublicPlansTest.php`.

## Somali to check

New Somali text needs a native speaker to read it:

- the `pricing` block in `copy.ts`: switch labels, billed lines, the demo band, the Basic texts
- `prices()` and `plan()` in `assistant.ts`, and the `ai` topic line about plans
- the pricing page lead in `pages.ts`
