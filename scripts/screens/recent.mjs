import { launch, as, go, shot, sleep } from './lib.mjs';
const b = await launch();
try {
  const o = await as(b, 'riverside_owner');
  await go(o, '/dashboard');
  const box = await o.evaluate(async () => {
    const h = [...document.querySelectorAll('h3')].find((e) => e.textContent.trim() === 'Recent orders');
    const card = h.closest('.rd-h').parentElement;
    card.scrollIntoView({ block: 'center' });
    await new Promise((r) => setTimeout(r, 400));
    const r = card.getBoundingClientRect();
    return { x: r.x - 1, y: r.y + window.scrollY - 1, width: r.width + 2, height: Math.min(r.height + 2, 420) };
  });
  await shot(o, 'c-owner-recent', box);
} finally { await b.close(); }

