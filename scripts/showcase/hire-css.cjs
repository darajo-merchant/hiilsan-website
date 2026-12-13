// Writes the "Recruitment" card styles into globals.css, inside the Showcase block.
// Run: node scripts/showcase/hire-css.cjs   (positions must match Hire in Showcase.tsx)
// Uses the phone and form classes from the QR card (scripts/showcase/qr-css.cjs).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '../../src/app/globals.css');
const EASE = 'cubic-bezier(.2,.7,.2,1)';
const MOVE = 'cubic-bezier(.45,0,.2,1)';
const T = 8;
const P = require('./hire-points.json');
const pct = (t) => `${Math.min(100, Math.max(0, (t / T) * 100)).toFixed(2)}%`;
function cursor(name, pts) {
  let k = `@keyframes sc-cur-${name} {\n`;
  for (const [t, x, y, o] of pts) k += `  ${pct(t)} { transform: translate(${x - 2}px, ${y - 2}px); opacity: ${o}; animation-timing-function: ${MOVE}; }\n`;
  return k + '}\n';
}
let ring = `@keyframes sc-ring-hire {\n  0%, 100% { opacity: 0; transform: scale(.3); }\n`;
for (const c of P.clicks) ring += `  ${pct(c - 0.01)} { opacity: 0; transform: scale(.3); }\n  ${pct(c)} { opacity: .5; transform: scale(.3); }\n  ${pct(c + 0.35)} { opacity: 0; transform: scale(1.7); }\n`;
ring += '}\n';
const box = (sel, [l, t, w, h]) => `${sel} { left: ${l}px; top: ${t}px; width: ${w}px; height: ${h}px; }`;
const fly = (name, [x1, y1, x2, y2]) => `@keyframes ${name} {
  0% { opacity: 0; transform: translate(${x1}px, ${y1}px) scale(.8); }
  12% { opacity: 1; transform: translate(${x1}px, ${y1}px) scale(1); }
  88% { opacity: 1; transform: translate(${x2}px, ${y2}px) scale(1); }
  100% { opacity: 0; transform: translate(${x2}px, ${y2}px) scale(.9); }
}\n`;

const css = `/* ---- Recruitment ---- */
.sc-hire .sc-phone {
  position: absolute; left: ${P.phone.d[0]}px; top: ${P.phone.d[1]}px; width: 220px; height: 364px; padding: 8px;
  background: #fff; border: 1px solid var(--line); border-radius: 30px;
}
.sc-jobs { display: grid; gap: 8px; }
.sc-jobs li { display: grid; gap: 2px; padding: 10px 10px 10px; border: 1px solid var(--line); border-radius: 12px; background: #fff; }
.sc-jobs b { font-size: 12px; }
.sc-jobs span { color: var(--muted); font-size: 10px; }
.sc-jobs .sc-job__apply { justify-self: start; margin-top: 6px; padding: 5px 14px; border-radius: 8px; border: 1px solid var(--line-strong); color: var(--ink); font-size: 10.5px; font-weight: 600; }
.sc-jobs .sc-job__apply--go { background: var(--hs-purple-600); border-color: var(--hs-purple-600); color: #fff; }
.sc-cv { display: grid; height: 40px; }
.sc-cv > span { grid-area: 1 / 1; display: flex; align-items: center; gap: 8px; padding: 0 10px; border-radius: 10px; font-size: 10.5px; }
.sc-cv__drop { justify-content: center; border: 1px dashed var(--line-strong); color: var(--muted); font-weight: 600; background: #fff; }
.sc-cv__file { border: 1px solid var(--line-strong); background: #fff; }
.sc-cv__doc { display: grid; place-items: center; width: 24px; height: 28px; border-radius: 4px; background: #fdecec; color: #b42318; font-size: 7.5px; font-weight: 800; flex: none; }
.sc-cv__name { flex: 1; min-width: 0; font-weight: 600; font-size: 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-cv__lock { display: inline-flex; align-items: center; gap: 3px; padding: 2px 6px; border-radius: 999px; background: #e7f5ec; color: #15803d; font-size: 9px; font-weight: 700; }
.sc-hire__send { justify-content: center; }

.sc-board { position: absolute; padding: 12px; background: #fff; border: 1px solid var(--line); border-radius: 16px; }
${box('.sc-board', P.board.d)}
.sc-board .sc-count { display: inline-grid; place-items: center; min-width: 22px; height: 20px; padding: 0 6px; border-radius: 10px; background: var(--hs-purple-50); color: var(--hs-purple-600); font-weight: 700; font-size: 10.5px; }
.sc-apps { display: grid; }
.sc-apps__row { display: grid; grid-template-columns: 1.6fr .8fr .9fr 1fr; align-items: center; gap: 8px; height: 32px; padding: 0 8px; border-bottom: 1px solid var(--line); font-size: 10px; }
.sc-apps__row--head { height: 22px; color: var(--muted); font-size: 9px; font-weight: 600; text-transform: uppercase; letter-spacing: .03em; }
.sc-apps__row--new { background: var(--hs-purple-50); border-radius: 8px; border-bottom-color: transparent; }
.sc-apps__row--old { color: var(--ink-2); }
.sc-apps__who { display: grid; line-height: 1.2; min-width: 0; }
.sc-apps__who b { font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-apps__who small { color: var(--muted); font-size: 9px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-stars { display: inline-flex; gap: 2px; }
.sc-star { width: 9px; height: 9px; background: var(--line-strong); clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
.sc-star.is-on, .sc-star--anim { background: #f59e0b; }
.sc-apps__pillstack { justify-items: start; }
.sc-pill { justify-self: start; padding: 2px 8px; border-radius: 999px; background: var(--wash); color: var(--ink-2); font-size: 9px; font-weight: 700; white-space: nowrap; }
.sc-pill--new { background: #fef3c7; color: #92400e; }
.sc-pill--info { background: var(--hs-purple-50); color: var(--hs-purple-600); }
.sc-board__foot { position: absolute; left: 12px; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 10px; }
.sc-btn--invite { height: 30px; font-size: 10.5px; border-radius: 8px; }
.sc-board__note { display: inline-flex; align-items: center; gap: 5px; color: #15803d; font-size: 10px; font-weight: 600; }
.sc-board__note svg { width: 12px; height: 12px; }

.sc-safe { position: absolute; padding: 12px 14px; background: var(--canvas); border: 1px solid var(--line); border-radius: 16px; }
${box('.sc-safe', P.safe.d)}
.sc-safe__title { display: block; font-size: 12.5px; margin-bottom: 6px; }
.sc-safe ul { display: grid; gap: 5px; }
.sc-fact { display: flex; align-items: flex-start; gap: 8px; font-size: 10px; line-height: 1.35; color: var(--ink-2); }
.sc-fact__ok { display: grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; background: #15803d; color: #fff; flex: none; }
.sc-fact__ok svg { width: 10px; height: 10px; }

@media (max-width: 767px) {
  .sc-stage--pos.sc-hire { height: ${P.stageM}px; }
  .sc-hire .sc-phone { left: ${P.phone.m[0]}px; top: ${P.phone.m[1]}px; }
  ${box('.sc-board', P.board.m)}
  ${box('.sc-safe', P.safe.m)}
}

@keyframes sc-star-on { from { background: var(--line-strong); transform: scale(.6); } to { background: #f59e0b; transform: none; } }
@keyframes sc-fact-on { from { background: var(--line-strong); } to { background: #15803d; } }
@keyframes sc-fact-text { from { opacity: .5; } to { opacity: 1; } }
${fly('sc-fly-hire', P.fly.d)}${fly('sc-fly-hirem', P.fly.m)}${cursor('hire', P.d)}${cursor('hirem', P.m)}${ring}
.sc-armed .sc-star--anim { background: var(--line-strong); }
.sc-armed .sc-fact__ok { background: var(--line-strong); }
.sc-armed .sc-fact { opacity: .5; }
.sc-armed.is-on .sc-star--anim { animation: sc-star-on .25s ${EASE} var(--d) both; }
.sc-armed.is-on .sc-fact { animation: sc-fact-text .3s ${EASE} var(--d) both; }
.sc-armed.is-on .sc-fact .sc-fact__ok { animation: sc-fact-on .3s ${EASE} var(--d) both; }
.sc-armed.is-on .sc-job__apply--go { animation: sc-btnpress .35s ${EASE} 1.18s both; }
.sc-armed.is-on .sc-hire__send { animation: sc-btnpress .35s ${EASE} 3.53s both; }
.sc-armed.is-on .sc-btn--invite { animation: sc-btnpress .35s ${EASE} 6.68s both; }
.sc-armed.is-on .sc-fly--hire { animation: sc-fly-hire .6s cubic-bezier(.5,0,.3,1) 4.0s both; }
.sc-armed.is-on .sc-cur--hire { animation: sc-cur-hire ${T}s both; }
.sc-armed.is-on .sc-ring--hire { animation: sc-ring-hire ${T}s linear both; }
@media (max-width: 767px) {
  .sc-armed.is-on .sc-fly--hire { animation-name: sc-fly-hirem; }
  .sc-armed.is-on .sc-cur--hire { animation-name: sc-cur-hirem; }
}
/* ---- /Recruitment ---- */
`;

let g = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
const A = '/* ---- Recruitment ---- */', B = '/* ---- /Recruitment ---- */\n', END = '/* ===== /Showcase ===== */';
const a = g.indexOf(A);
if (a >= 0) g = g.slice(0, a) + g.slice(g.indexOf(B) + B.length);
const e = g.indexOf(END);
if (e < 0) throw new Error('Showcase end marker not found');
g = g.slice(0, e) + css + g.slice(e);
fs.writeFileSync(F, g);
console.log('Recruitment CSS written');
