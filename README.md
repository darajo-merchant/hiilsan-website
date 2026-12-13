# Hiilsan website

The public website for hiilsans.com. Next.js 16 (static export), React, TypeScript,
GSAP + ScrollTrigger + Lenis. Design rules: `DESIGN.md`. All text: `src/content/copy.ts`.

```
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm start        # preview the build at http://127.0.0.1:3211
```

## Production deployment

Run `npm run deploy:production` from the project root with Wrangler authenticated to the Cloudflare account that owns `hiilsan-website`. The command builds the static export and, on success, deploys `out/` to the Pages project’s `main` branch.

## Layout

- `src/app/(en)/` English at `/`, `src/app/so/` Somali at `/so/`. Each is its own root layout.
- `src/components/HomePage.tsx` the home page, built from `Mocks.tsx` (product screens in HTML, fictional Riverside Cafe data).
- `src/components/Motion.tsx` every animation. Nothing runs under reduced motion.
- `public/brand/` logo, mark and icons from the Hiilsan brand book.

## Before going live

1. Somali text is a first draft. A native speaker checks `so` in `src/content/copy.ts`.
2. The links point at `https://app.hiilsans.com` (sign in, request a demo, privacy, terms). The app has to move to that address first.
3. The footer email `hello@hiilsans.com` needs a Cloudflare Email Routing rule, or a change to an address that already works.
4. Deploy `out/` to Cloudflare Pages and point hiilsans.com at it.

## Product screenshots

The screens on the home page are real Hiilsan screens from a demo cafe ("Riverside Cafe") in the test database, never a live business.

1. Seed: `php scripts/screens/seed-riverside.php D:\darajo-integrity-work <logins-file>` (refuses to run unless the database is the `_test_claude` one).
2. Start the app on port 8012 (launch entry "darajo-work-screens"), then run `capture2.mjs`, `recent.mjs` and `hero.mjs` in `scripts/screens/`.
3. `node scripts/screens/optimize.mjs` writes AVIF and WebP files to `public/screens/` and regenerates `src/content/screens.ts`.
4. `node scripts/screens/check-site.mjs <w> <h> <motion|reduce> [path]` screenshots the built site while scrolling through "Follow one sale".
