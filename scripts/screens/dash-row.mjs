import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
for (const [w,h] of [[1440,900],[390,844]]) {
const p = await b.newPage(); await p.setViewport({ width: w, height: h });
await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
const r = await p.evaluate(() => { const e = document.querySelector('.row__visual--insights').closest('.row'); e.scrollIntoView(); const b = e.getBoundingClientRect(); return { y: b.top + scrollY, h: b.height }; });
await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: `C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/dash-${w}.png`, clip: { x: 0, y: r.y - 40, width: w, height: r.h + 80 }, captureBeyondViewport: true });
}
await b.close();


