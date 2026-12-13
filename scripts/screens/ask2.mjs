import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/qr/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function say(q) { await p.type('#ask-input', q); await p.keyboard.press('Enter'); await wait(1100); }
for (const [path, tag, qs] of [
  ['/', 'en', ['we are 30 staff', 'do you take paypal?', 'how much is it and does it work offline', 'i have a restaurant', 'tell me more', 'thanks']],
  ['/so/', 'so', ['12 shaqaale ayaan leeyahay', 'zaad ma qaadataan', 'hoteel']],
]) {
  await p.setViewport({ width: 1440, height: 1000 });
  await p.goto('http://127.0.0.1:3211' + path, { waitUntil: 'networkidle0' });
  await p.evaluate(() => sessionStorage.clear()); await p.reload({ waitUntil: 'networkidle0' });
  await p.click('.ask__launch'); await wait(300);
  for (const q of qs) await say(q);
  const log = await p.$eval('.ask__log', el => el.innerText);
  console.log(`---- ${tag}\n${log}`);
  // tall shot of the whole conversation
  await p.$eval('.ask__panel', el => { el.style.height = '2600px'; });
  await p.$eval('.ask', el => { el.style.position = 'absolute'; el.style.bottom = 'auto'; el.style.top = '0px'; });
  const box = await (await p.$('.ask__panel')).boundingBox();
  await p.setViewport({ width: 1440, height: 2800 });
  await p.screenshot({ path: `${out}ask2_${tag}.png`, clip: { x: box.x, y: box.y, width: box.width, height: Math.min(box.height, 2700) } });
}
console.log('errors', JSON.stringify(errs));
await b.close();
