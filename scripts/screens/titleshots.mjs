import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/qr/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
for (const [w, tag] of [[1440, 'd'], [390, 'm']]) {
  await p.setViewport({ width: w, height: 900, deviceScaleFactor: tag === 'm' ? 2 : 1 });
  await p.goto('http://127.0.0.1:3211/', { waitUntil: 'networkidle0' });
  const heads = await p.$$('.sc-card--full .sc-card__head');
  for (let i = 1; i < heads.length; i++) await heads[i].screenshot({ path: `${out}title_${tag}_${i}.png` });
}
await b.close();
