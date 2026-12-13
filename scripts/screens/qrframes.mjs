import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/qr/';
const [w, h, dpr, tag] = process.argv[2] === 'm' ? [390, 844, 2, 'm'] : [1440, 900, 1, 'd'];
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = [];
p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', e => errs.push(e.message));
await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
await p.goto('http://127.0.0.1:3211/' + (process.argv[3] || ''), { waitUntil: 'networkidle0' });
const SEL = process.env.SEL || '.sc-qr';
// Scroll like a visitor (the site's smooth scroll undoes scrollTo), then start the clock when the card arms.
await new Promise(r => setTimeout(r, 800));
// Pin the card on screen instead of scrolling: the site's smooth scroll (Lenis) moves the page
// back in headless Chrome. The card's own scroll trigger then plays it as a visitor would see it.
await p.evaluate((sel) => {
  const c = document.querySelector(sel).closest('.sc-card');
  const r = c.getBoundingClientRect();
  Object.assign(c.style, { position: 'fixed', top: '70px', left: `${r.left}px`, width: `${r.width}px`, zIndex: 9999 });
}, SEL);
await p.waitForFunction((sel) => document.querySelector(sel).closest('.sc-card').classList.contains('is-on'), {}, SEL);
await new Promise(r => setTimeout(r, 900));
const t0 = Date.now() - 900; let i = 0;
const box = await p.evaluate((sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: Math.min(r.height, innerHeight - r.top) }; }, SEL);
for (const t of (process.env.TIMES ? process.env.TIMES.split(',').map(Number) : [0.7, 2.2, 2.7, 3.9, 4.6, 5.45, 6.3, 6.75, 8.6])) {
  const wait = t * 1000 - (Date.now() - t0); if (wait > 0) await new Promise(r => setTimeout(r, wait));
  await p.screenshot({ captureBeyondViewport: false, clip: box, path: `${out}${process.argv[3] ? "so" : ""}${process.env.PRE ?? (process.env.SEL ? "h" : "")}${tag}_${i++}_${t}.png` });
}
console.log('errors', errs, 'overflow', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
await b.close();




