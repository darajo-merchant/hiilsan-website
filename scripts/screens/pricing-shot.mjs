import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
for (const [w,h,url,name] of [[1440,900,'/','pr-desk'],[375,812,'/so/','pr-mob']]) {
  await p.setViewport({ width: w, height: h }); await p.goto('http://127.0.0.1:3211'+url, { waitUntil: 'networkidle0' });
  const el = await p.$('#pricing'); await el.scrollIntoView(); await new Promise(r => setTimeout(r, 2000));
  await el.screenshot({ path: out + name + '.png' });
  console.log(name, await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
}
console.log('errors', JSON.stringify(errs)); await b.close();
