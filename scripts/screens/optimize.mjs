// Turns the raw captures into AVIF + WebP files in public/screens and writes
// src/content/screens.ts with their sizes. Run from the repo root:
//   node scripts/screens/optimize.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const RAW = 'scripts/screens/raw/';
const OUT = 'public/screens/';
fs.mkdirSync(OUT, { recursive: true });

// name: [source, crop in source pixels or null, output widths, optional white boxes to hide text]
const jobs = {
  // Owner dashboard (user capture), without the window title bar and the sidebar (business and owner name).
  hero: ['c-owner-dashboard.png', { left: 335, top: 40, width: 1545, height: 977 }, [960, 1545]],
  'waiter-cart': ['c-waiter-phone-cart.png', null, [390, 780]],
  'waiter-sent': ['c-waiter-phone-sent.png', null, [390, 780]],
  'cashier-evc': ['c-cashier-evc.png', null, [460, 920]],
  'cashier-paid': ['c-cashier-paid.png', null, [440, 880]],
  'branch-before': ['c-owner-branch-before.png', null, [1138, 2276]],
  'branch-after': ['c-owner-branch-after.png', null, [1138, 2276]],
  'owner-recent': ['c-owner-recent.png', null, [715, 1430]],
  // User-supplied till capture with product photos; top bar cropped off so the old business name does not show.
  // The user's own run: Table 5, Canjeero + Shuwaarmo, $2.63, EVC Plus, sale 0778.
  // Phone status bars are cropped off; the 'Farah Abdi Farah (me)' row is painted over.
  'u-menu': ['c-u-menu.jpg', { left: 0, top: 68, width: 498, height: 1012 }, [498]],
  'u-order': ['c-u-order.jpg', { left: 0, top: 68, width: 498, height: 1012 }, [498], [{ left: 0, top: 858, width: 498, height: 66 }]],
  'u-paid': ['c-u-paid.jpg', { left: 0, top: 534, width: 498, height: 546 }, [498]],
  // Step 3: the Main Branch card with the section header, and the top two recent orders.
  // The printed receipt for 0778: the staff name and the KES line are painted over.
  'u-receipt': ['c-u-receipt.jpg', { left: 139, top: 425, width: 645, height: 1336 }, [323, 645], [{ left: 20, top: 120, width: 605, height: 42 }, { left: 20, top: 738, width: 605, height: 44 }]],
  'u-branch': ['c-u-branch.png', { left: 14, top: 16, width: 760, height: 248 }, [760, 1520]],
  'u-recent': ['c-u-recent.png', { left: 8, top: 8, width: 954, height: 218 }, [477, 954]],
  pos: ['c-pos-photos.webp', { left: 0, top: 78, width: 1898, height: 828 }, [960, 1600]],
  // Table picker from the till, cropped to the dialog without its Cancel button.
  tables: ['c-table-picker.png', { left: 534, top: 82, width: 838, height: 664 }, [560, 838]],
  // Phone receipt, cropped to start below the 'Served by' line so no staff name shows.
  receipt: ['c-phone-receipt.jpg', { left: 76, top: 286, width: 346, height: 714 }, [346]],
  // Phone payment sheet, cropped to the sheet (the blurred page behind it shows a staff name).
  'phone-pay': ['c-phone-pay.jpg', { left: 0, top: 462, width: 498, height: 618 }, [498]],
  // Owner dashboard, without the sidebar (business and owner name). The demo's month-on-month
  // drop (badge and note) is covered because it reflects test data, not the product.
  dashboard: ['c-dashboard.png', { left: 340, top: 0, width: 1540, height: 885 }, [960, 1540], [{ left: 200, top: 82, width: 270, height: 40 }, { left: 28, top: 434, width: 924, height: 64 }]],
  // CRM without the sidebar. The two red month-on-month badges (and their 'vs' captions)
  // come from test data and are covered.
  crm: ['c-crm.png', { left: 335, top: 20, width: 1545, height: 780 }, [960, 1545], [{ left: 468, top: 129, width: 96, height: 28 }, { left: 420, top: 166, width: 120, height: 24 }, { left: 800, top: 201, width: 96, height: 28 }, { left: 800, top: 230, width: 104, height: 24 }]],
  // The user's own Deyn page: summary and history, sidebar and customer header cropped off,
  // staff names painted over. The statement page has the shop name and the customer line painted over.
  credit: ['c-u-credit.png', { left: 350, top: 180, width: 1528, height: 658 }, [960, 1528], [{ left: 1500, top: 310, width: 28, height: 76 }, { left: 154, top: 368, width: 160, height: 25 }, { left: 154, top: 494, width: 160, height: 25 }, { left: 154, top: 620, width: 160, height: 25 }]],
  statement: ['c-u-statement.png', { left: 409, top: 85, width: 601, height: 750 }, [300, 601], [{ left: 60, top: 4, width: 100, height: 42 }, { left: 80, top: 70, width: 300, height: 19 }]],
  insights: ['c-insights.png', null, [960, 1600, 2400]],
};

const meta = {};
for (const [name, [src, crop, widths, redact = []]] of Object.entries(jobs)) {
  const cropped = await (crop ? sharp(RAW + src).extract(crop) : sharp(RAW + src)).png().toBuffer();
  const white = (r) => ({ input: { create: { width: r.width, height: r.height, channels: 3, background: '#ffffff' } }, left: r.left, top: r.top });
  const m = await sharp(cropped).composite(redact.map(white)).png().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = m.info;
  for (const ow of widths) {
    const r = () => sharp(m.data).resize({ width: ow });
    await r().webp({ quality: 82, effort: 6 }).toFile(`${OUT}${name}-${ow}.webp`);
    await r().avif({ quality: 58, effort: 6 }).toFile(`${OUT}${name}-${ow}.avif`);
  }
  meta[name] = { w, h, widths };
  console.log(name, w, h);
}

const ts = `// Generated by scripts/screens/optimize.mjs. Do not edit by hand.
export type Screen = { w: number; h: number; widths: number[] };
export const screens = ${JSON.stringify(meta, null, 2)} as const satisfies Record<string, Screen>;
export type ScreenName = keyof typeof screens;
`;
fs.writeFileSync('src/content/screens.ts', ts);
