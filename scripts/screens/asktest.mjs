import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/qr/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function askText(q) {
  await p.click('#ask-input', { clickCount: 3 }); await p.type('#ask-input', q); await p.keyboard.press('Enter'); await wait(800);
  return p.evaluate(() => { const bots = document.querySelectorAll('.ask__bot'); return bots[bots.length - 1].innerText.split('\n')[0].slice(0, 70); });
}
for (const [path, w, tag, qs] of [
  ['/', 1440, 'en_d', ['does it work offline', 'how much is it per month?', 'Can I use it for my pharmacy', 'do you support zaad', 'I want to talk to someone', 'can I import from excel', 'is my data safe']],
  ['/so/', 1440, 'so_d', ['imisa ayuu ku kacayaa bishii', 'internetku hadduu go\'o maxaa dhaca', 'dukaan ayaan leeyahay', 'qof la hadal']],
  ['/', 390, 'en_m', ['how do i get started']],
]) {
  await p.setViewport({ width: w, height: w > 500 ? 900 : 844, deviceScaleFactor: w > 500 ? 1 : 2 });
  await p.goto('http://127.0.0.1:3211' + path, { waitUntil: 'networkidle0' });
  await p.evaluate(() => sessionStorage.clear());
  await p.reload({ waitUntil: 'networkidle0' });
  await p.screenshot({ path: `${out}ask_${tag}_0.png` });
  await p.click('.ask__launch'); await wait(400);
  const focused = await p.evaluate(() => document.activeElement?.id);
  await p.screenshot({ path: `${out}ask_${tag}_1.png` });
  await p.click('.ask__chip'); await wait(900);
  await p.screenshot({ path: `${out}ask_${tag}_2.png` });
  const answers = [];
  for (const q of qs) answers.push(`${q} => ${await askText(q)}`);
  await p.screenshot({ path: `${out}ask_${tag}_3.png` });
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  // Persistence across pages, then Escape closes.
  const n1 = await p.$$eval('.ask__bot, .ask__me', e => e.length);
  await p.goto('http://127.0.0.1:3211' + path + 'pricing/', { waitUntil: 'networkidle0' });
  await p.click('.ask__launch'); await wait(300);
  const n2 = await p.$$eval('.ask__bot, .ask__me', e => e.length);
  await p.keyboard.press('Escape'); await wait(200);
  const closed = await p.$('.ask__panel') === null;
  console.log(tag, JSON.stringify({ focused, overflow, kept: n1 === n2, closed }));
  answers.forEach(a => console.log('   ', a));
}
console.log('errors', JSON.stringify(errs));
await b.close();
