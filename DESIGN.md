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
  pinned homepage story on every screen size (Journey.tsx, section 8); a short one-time build of
  the hero till after load.
- Not allowed: looping animation, parallax on text, scroll speed changes beyond
  Lenis smoothing, hover zoom, cursor effects, counters that spin. The homepage story
  is the one exception: its words rise in and the owner's total counts up once.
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
- Large headings (H2, inner page titles, the story) rise from behind a clean edge, once, 1 s,
  `expo.out`. Cards step forward from 97% with the usual entrance. Not on the home hero.
- Text hover, one behaviour on every page: a heading fills with purple from left to right
  (teal on dark), body text goes from grey to ink, a list point turns purple. Pointing at a
  card fills its heading. Not on the home hero, not inside screens, not on touch.
- Demo and sign-in pages: the side panel is the same light canvas panel (1px line, radius 16) with a flat capture of the real till or dashboard, never a dark slab or a rendered device photo. The step bar uses ink, not purple.
- Home hero: one example card (invoice, quote, statement, sales) in front of the real dashboard, with a detail box, a matching notification and a demo pointer that presses the action. 5.4 s per example, pause/play and tabs under the frame; reduced motion hides the pointer and leaves manual tabs. The faint dot grid inside the hero frame and the corner ticks on its detail box are allowed there as illustration texture, nowhere else.
- Demo receipts inside the Table 5 story may copy the app's own receipt wording, including its closing thank-you line.

## 8. Premium pass (2026-12-25)

The owner asked for a more premium, modern and simple site, in the manner of large
digital-first brands. These rules apply on top of section 7 and win where they differ.
The home hero (headline and HeroScene) is not part of this pass and stays as it is.

- Type carries the page. H2 runs from 36 to 72px at -0.035em, inner page titles from 44 to
  96px, the closing line from 40 to 88px. Weight stays at 600. H2 beside text is one step smaller.
- Sections use 144px vertical padding on wide screens and 80px on phones.
- One large picture per page: the till on its terminal, edge to edge (TillBanner). It opens
  from a framed picture to the full width while it scrolls in (Features page).
- Hiilsan is the system, never the restaurant. A short introduction above the story says what it is
  and for whom, the story says "your guests", "your kitchen", "your cashier", and the cafe's own
  things (uniform, table code, guest menu) carry no Hiilsan logo. The logo is only on the software:
  the till and the order slip.
- The homepage story (Journey.tsx, text in content/journey.ts) follows order 0778 from
  Table 5 to the kitchen, the till, the payment and the owner's phone. One order slip stays
  on screen the whole way; the place around it changes. The table, kitchen and
  till are plain flat drawings that say what the place is, with nothing decorative. One heading and at most two
  sentences per place. Kitchen tickets list food only, never drinks. At the table a
  guest's hand scans the code, chooses from the menu and sends the order, once and by
  itself, drawn in brand purple and teal at the owner's request. In the kitchen the cook
  takes the slip, reads it, hangs it back and makes the shawarma and fries; at the till the
  cashier checks the bill line by line and confirms it; at the
  payment the guest's hand taps the button and the bill turns paid. All three move along with the scroll
  and finish by themselves when it stops. Touch is shown as touch: a hand continues the line of its arm, a pressed button gives way, the slip moves only once it is held, leans into its way and the kitchen rail takes its weight. On hover a highlight glides along the step
  bar, the slip lifts slightly and a payment name turns teal; this story is the one
  exception to the hover rule in section 7. With reduced motion,
  without scripts or in a window under 560px high the five places are stacked.
- The one dark band is the payment scene of that story and names the ways to pay as
  small outlined labels under a normal heading (the owner found the very large names too big). Teal is used there only for "and more" and for the way used and the paid slip.
- Text is not put in boxes. The notebook comparison and the long business list are lists with
  hairlines. Panels that hold a screen are plain canvas, radius 28, no outline.
- Buttons and the question helper are pills.
- The closing call to action is a canvas band across the page with one line and one button.
- Each idea is told in full on one page and at most once, in short, on the homepage.
  Homepage: hero, the Table 5 story, business types, prices with their limits, three
  questions, demo. The starting steps are on How it works, the full tour on Features, plan contents on Pricing.
- Business types on the homepage (BusinessList.tsx, 2026-12-26) are light purple cards that stack under the
  header as the page scrolls. Each has one line icon, drawn by the scroll: 6 px purple round lines, white
  inside, one teal part that moves once drawn. The owner asked for icons instead of photos here.
- Book a demo (EntryPreview.tsx, 2026-12-26) is quiet on purpose: the form on white, and beside it, on a light purple
  rounded panel, a phone (DemoPhone.tsx) typing an example into the same form. Once the visitor starts, it shows
  their own answers. Small screens show only the form. Example phone numbers use X's, never digits that look real.
