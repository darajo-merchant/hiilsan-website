// Visual check of the built site (node scripts/serve-out.mjs 3211 must be running).
// node scripts/screens/check-site.mjs <width> <height> <reduce|motion> [path]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const [w = 1440, h = 900, mode = 'motion', path = '/'] = process.argv.slice(2);
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site';
fs.mkdirSync(out, { recursive: true });
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const p = await b.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: mode === 'reduce' ? 'reduce' : 'no-preference' }]);
  await p.goto('http://127.0.0.1:3211' + path, { waitUntil: 'networkidle0' });
  await sleep(2500);
  const tag = `${w}x${h}-${mode}`;
  await p.screenshot({ path: `${out}/${tag}-0hero.png` });
  const info = await p.evaluate(() => {
    const s = document.querySelector('.sale');
    const steps = document.querySelector('.sale__steps');
    return {
      live: s.classList.contains('sale--live'),
      saleTop: s.getBoundingClientRect().top + scrollY,
      stepsTop: steps.getBoundingClientRect().top + scrollY,
      stepsH: steps.offsetHeight,
      overflowX: document.documentElement.scrollWidth > innerWidth,
      hidden: [...document.querySelectorAll('.hs-pending')].length,
    };
  });
  console.log(tag, JSON.stringify(info));
  const stops = info.live ? [0.02, 0.2, 0.45, 0.62, 0.8, 0.98] : [0, 0.33, 0.66, 1];
  let i = 1;
  for (const f of stops) {
    const y = info.live ? info.stepsTop - h * 0.55 + f * info.stepsH : info.saleTop + f * info.stepsH;
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await sleep(1400);
    await p.screenshot({ path: `${out}/${tag}-${i++}.png` });
  }
  console.log('errors', JSON.stringify(errors));
} finally {
  await b.close();
}
