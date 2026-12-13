import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' }); await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/hero_new.png' });
await b.close();
