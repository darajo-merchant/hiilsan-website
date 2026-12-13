import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 760 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' }); await new Promise(r => setTimeout(r, 2500)); await p.evaluate(() => scrollTo(0, 470)); await new Promise(r => setTimeout(r, 400));
await p.screenshot({ path: 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/hero_mockup.png' });
console.log('strip present:', await p.evaluate(() => !!document.querySelector('.paystrip')));
await b.close();

