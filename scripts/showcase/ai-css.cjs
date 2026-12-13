// Writes the "Assistant" card styles into globals.css, inside the Showcase block.
// Run: node scripts/showcase/ai-css.cjs   (times must match AI in Showcase.tsx)
// Uses .sc-fact / .sc-safe__title from the Recruitment card (scripts/showcase/hire-css.cjs).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '../../src/app/globals.css');
const EASE = 'cubic-bezier(.2,.7,.2,1)';
const MOVE = 'cubic-bezier(.45,0,.2,1)';
const T = 11;
const P = JSON.parse(fs.readFileSync(path.join(__dirname, 'ai-points.json'), 'utf8').replace(/^\uFEFF/, ''));
const pct = (t) => `${Math.min(100, Math.max(0, (t / T) * 100)).toFixed(2)}%`;
function cursor(name, pts) {
  let k = `@keyframes sc-cur-${name} {\n`;
  for (const [t, x, y, o] of pts) k += `  ${pct(t)} { transform: translate(${x - 2}px, ${y - 2}px); opacity: ${o}; animation-timing-function: ${MOVE}; }\n`;
  return k + '}\n';
}
let ring = `@keyframes sc-ring-ai {\n  0%, 100% { opacity: 0; transform: scale(.3); }\n`;
for (const c of P.clicks) ring += `  ${pct(c - 0.01)} { opacity: 0; transform: scale(.3); }\n  ${pct(c)} { opacity: .5; transform: scale(.3); }\n  ${pct(c + 0.35)} { opacity: 0; transform: scale(1.7); }\n`;
ring += '}\n';
const box = (sel, [l, t, w, h]) => `${sel} { left: ${l}px; top: ${t}px; width: ${w}px; height: ${h}px; }`;

const css = `/* ---- Assistant ---- */
.sc-ai__chat { position: absolute; display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
${box('.sc-ai__chat', P.chat.d)}
.sc-ai__head { display: flex; align-items: center; gap: 8px; height: 42px; padding: 0 14px; border-bottom: 1px solid var(--line); flex: none; }
.sc-ai__head b { font-size: 12.5px; }
.sc-ai__avatar { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 8px; background: var(--hs-purple-50); color: var(--hs-purple-600); }
.sc-ai__online { display: inline-flex; align-items: center; gap: 5px; margin-inline-start: auto; color: var(--muted); font-size: 10px; }
.sc-ai__online::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #15803d; }
.sc-ai__thread { position: relative; flex: 1; overflow: hidden; }
.sc-ai__ex { position: absolute; left: 14px; right: 14px; bottom: 10px; display: flex; flex-direction: column; align-items: flex-start; gap: 7px; }
.sc-ai__me { align-self: flex-end; max-width: 80%; padding: 7px 11px; border-radius: 12px 12px 4px 12px; background: var(--hs-purple-50); color: var(--ink); font-size: 10.5px; line-height: 1.35; }
.sc-ai__dots { display: inline-flex; gap: 3px; padding: 9px 11px; border-radius: 12px; background: var(--wash); }
.sc-ai__dots i { width: 5px; height: 5px; border-radius: 50%; background: var(--muted); opacity: .6; }
.sc-ai__slot { position: relative; width: 92%; }
.sc-ai__slot .sc-ai__dots { position: absolute; left: 0; top: 0; }
.sc-ai__msg { display: grid; gap: 7px; padding: 10px 11px; border: 1px solid var(--line); border-radius: 12px 12px 12px 4px; background: #fff; font-size: 10.5px; line-height: 1.4; color: var(--ink-2); }
.sc-ai__msg p { margin: 0; }
.sc-ai__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.sc-ai__stats span { display: grid; gap: 1px; padding: 6px 8px; border-radius: 8px; background: var(--canvas); }
.sc-ai__stats small { color: var(--muted); font-size: 9px; }
.sc-ai__stats b { color: var(--ink); font-size: 12px; }
.sc-ai__chart { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; height: 54px; }
.sc-ai__chart > span { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 3px; min-height: 0; }
.sc-ai__bar { display: block; width: 100%; border-radius: 3px 3px 1px 1px; background: var(--hs-purple-100, #dedcf6); transform-origin: bottom; }
.sc-ai__chart > span:last-child .sc-ai__bar { background: var(--hs-purple-600); }
.sc-ai__chart small { color: var(--muted); font-size: 8.5px; }
.sc-ai__note { color: var(--muted); font-size: 10px; }
.sc-ai__owed { display: grid; }
.sc-ai__owed li { display: grid; grid-template-columns: 1.4fr 1fr auto; align-items: center; gap: 8px; height: 24px; border-bottom: 1px solid var(--line); font-size: 10px; }
.sc-ai__owed li:last-child { border-bottom: 0; }
.sc-ai__owed span { color: var(--muted); }
.sc-ai__owed b { color: var(--ink); font-weight: 600; }
.sc-ai__remind, .sc-ai__act { justify-items: start; }
.sc-ai__btn { height: 26px; padding: 0 12px; border-radius: 8px; font-size: 10px; }
.sc-ai__btns { display: inline-flex; gap: 6px; }
.sc-ai__done { display: inline-flex; align-items: center; gap: 5px; min-height: 26px; color: #15803d; font-size: 10px; font-weight: 600; }
.sc-ai__done svg { width: 12px; height: 12px; flex: none; }
.sc-ai__order { display: grid; gap: 3px; padding: 8px 10px; border-radius: 10px; background: var(--canvas); font-size: 10px; }
.sc-ai__order > b { color: var(--ink); font-size: 10.5px; margin-bottom: 2px; }
.sc-ai__order > span { display: flex; justify-content: space-between; }
.sc-ai__total { margin-top: 3px; padding-top: 4px; border-top: 1px solid var(--line); color: var(--ink); }
.sc-ai__input { position: relative; display: flex; align-items: center; gap: 8px; height: 38px; margin: 0 10px 10px; padding: 0 5px 0 12px; border: 1px solid var(--line-strong); border-radius: 12px; flex: none; font-size: 10.5px; }
.sc-ai__ph { flex: 1; min-width: 0; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-ai__typed { position: absolute; left: 1px; top: 1px; bottom: 1px; right: 40px; display: flex; align-items: center; padding-inline-start: 11px; background: #fff; border-radius: 11px; color: var(--ink); white-space: nowrap; overflow: hidden; }
.sc-ai__send { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 9px; background: var(--hs-purple-600); color: #fff; flex: none; }

.sc-ai__caps { position: absolute; display: flex; flex-direction: column; padding: 14px; background: var(--canvas); border: 1px solid var(--line); border-radius: 16px; }
${box('.sc-ai__caps', P.caps.d)}
.sc-ai__caps ul { flex: 1; display: grid; align-content: start; gap: 11px; }
.sc-ai__caps .sc-fact { font-size: 10.5px; }
.sc-ai__guard { display: flex; align-items: flex-start; gap: 6px; margin: auto 0 0; padding-top: 10px; border-top: 1px solid var(--line); color: var(--muted); font-size: 10px; line-height: 1.4; }
.sc-ai__guard svg { margin-top: 2px; flex: none; }

@media (max-width: 767px) {
  .sc-stage--pos.sc-ai { height: ${P.stageM}px; }
  ${box('.sc-ai__chat', P.chat.m)}
  ${box('.sc-ai__caps', P.caps.m)}
  .sc-ai__caps ul { gap: 6px; }
  .sc-ai__guard { padding-top: 8px; }
}

@keyframes sc-ai-up { to { opacity: 0; transform: translateY(-60px); } }
@keyframes sc-ai-bar { from { transform: scaleY(0); } to { transform: none; } }
@keyframes sc-type-long { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
${cursor('ai', P.d)}${cursor('aim', P.m)}${ring}
.sc-armed .sc-ai__bar { transform: scaleY(0); }
.sc-armed.is-on .sc-ai__bar { animation: sc-ai-bar .45s ${EASE} var(--d) both; }
.sc-armed.is-on .sc-ai__ex--leave { animation: sc-ai-up .35s ${EASE} var(--e) forwards; }
.sc-armed.is-on .sc-type--long { animation: sc-type-long 1.05s steps(16, end) var(--d) both; }
.sc-armed.is-on .sc-ai__send { animation: sc-btnpress .35s ${EASE} 1.55s, sc-btnpress .35s ${EASE} 4.15s, sc-btnpress .35s ${EASE} 7.6s; }
.sc-armed.is-on .sc-cur--ai { animation: sc-cur-ai ${T}s both; }
.sc-armed.is-on .sc-ring--ai { animation: sc-ring-ai ${T}s linear both; }
@media (max-width: 767px) {
  .sc-armed.is-on .sc-cur--ai { animation-name: sc-cur-aim; }
}
/* Without the scroll trigger only the last exchange shows, finished. */
.sc-ai__ex--leave { opacity: 0; }
.sc-armed .sc-ai__ex--leave { opacity: 1; }
/* ---- /Assistant ---- */
`;

let g = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
const A = '/* ---- Assistant ---- */', B = '/* ---- /Assistant ---- */\n', END = '/* ===== /Showcase ===== */';
const a = g.indexOf(A);
if (a >= 0) g = g.slice(0, a) + g.slice(g.indexOf(B) + B.length);
const e = g.indexOf(END);
if (e < 0) throw new Error('Showcase end marker not found');
g = g.slice(0, e) + css + g.slice(e);
fs.writeFileSync(F, g);
console.log('Assistant CSS written');
