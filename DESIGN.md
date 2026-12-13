# Hiilsan website: DESIGN.md (v2, 2026-12-09)

The design rules for the public Hiilsan website (hiilsans.com). Forked from the
Darajo website DESIGN.md v1 (`docs/website/DESIGN.md` in the app repo). Everything
in v1 still applies unless this file changes it. The four changes are brand
colours, type, motion and naming.

The app itself (app.hiilsans.com) keeps its own design system. This site never
changes the app.

## 1. What changed from v1, and why

| Area | v1 | v2 | Why |
|---|---|---|---|
| Colours | Darajo purple #3B3BB7, light blue #50BDD6 | Hiilsan purple #492BA5, teal #47D1C1 | Rebrand to Hiilsan (2026-12-06), brand book v1.1 |
| Type | Sora 600 + Plus Jakarta Sans | Uncut Sans (variable, 400 to 600), self-hosted | Brand font of the Hiilsan lockup |
| Stack | Laravel Blade + Alpine | Next.js 16 (static export), React, TypeScript | Owner decision 2026-12-09; site hosted apart from the app |
| Motion | No animation libraries, 300 ms max, no scroll effects | GSAP + ScrollTrigger + Lenis, scroll-linked product story allowed | Owner asked for a premium site with smooth scroll animation (2026-12-09) |
| Name | Darajo, Darajo Solutions in small print | Hiilsan only. Darajo appears nowhere | Owner decision 2026-12-06 |

Carried over unchanged: the claims register and voice rules (`CONTENT.md`),
accessibility (v1 section 11), RTL rules (v1 section 13), spacing scale, radii,
borders instead of shadows, one action colour per view.

## 2. Colour tokens

| Token | Hex | Use |
|---|---|---|
| `--hs-purple-50` | #F3F0FB | Tinted bands, icon tiles, selected chips |
| `--hs-purple-100` | #E5DEF6 | Hover on tinted items |
| `--hs-purple-600` | #492BA5 | The one action colour: primary button, links, focus outline |
| `--hs-purple-700` | #3A2187 | Primary hover and pressed |
| `--hs-purple-900` | #21134F | Brand text on purple-50 |
| `--hs-teal` | #47D1C1 | Highlight only: marks, dots, underlines, accents on dark |
| `--hs-teal-50` | #E7F8F6 | Soft tile behind teal marks |
| `--hs-teal-700` | #0F7A6E | Small status text such as "Paid" |
| `--hs-night` | #120B2E | The one dark band per page and the footer |
| `--hs-on-night` | #FFFFFF | Text on night |
| `--hs-on-night-muted` | #B7B0CF | Secondary text on night |

Neutrals (cool, owner choice 2026-12-10): canvas #F6F7F9, surface #FFFFFF, surface-2 #FBFBFC, wash #EEF0F4,
line #E4E6EC, line-strong #D3D6DE, field #8A90A0, ink #0E1220, ink-2 #3D4454, muted #5F6675.

Radii: chip 6, button 8, field 10, media 12 (screens and mock objects inside a card), card 16.
One card: canvas background, 1px line, radius 16, no shadow; hover darkens the line only.
On a canvas section the card is white. No shadows, gradients, dot patterns or skewed slabs.

### Contrast (computed 2026-12-09, WCAG 2.2)

| Pair | Ratio | Passes |
|---|---|---|
| White on purple-600 | 9.7:1 | AAA |
| Purple-600 on white | 9.7:1 | AAA |
| Teal on white | 1.9:1 | Fails: teal is never text or a text background on light surfaces |
| Teal on night | 10.0:1 | AAA: teal may label things on the dark band |
| Ink on teal | 9.9:1 | AAA |
| Teal-700 on white | 5.2:1 | AA text |
| On-night-muted on night | 8.9:1 | AAA |

No gradients on text or buttons. One soft radial glow is allowed behind the
product visual on the dark band only, at 20% opacity or less.

## 3. Type

Uncut Sans variable, one woff2 file (`src/fonts/UncutSans-VF.woff2`, 43 KB),
loaded with `next/font/local`, `display: swap`. Licence: to be checked before
launch, because serving the font file on a public site counts as redistribution.

| Role | Weight | Size desktop / mobile | Line height | Tracking |
|---|---|---|---|---|
| Display (home h1) | 600 | 68 / 40px (clamp) | 1.04 | -0.03em |
| H2 | 600 | 44 / 30px (clamp) | 1.1 | -0.02em |
| H3 | 600 | 24 / 20px | 1.25 | -0.01em |
| Lead | 400 | 20 / 18px | 1.5 | 0 |
| Body | 400 | 16px | 1.6 | 0 |
| Eyebrow | 500, uppercase | 13px | 1.4 | 0.08em |
| Button | 500 | 15px | 1 | 0 |

## 4. Motion

Motion explains the product. It never decorates.

- Libraries: GSAP 3 with ScrollTrigger, and Lenis for smooth wheel scrolling.
- Durations: 150 ms colour changes, 200 to 300 ms menus, 500 to 800 ms entrance
  of a section, scrubbed scroll timelines for the product story.
- Easing: `power3.out` for entrances, `none` while scrubbing.
- Allowed: one-time fade and 16 to 24px rise of below-the-fold content; the
  pinned product story on screens 1024px and wider (the order goes from till to
  kitchen to payment to receipt as the visitor scrolls); a short one-time build of
  the hero till after load.
- Not allowed: looping animation, parallax on text, scroll speed changes beyond
  Lenis smoothing, hover zoom, cursor effects, counters that spin.
- The hero headline, lead and buttons are visible in the HTML before any script
  runs. Nothing above the fold starts at opacity 0 in server HTML.
- `prefers-reduced-motion: reduce`: Lenis is not started, no GSAP timelines run,
  every section shows its final state.

## 5. Product visuals

Product screens are built as HTML and CSS components with fictional data
(Riverside Cafe, cashier Amina, prices in USD), matching the brand book art. They
stay sharp at every size and can animate. Real captures, when used, come from a
demo business on the local work copy, never from a live business.

## 6. Hosting and URLs

- Static export (`output: 'export'`), hosted on Cloudflare Pages at hiilsans.com.
- English at `/`, Somali at `/so/`. Each page has `hreflang` en, so and x-default.
- The app moves to app.hiilsans.com. "Sign in" and "Request a demo" link there
  until the website has its own demo form.

## 7. Refinement pass (2026-12-13)

The owner asked for a calmer, more professional look with fewer signs of a
generated template. These rules now apply on top of sections 2 to 5.

- Purple is only for the primary button, links and the focus outline. Labels,
  step numbers, roles and the selected tab are neutral (ink or muted). Check marks
  in lists are teal-700.
- No small coloured label above a heading. Context goes in the lead under it.
- Cards in the feature showcase have one heading and a plain description line.
  No fake window bars and no arrow buttons in the corner; the whole card is the link.
- The hero shows a flat capture of the real screen in a plain frame (1px line,
  radius 16). No device renders.
- The closing call to action is a canvas panel with a line, not a purple band.
  The footer stays the one dark band.
- The popular plan is marked by its primary button, a 1px ink line and a neutral
  tag. The billing toggle is a neutral segmented control.
- The question helper button is a secondary button (white, line, ink text), so
  "Book a demo" stays the one main action on every view.
- Sections use 96px vertical padding on wide screens. Two white sections in a row
  share one gap.
- One entrance motion everywhere: fade and 20px rise, 0.7 s, `power3.out`, 0.08 s
  stagger in groups. Hovers change colour or a line, never size.
- Demo and sign-in pages: the side panel is the same light canvas panel (1px line, radius 16) with a flat capture of the real till or dashboard, never a dark slab or a rendered device photo. The step bar uses ink, not purple.
- Home hero: the real dashboard capture sits behind, running off the right edge and drifting slowly. One document card (invoice, quotation, statement, report) turns in with a 3D rotation, rests with a slow turn, then turns out; a notification card for the same event slides in at the top right. About 5 s per document. Cards are flat white with a 1px line and fictional sample data. Clicking a tab stops the rotation; nothing moves under reduced motion or while the hero is off screen. This is the one exception to the no-carousel rule.
