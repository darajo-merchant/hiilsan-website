import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
console.log(await p.evaluate(() => { const bd = document.querySelector('.sc-card__body'); const ch = bd.querySelector('.sc-chrome'); const cs = getComputedStyle(bd); const c2 = getComputedStyle(ch); return { w: c2.width, ml: c2.marginLeft, mr: c2.marginRight, pos: c2.position, left: c2.left, maxw: c2.maxWidth, justify: c2.justifySelf, cls: ch.className, parentCls: ch.parentElement.className }; }));
await b.close();

