import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 375, height: 812 });
await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
const H = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < H; y += 900) { await p.evaluate(y => scrollTo(0, y), y); await new Promise(r => setTimeout(r, 250)); }
await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/mfull.png', fullPage: true });
await b.close();

