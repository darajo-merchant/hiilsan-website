import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
await p.setViewport({ width: 1440, height: 1100, deviceScaleFactor: 1 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
for (const [i, name] of [[0,'r1'],[2,'r2'],[4,'r3']]) {
  await p.evaluate((i) => { const c = document.querySelectorAll('.sc-card')[i]; window.scrollTo(0, c.getBoundingClientRect().top + scrollY - 80); }, i);
  await new Promise(r => setTimeout(r, 300));
  await p.evaluate((i) => { const c = document.querySelectorAll('.sc-card')[i]; const cs=[...document.querySelectorAll('.sc-card')].slice(i, i+2); cs.forEach(c=>{c.classList.remove('is-on'); void c.offsetWidth; c.classList.add('is-on');}); }, i);
  const t0 = Date.now();
  for (const t of [1.2, 2.5, 6.0]) { await new Promise(r => setTimeout(r, t*1000 - (Date.now()-t0))); await p.screenshot({ path: out + `v_${name}_${t}.png` }); }
}
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
await p.evaluate(() => document.querySelectorAll('.sc-card')[4].scrollIntoView({ block: 'start' }));
await new Promise(r => setTimeout(r, 6000));
await p.screenshot({ path: out + 'v_m.png' });
console.log('overflow', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
console.log('errors', JSON.stringify(errs)); await b.close();
