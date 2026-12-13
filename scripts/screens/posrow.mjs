import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
for (const [w, h, dpr, n] of [[1440, 900, 1, 'd'], [390, 844, 2, 'm']]) {
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
  await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
  await p.evaluate(async () => { const v = document.querySelector('.row__visual--photo'); scrollTo(0, v.getBoundingClientRect().top + scrollY - (innerWidth > 1000 ? 200 : 120)); });
  await new Promise(r => setTimeout(r, 2500));
  await p.screenshot({ path: out + `posrow_${n}.png` });
}
console.log('overflow', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)); await b.close();
