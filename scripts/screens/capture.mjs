import { launch, as, go, shot, clickText, dumpButtons, sleep } from './lib.mjs';

const b = await launch();
const log = (...a) => console.log(...a);
try {
  // Owner before
  const owner = await as(b, 'riverside_owner');
  await go(owner, '/dashboard');
  log('title', await owner.title());
  await shot(owner, 'owner-before');

  // Waiter on a phone
  const wp = await as(b, 'riverside_waiter', { width: 390, height: 844, scale: 3 });
  await go(wp, '/restaurant/take');
  await shot(wp, 'waiter-phone-floor');
  await wp.click('button[aria-label^="Table 4,"]'); await sleep(1500);
  await clickText(wp, /^\s*Menu/).catch(() => {});
  await clickText(wp, /Tea and coffee/).catch((e) => log('chip', e.message));
  await wp.click('[aria-label="Add Shaah"]'); await sleep(300);
  await wp.click('[aria-label="Add Shaah"]'); await sleep(700);
  await shot(wp, 'waiter-phone-menu');
  log('phone', JSON.stringify((await dumpButtons(wp)).slice(-12)));

  // Waiter on desktop builds the same order and sends it (the phone order is left unsent).
  const w = await as(b, 'riverside_waiter');
  await go(w, '/restaurant/take');
  await w.click('button[aria-label^="Table 4,"]'); await sleep(1500);
  await clickText(w, /Tea and coffee/);
  await w.click('[aria-label="Add Shaah"]'); await sleep(300);
  await w.click('[aria-label="Add Shaah"]'); await sleep(700);
  await shot(w, 'waiter-cart');
  await clickText(w, /^\s*Send/); await sleep(2000);
  await shot(w, 'waiter-sent');

  // Cashier takes EVC Plus
  const c = await as(b, 'riverside_cashier');
  await go(c, '/restaurant/take');
  await shot(c, 'cashier-floor');
  await c.click('button[aria-label^="Table 4,"]'); await sleep(2000);
  await clickText(c, /^Bill\s+1 guest/).catch(() => {});
  await sleep(800);
  await shot(c, 'cashier-bill');
  await clickText(c, /Charge table/); await sleep(1200);
  await clickText(c, /EVC Plus/, 'button.wp-method'); await sleep(700);
  await shot(c, 'cashier-evc');
  await clickText(c, /Confirm/); await sleep(2500);
  await shot(c, 'cashier-paid');

  // Owner after
  await go(owner, '/dashboard');
  await shot(owner, 'owner-after');
  await owner.evaluate(() => window.scrollTo(0, 700)); await sleep(600);
  await shot(owner, 'owner-after-lower');

  // Other important screens
  for (const [path, name] of [['/pos', 'pos'], ['/credit', 'credit'], ['/register', 'register'], ['/insights', 'insights'], ['/reports', 'reports'], ['/products', 'products'], ['/restaurant/kitchen', 'kitchen']]) {
    try { await go(owner, path); await shot(owner, 'more-' + name); log(name, owner.url()); } catch (e) { log('fail', path, e.message); }
  }
} finally {
  await b.close();
}
