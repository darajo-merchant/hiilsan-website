import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
async function film(w, h, dpr, tag, times, url='http://127.0.0.1:3211/') {
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
  await p.goto(url, { waitUntil: 'networkidle0' });
  await p.evaluate(() => { const c = document.querySelector('.sc-card--full'); window.scrollTo(0, c.getBoundingClientRect().top + scrollY - 70); });
  await new Promise(r => setTimeout(r, 300));
  await p.evaluate(() => { const c = document.querySelector('.sc-card--full'); c.classList.remove('is-on'); void c.offsetWidth; c.classList.add('is-on'); });
  const t0 = Date.now();
  for (const t of times) { await new Promise(r => setTimeout(r, t*1000 - (Date.now()-t0))); await p.screenshot({ path: out + `o_${tag}_${t}.png` }); }
}
await film(1440, 900, 1, 'd', [0.95, 2.8, 4.0, 5.35, 7.2]);
await film(390, 844, 2, 'm', [7.2]);
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
await p.evaluate(() => { const c = document.querySelectorAll('.sc-card')[3]; window.scrollTo(0, c.getBoundingClientRect().top + scrollY - 70); });
await new Promise(r => setTimeout(r, 6500)); await p.screenshot({ path: out + 'o_row3.png' });
console.log('overflow', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
console.log('errors', JSON.stringify(errs)); await b.close();
