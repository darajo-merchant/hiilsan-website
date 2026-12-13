import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
for (const [w,h,u] of [[1366,620,'/'],[1700,700,'/'],[1440,900,'/how-it-works/']]) {
  await p.setViewport({ width: w, height: h });
  await p.goto('http://127.0.0.1:3211' + u, { waitUntil: 'networkidle0' });
  const top = await p.evaluate(() => document.querySelector('.sale__grid').getBoundingClientRect().top + scrollY);
  for (const [k, f] of [['a',-0.3],['b',0.1],['c',0.5],['d',0.95],['e',1.3]]) {
    const y = Math.round(top - 120 + f * h * 2.4);
    for (let s = 0; s <= 8; s++) { await p.evaluate(y => window.scrollTo(0, y), y - 200 + s * 25); await new Promise(r => setTimeout(r, 60)); }
    await new Promise(r => setTimeout(r, 1400));
    const st = await p.evaluate(() => ({ live: !!document.querySelector('.sale--live'), active: document.querySelector('.sale__step.is-active')?.dataset.step, gridTop: Math.round(document.querySelector('.sale__grid').getBoundingClientRect().top), gridH: Math.round(document.querySelector('.sale__grid').getBoundingClientRect().height), fill: getComputedStyle(document.querySelector('.sale__rail-fill')).transform }));
    console.log(w, h, k, JSON.stringify(st));
    await p.screenshot({ path: `${out}pin_${w}_${k}.png` });
  }
}
console.log('errors', JSON.stringify(errs)); await b.close();

