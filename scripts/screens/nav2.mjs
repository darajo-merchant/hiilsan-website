import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
for (const w of [1024, 1100, 1180, 1279, 1280, 1366]) { await p.setViewport({ width: w, height: 800 }); await p.goto('http://127.0.0.1:3211/so/contact/', { waitUntil: 'networkidle0' });
console.log(w, JSON.stringify(await p.evaluate(() => { const e = document.querySelector('.header__end').getBoundingClientRect(); const c = document.querySelector('.header__in').getBoundingClientRect(); return { endRight: Math.round(e.right), inRight: Math.round(c.right), sw: document.documentElement.scrollWidth }; }))); }
await b.close();

