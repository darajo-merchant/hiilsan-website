import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs=[]; p.on('pageerror', e => errs.push(e.message));
for (const [w,h,n] of [[1440,900,'cr-d'],[375,812,'cr-m']]) {
await p.setViewport({ width: w, height: h }); await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
const el = (await p.$$('.row'))[1]; await el.scrollIntoView(); await new Promise(r => setTimeout(r, 2000));
await el.screenshot({ path: out + n + '.png' }); }
console.log('errors', JSON.stringify(errs)); await b.close();
