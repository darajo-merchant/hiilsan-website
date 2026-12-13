import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage();
for (const w of [1440, 390]) for (const path of ['/', '/so/']) {
  await p.setViewport({ width: w, height: 900 });
  await p.goto('http://127.0.0.1:3211' + path, { waitUntil: 'networkidle0' });
  const r = await p.evaluate(() => {
    const st = document.querySelector('.sc-ai'); const o = st.getBoundingClientRect(); const z = parseFloat(getComputedStyle(st).zoom) || 1;
    const c = (sel, i = 0) => { const e = document.querySelectorAll(sel)[i]; const r = e.getBoundingClientRect(); return [Math.round((r.left + r.width / 2 - o.left) / z), Math.round((r.top + r.height / 2 - o.top) / z), Math.round(r.width / z), Math.round(r.height / z)]; };
    const ex = [...document.querySelectorAll('.sc-ai__ex')].map(e => Math.round(e.getBoundingClientRect().height / z));
    const th = Math.round(document.querySelector('.sc-ai__thread').getBoundingClientRect().height / z);
    return { z, send: c('.sc-ai__send'), remind: c('.sc-ai__remind .sc-ai__btn'), confirm: c('.sc-ai__confirm'), ex, th, caps: Math.round(document.querySelector('.sc-ai__caps ul').scrollHeight / z) };
  });
  console.log(w, path, JSON.stringify(r));
}
await b.close();
