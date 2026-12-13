// Cropped captures for the "Follow one sale" story. Run after a fresh seed.
import { launch, as, go, shot, clickText, sleep, OUT } from './lib.mjs';

// Screenshot the card around a heading: walk up from the heading until the box is card-sized.
async function shotCard(page, headingRe, name, minH = 160) {
  const box = await page.evaluate((src, minH) => {
    const r = new RegExp(src);
    const h = [...document.querySelectorAll('h1,h2,h3,h4,div,span')].find((e) => e.children.length === 0 && r.test(e.textContent.trim()) && e.offsetParent);
    if (!h) return null;
    let el = h;
    while (el.parentElement && el.getBoundingClientRect().height < minH) el = el.parentElement;
    el.scrollIntoView({ block: 'center' });
    const b = el.getBoundingClientRect();
    return { x: b.x, y: b.y, width: b.width, height: b.height };
  }, headingRe.source, minH);
  if (!box) throw new Error('no card ' + headingRe);
  await sleep(400);
  const b2 = await page.evaluate((src, minH) => {
    const r = new RegExp(src);
    const h = [...document.querySelectorAll('h1,h2,h3,h4,div,span')].find((e) => e.children.length === 0 && r.test(e.textContent.trim()) && e.offsetParent);
    let el = h;
    while (el.parentElement && el.getBoundingClientRect().height < minH) el = el.parentElement;
    const b = el.getBoundingClientRect();
    return { x: b.x - 1, y: b.y - 1, width: b.width + 2, height: b.height + 2 };
  }, headingRe.source, minH);
  await shot(page, name, b2);
}

const b = await launch();
try {
  const owner = await as(b, 'riverside_owner');
  await go(owner, '/dashboard');
  await shotCard(owner, /^Branch performance/, 'c-owner-branch-before', 200);

  // Step 1: the waiter on a phone.
  const wp = await as(b, 'riverside_waiter', { width: 390, height: 844, scale: 3 });
  await go(wp, '/restaurant/take');
  await wp.click('button[aria-label^="Table 4,"]'); await sleep(1500);
  await clickText(wp, /Tea and coffee/);
  await wp.click('[aria-label="Add Shaah"]'); await sleep(300);
  await wp.click('[aria-label="Add Shaah"]'); await sleep(700);
  await shot(wp, 'c-waiter-phone-menu');
  await clickText(wp, /View order/); await sleep(900);
  await shot(wp, 'c-waiter-phone-cart');
  await clickText(wp, /^\s*Send/); await sleep(2200);
  await shot(wp, 'c-waiter-phone-sent');

  // Step 2: the cashier records EVC Plus.
  const c = await as(b, 'riverside_cashier');
  await go(c, '/restaurant/take');
  await c.click('button[aria-label^="Table 4,"]'); await sleep(2000);
  await clickText(c, /^Bill\s+1 guest/).catch(() => {});
  await sleep(800);
  await shot(c, 'c-cashier-bill', '.wp-sheet');
  await clickText(c, /Charge table/); await sleep(1200);
  await clickText(c, /EVC Plus/, 'button.wp-method'); await sleep(700);
  await shot(c, 'c-cashier-evc', '.wp-dlg.wp-pay');
  await clickText(c, /Confirm/); await sleep(2500);
  await shot(c, 'c-cashier-paid', '.wp-dlg[aria-label="Paid"]');

  // Step 3: the owner's branch total and the order in Recent orders.
  await go(owner, '/dashboard');
  await shotCard(owner, /^Branch performance/, 'c-owner-branch-after', 200);
  await shotCard(owner, /^Recent orders$/, 'c-owner-recent', 300);

  // Other screens, full view.
  for (const [path, name] of [['/pos', 'c-pos'], ['/credit', 'c-credit'], ['/insights', 'c-insights']]) {
    await go(owner, path); await shot(owner, name);
  }
  console.log('done', OUT);
} finally {
  await b.close();
}
