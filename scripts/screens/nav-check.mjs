import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
for (const w of [1024, 1180, 1280, 1440]) for (const u of ['/contact/', '/so/contact/']) {
  await p.setViewport({ width: w, height: 800 }); await p.goto('http://127.0.0.1:3211' + u, { waitUntil: 'networkidle0' });
  console.log(w, u, JSON.stringify(await p.evaluate(() => { const n = document.querySelector('.header__nav'); const e = document.querySelector('.header__end'); const nr = n.getBoundingClientRect(), er = e.getBoundingClientRect(); return { shown: getComputedStyle(n).display, navRight: Math.round(nr.right), endLeft: Math.round(er.left), wraps: [...n.querySelectorAll('a')].some(a => a.getClientRects().length > 1) }; })));
}
await b.close();

