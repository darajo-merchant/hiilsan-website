import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
await p.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
await p.evaluate(() => document.querySelectorAll('.sc-card')[2].scrollIntoView({ block: 'start' }));
const t0 = Date.now();
for (const t of [0.6, 1.3, 2.0, 2.6, 3.4, 4.2, 6.0]) {
  await new Promise(r => setTimeout(r, t * 1000 - (Date.now() - t0)));
  await p.screenshot({ path: out + `sc2_${t}.png` });
}
console.log('armed', await p.$$eval('.sc-card', cs => cs.map(c => c.className)));
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://127.0.0.1:3211/so/', { waitUntil: 'networkidle0' });
await p.evaluate(() => document.querySelector('.sc-card').scrollIntoView({ block: 'start' }));
await new Promise(r => setTimeout(r, 6000));
await p.screenshot({ path: out + 'sc_m.png' });
console.log('overflow', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
console.log('errors', JSON.stringify(errs)); await b.close();

