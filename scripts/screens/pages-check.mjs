import puppeteer from 'puppeteer-core';
const out = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/site/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => (m.type()==='error'||m.type()==='warning') && errs.push(p.url()+' '+m.text()));
for (const path of ['/', '/how-it-works/', '/features/', '/businesses/', '/pricing/', '/questions/', '/so/businesses/', '/so/questions/', '/about/', '/so/about/', '/contact/', '/so/contact/', '/privacy/', '/terms/']) {
  for (const [w,h] of [[1440,900],[375,812]]) {
    await p.setViewport({ width: w, height: h });
    const r = await p.goto('http://127.0.0.1:3211' + path, { waitUntil: 'networkidle0' });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) { await p.evaluate(y => scrollTo(0, y), y); await new Promise(r => setTimeout(r, 120)); }
    await new Promise(r => setTimeout(r, 800));
    const info = await p.evaluate(() => ({ ov: document.documentElement.scrollWidth > innerWidth, h1: document.querySelectorAll('h1').length, cur: document.querySelector('[aria-current=page]')?.textContent, title: document.title }));
    console.log(r.status(), w, path, JSON.stringify(info));
    if (w === 1440 && path !== '/') await p.screenshot({ path: out + 'pg' + path.replace(/\//g, '_') + '.png', fullPage: true });
  }
}
console.log('errors', JSON.stringify(errs)); await b.close();


