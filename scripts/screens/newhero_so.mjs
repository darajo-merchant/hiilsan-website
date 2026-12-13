import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
for (const [w,h,dpr,n] of [[390,844,2,'m'],[1440,900,1,'d']]) {
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
  await p.goto('http://127.0.0.1:3211/so/', { waitUntil: 'networkidle0' }); await new Promise(r => setTimeout(r, 3500));
  await p.screenshot({ path: out + 'newhero_so_' + n + '.png', fullPage: false, clip: { x: 0, y: 0, width: w, height: n==='m' ? 1400 : 1500 }, captureBeyondViewport: true });
  console.log(n, await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
}
console.log('errors', JSON.stringify(errs)); await b.close();


