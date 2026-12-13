import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
const y = await p.evaluate(() => document.querySelector('#features .rows').getBoundingClientRect().top + scrollY);
await p.evaluate((y) => scrollTo(0, y - 80), y); await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/features.png', clip: { x: 0, y: y - 80, width: 1440, height: 1900 }, captureBeyondViewport: true });
await b.close();
