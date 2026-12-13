import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
for (const [u, n] of [['', 'home'], ['pricing/', 'pricing'], ['contact/', 'contact']]) {
  await p.goto('http://127.0.0.1:3211/' + u, { waitUntil: 'networkidle0' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
  await new Promise(r => setTimeout(r, 1500));
  await p.screenshot({ path: out + `ds_${n}.png`, fullPage: true });
}
await b.close();
