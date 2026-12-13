// Writes the "QR ordering" card styles into globals.css, inside the Showcase block.
// Run: node scripts/showcase/qr-css.cjs   (positions must match QrOrder in Showcase.tsx)
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '../../src/app/globals.css');
const EASE = 'cubic-bezier(.2,.7,.2,1)';
const MOVE = 'cubic-bezier(.45,0,.2,1)';
const T = 8;

// Cursor stops in stage pixels: [time s, x, y, opacity]. Desktop, then narrow screens.
const P = require('./qr-points.json');
const pct = (t) => `${Math.min(100, Math.max(0, (t / T) * 100)).toFixed(2)}%`;
function cursor(name, pts) {
  let k = `@keyframes sc-cur-${name} {\n`;
  for (const [t, x, y, o] of pts) k += `  ${pct(t)} { transform: translate(${x - 2}px, ${y - 2}px); opacity: ${o}; animation-timing-function: ${MOVE}; }\n`;
  return k + '}\n';
}
let ring = `@keyframes sc-ring-qr {\n  0%, 100% { opacity: 0; transform: scale(.3); }\n`;
for (const c of P.clicks) ring += `  ${pct(c - 0.01)} { opacity: 0; transform: scale(.3); }\n  ${pct(c)} { opacity: .5; transform: scale(.3); }\n  ${pct(c + 0.35)} { opacity: 0; transform: scale(1.7); }\n`;
ring += '}\n';

const css = `/* ---- QR ordering ---- */
.sc-qr .sc-phone {
  position: absolute; left: ${P.phone.d[0]}px; top: ${P.phone.d[1]}px; width: 220px; height: 364px; padding: 8px;
  background: #fff; border: 1px solid var(--line); border-radius: 30px;
}
.sc-phone__screen { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 23px; background: var(--surface-2); }
.sc-qr__cam, .sc-qr__layer { position: absolute; inset: 0; }
.sc-qr__cam { display: grid; place-items: center; align-content: center; gap: 18px; background: #1d1f2b; color: #fff; }
.sc-qr__frame { position: relative; width: 132px; height: 132px; padding: 12px; border-radius: 14px; background: #fff; }
.sc-qr__frame::before {
  content: ""; position: absolute; inset: -10px; border-radius: 20px;
  border: 2px solid #fff; clip-path: polygon(0 0, 30% 0, 30% 4px, 4px 4px, 4px 30%, 0 30%, 0 70%, 4px 70%, 4px calc(100% - 4px), 30% calc(100% - 4px), 30% 100%, 70% 100%, 70% calc(100% - 4px), calc(100% - 4px) calc(100% - 4px), calc(100% - 4px) 70%, 100% 70%, 100% 30%, calc(100% - 4px) 30%, calc(100% - 4px) 4px, 70% 4px, 70% 0, 100% 0, 100% 100%, 0 100%);
}
.sc-qr__code { width: 108px; height: 108px; fill: #0e1220; }
.sc-qr__line { position: absolute; left: 6px; right: 6px; top: 10px; height: 2px; border-radius: 1px; background: var(--hs-purple-600); opacity: 0; }
.sc-qr__hint { max-width: 150px; text-align: center; font-size: 10.5px; color: #c9cbd8; }
.sc-qr__layer { padding: 14px 12px; background: var(--surface-2); }
.sc-qr__head { display: flex; justify-content: space-between; align-items: baseline; height: 26px; }
.sc-qr__head b { font-size: 13px; }
.sc-qr__head span { color: var(--muted); font-size: 10px; font-weight: 600; }
.sc-qr__label { display: block; margin: 6px 0 6px; color: var(--muted); font-size: 10px; font-weight: 600; }
.sc-qr__menu { display: grid; gap: 6px; }
.sc-qr__menu li { display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 8px; border: 1px solid var(--line); border-radius: 12px; background: #fff; }
.sc-qr__dish { width: 30px; height: 30px; border-radius: 8px; background: var(--wash); flex: none; }
.sc-qr__name { display: grid; gap: 1px; flex: 1; }
.sc-qr__name b { font-size: 11px; }
.sc-qr__name span { color: var(--muted); font-size: 10px; }
.sc-qr__add { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--hs-purple-50); color: var(--hs-purple-600); font-weight: 700; font-size: 12px; }
.sc-qr__bar {
  position: absolute; left: 12px; right: 12px; bottom: 12px; height: 38px; padding: 0 12px;
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  border-radius: 11px; background: var(--hs-purple-600); color: #fff; font-size: 11px; font-weight: 600;
}
.sc-qr__barcount { padding: 2px 7px; border-radius: 999px; background: rgba(255,255,255,.18); font-size: 9.5px; }
.sc-qr__sum { margin: 4px 0 10px !important; padding: 8px 10px !important; border: 1px solid var(--line); border-radius: 12px; background: #fff; }
.sc-qr__sum li { display: flex; justify-content: space-between; padding: 3px 0; font-size: 10.5px; }
.sc-qr__sum em { font-style: normal; color: var(--muted); margin-inline-end: 4px; }
.sc-qr__sumtotal { margin-top: 4px; padding-top: 6px !important; border-top: 1px solid var(--line); font-size: 11.5px !important; }
.sc-qr__flabel { display: block; margin: 8px 0 4px; color: var(--muted); font-size: 10px; font-weight: 600; }
.sc-qr__field { display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 10px; border: 1px solid var(--line-strong); border-radius: 10px; background: #fff; font-size: 11px; font-weight: 600; }
.sc-qr__cc { color: var(--muted); font-weight: 500; }
.sc-qr__done { display: grid; place-items: center; align-content: center; gap: 8px; text-align: center; }
.sc-qr__done b { font-size: 15px; }
.sc-qr__no { padding: 3px 10px; border-radius: 999px; background: var(--wash); font-size: 10.5px; font-weight: 700; }
.sc-qr__done p { max-width: 160px; color: var(--muted); font-size: 10px; line-height: 1.45; }

.sc-live {
  position: absolute; left: ${P.live.d[0]}px; top: ${P.live.d[1]}px; width: ${P.live.d[2]}px; height: ${P.live.d[3]}px; padding: 12px;
  background: #fff; border: 1px solid var(--line); border-radius: 16px;
}
.sc-live__cols { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-items: start; }
.sc-lo { border: 1px solid var(--line); border-radius: 10px; overflow: hidden; font-size: 10px; background: #fff; }
.sc-lo .sc-kt__head { background: var(--hs-purple-50); border-bottom-color: var(--line); }
.sc-lo--old { opacity: .7; }
.sc-lo--old .sc-kt__head { background: var(--wash); }
.sc-lo ul { padding: 4px 9px 4px !important; }
.sc-lo li { display: flex; justify-content: space-between; padding: 2px 0; font-weight: 600; }
.sc-lo li em { font-style: normal; color: var(--hs-purple-600); font-weight: 700; margin-inline-end: 3px; }
.sc-lo__tags { display: inline-flex; gap: 4px; align-items: center; }
.sc-lo__qr { padding: 1px 6px; border-radius: 999px; background: var(--ink); color: #fff; font-size: 8.5px; font-weight: 700; }
.sc-lo__ok { color: #15803d; font-size: 8.5px; font-weight: 700; }
.sc-lo__state .sc-kds__new { font-size: 8.5px; }
.sc-lo__foot { display: flex; justify-content: space-between; align-items: center; height: 38px; padding: 0 9px; border-top: 1px dashed var(--line); font-size: 11px; }
.sc-btn--accept { height: 26px; padding: 0 12px; border-radius: 8px; font-size: 10.5px; background: #15803d; }
.sc-btn--accept svg { width: 12px; height: 12px; }
.sc-kitchen--qr { left: ${P.kitchen.d[0]}px; top: ${P.kitchen.d[1]}px; width: ${P.kitchen.d[2]}px; height: ${P.kitchen.d[3]}px; }
.sc-qr .sc-kitchen__cols .sc-kt ul { padding-bottom: 8px !important; }

@media (max-width: 767px) {
  .sc-stage--pos.sc-qr { height: ${P.stageM}px; }
  .sc-qr .sc-phone { left: ${P.phone.m[0]}px; top: ${P.phone.m[1]}px; }
  .sc-live { left: ${P.live.m[0]}px; top: ${P.live.m[1]}px; width: ${P.live.m[2]}px; height: ${P.live.m[3]}px; }
  .sc-kitchen--qr { left: ${P.kitchen.m[0]}px; top: ${P.kitchen.m[1]}px; width: ${P.kitchen.m[2]}px; height: ${P.kitchen.m[3]}px; }
}

@keyframes sc-scan { 0% { opacity: 1; transform: translateY(0); } 50% { transform: translateY(110px); } 100% { opacity: 1; transform: translateY(0); } }
@keyframes sc-fly-qr {
  0% { opacity: 0; transform: translate(${P.fly.d[0]}px, ${P.fly.d[1]}px) scale(.8); }
  12% { opacity: 1; transform: translate(${P.fly.d[0]}px, ${P.fly.d[1]}px) scale(1); }
  88% { opacity: 1; transform: translate(${P.fly.d[2]}px, ${P.fly.d[3]}px) scale(1); }
  100% { opacity: 0; transform: translate(${P.fly.d[2]}px, ${P.fly.d[3]}px) scale(.9); }
}
@keyframes sc-fly-qrm {
  0% { opacity: 0; transform: translate(${P.fly.m[0]}px, ${P.fly.m[1]}px) scale(.8); }
  12% { opacity: 1; transform: translate(${P.fly.m[0]}px, ${P.fly.m[1]}px) scale(1); }
  88% { opacity: 1; transform: translate(${P.fly.m[2]}px, ${P.fly.m[3]}px) scale(1); }
  100% { opacity: 0; transform: translate(${P.fly.m[2]}px, ${P.fly.m[3]}px) scale(.9); }
}
${cursor('qr', P.d)}${cursor('qrm', P.m)}${ring}
.sc-armed .sc-btn--accept { background: var(--hs-purple-600); }
.sc-armed.is-on .sc-qr__line { animation: sc-scan 1s ease-in-out .15s 1 both; }
.sc-armed.is-on .sc-qr .sc-qr__bar--place { animation: sc-btnpress .35s ${EASE} 4.72s both; }
.sc-armed.is-on .sc-btn--accept { animation: sc-btnpress .35s ${EASE} 6.48s, sc-green .3s ${EASE} 6.6s both; }
.sc-armed.is-on .sc-fly--qr { animation: sc-fly-qr .6s cubic-bezier(.5,0,.3,1) 5.15s both; }
.sc-armed.is-on .sc-cur--qr { animation: sc-cur-qr ${T}s both; }
.sc-armed.is-on .sc-ring--qr { animation: sc-ring-qr ${T}s linear both; }
@media (max-width: 767px) {
  .sc-armed.is-on .sc-fly--qr { animation-name: sc-fly-qrm; }
  .sc-armed.is-on .sc-cur--qr { animation-name: sc-cur-qrm; }
}
/* ---- /QR ordering ---- */
`;

let g = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
const A = '/* ---- QR ordering ---- */', B = '/* ---- /QR ordering ---- */\n', END = '/* ===== /Showcase ===== */';
const a = g.indexOf(A);
if (a >= 0) g = g.slice(0, a) + g.slice(g.indexOf(B) + B.length);
const e = g.indexOf(END);
if (e < 0) throw new Error('Showcase end marker not found');
g = g.slice(0, e) + css + g.slice(e);
fs.writeFileSync(F, g);
console.log('QR ordering CSS written');
