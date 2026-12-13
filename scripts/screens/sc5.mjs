import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 3000)); await p.screenshot({ path: out + 'c_hero.png' });
for (const [i, n] of [[0,'a'],[1,'b'],[3,'c']]) {
  await p.evaluate((i) => { const c = document.querySelectorAll('.sc-card')[i]; window.scrollTo(0, c.getBoundingClientRect().top + scrollY - 70); }, i);
  await new Promise(r => setTimeout(r, 7800)); await p.screenshot({ path: out + `c_${n}.png` });
}
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
await p.evaluate(() => document.querySelectorAll('.sc-card')[1].scrollIntoView({ block: 'start' }));
await new Promise(r => setTimeout(r, 5000)); await p.screenshot({ path: out + 'c_m.png' });
console.log('overflow', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
console.log('errors', JSON.stringify(errs)); await b.close();
