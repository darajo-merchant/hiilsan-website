import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
for (const path of ['/', '/so/']) for (const w of [1440, 1100, 820, 390]) {
  await p.setViewport({ width: w, height: 900 });
  await p.goto('http://127.0.0.1:3211' + path, { waitUntil: 'networkidle0' });
  const r = await p.evaluate(() => [...document.querySelectorAll('.sc-card__title')].map(t => {
    const lh = parseFloat(getComputedStyle(t).lineHeight); return `${Math.round(t.getBoundingClientRect().height / lh)}L ${t.closest('.sc-card--full') ? 'full' : 'half'} ${t.textContent.slice(0, 28)}`; }));
  console.log(path, w, '|', r.join(' | '));
}
await b.close();
