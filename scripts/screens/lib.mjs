import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

export const BASE = 'http://127.0.0.1:8012';
export const OUT = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/shots/raw';
fs.mkdirSync(OUT, { recursive: true });
const pw = fs.readFileSync('C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/riverside-logins.txt', 'utf8').match(/password: (\S+)/)[1];

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  return puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--force-color-profile=srgb', '--hide-scrollbars'],
  });
}

export async function as(browser, user, { width = 1440, height = 900, scale = 2 } = {}) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: scale });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(BASE + '/login', { waitUntil: 'networkidle2' });
  await page.evaluate(() => localStorage.setItem('cookie-ok', '1'));
  await page.type('input[name=username], input[name=login], input[type=text]', user);
  await page.type('input[type=password]', pw);
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.innerText.trim() === 'Login').click())]);
  // hide the cookie notice if it is still there
  await page.addStyleTag({ content: '[aria-label=Cookies]{display:none!important}' }).catch(() => {});
  return page;
}

export async function go(page, path) {
  await page.goto(BASE + path, { waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: '[aria-label=Cookies],.cookie-bar{display:none!important}' }).catch(() => {});
  await sleep(900);
}

export async function shot(page, name, clip) {
  const file = `${OUT}/${name}.png`;
  if (typeof clip === 'string') {
    const el = await page.$(clip);
    await el.screenshot({ path: file });
  } else {
    await page.screenshot({ path: file, clip });
  }
  console.log('shot', name);
}

export async function clickText(page, re, sel = 'button, a, [role=button]') {
  const ok = await page.evaluate((src, sel) => {
    const r = new RegExp(src);
    const el = [...document.querySelectorAll(sel)].find((e) => e.offsetParent && !e.disabled && r.test(e.innerText || e.getAttribute('aria-label') || ''));
    if (el) { el.click(); return true; }
    return false;
  }, re.source, sel);
  if (!ok) throw new Error('not found: ' + re);
  await sleep(900);
}

export async function dumpButtons(page) {
  return page.evaluate(() => [...document.querySelectorAll('button, a, [role=button]')].filter((e) => e.offsetParent).map((e) => (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 120));
}
