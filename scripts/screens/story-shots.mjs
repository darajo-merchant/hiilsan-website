import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
const errs = []; p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', e => errs.push(e.message));
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
const { top, h } = await p.evaluate(() => { const r = document.querySelector('.sale__steps').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
for (const [n, f] of [[1, 0.2], [2, 0.55], [3, 0.92]]) {
  await p.evaluate(y => scrollTo(0, y), top - 900 * 0.55 + h * f);
  await new Promise(r => setTimeout(r, 1800));
  await p.screenshot({ path: out + 'step' + n + '.png' });
}
await p.setViewport({ width: 375, height: 812 });
await p.goto('http://127.0.0.1:3211/so/', { waitUntil: 'networkidle0' });
const t2 = await p.evaluate(() => document.querySelector('.sale__step[data-step="2"]').getBoundingClientRect().top + scrollY);
await p.evaluate(y => scrollTo(0, y), t2 - 20); await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: out + 'm-step3.png' });
console.log('errors', JSON.stringify(errs));
await b.close();
