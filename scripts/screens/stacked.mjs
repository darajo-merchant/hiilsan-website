import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1366, height: 700 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
const el = await p.$('.sale__steps'); await el.scrollIntoView(); await new Promise(r => setTimeout(r, 2500));
for (const i of [0,1,2]) { const f = await p.$(`.sale__step[data-step="${i}"]`); await f.scrollIntoView(); await new Promise(r => setTimeout(r, 1200)); }
await el.screenshot({ path: out + 'stacked.png' });
await b.close();
