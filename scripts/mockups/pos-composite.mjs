// Till mockup: warps the real POS screenshot onto the terminal photo (Magnific stock,
// "Modern touchscreen point of sale terminal on a wooden desk") with an exact
// perspective transform, so every label stays as the app shows it.
// Run: node scripts/mockups/pos-composite.mjs <till.png> <outDir> [left,top,width,height] [flip]
// The crop keeps the menu and the order panel (about 1.7:1). 'flip' mirrors the terminal.
import puppeteer from '../screens/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
import sharp from 'sharp';
import { readFileSync } from 'fs';
import { createHash } from 'crypto';
import path from 'path';

const here = path.dirname(new URL(import.meta.url).pathname).replace(/^\/(\w:)/, '$1');
const till = process.argv[2];
const outDir = process.argv[3];
const K = 0.5; // render at half the photo size
const FLIP = process.argv[5] === 'flip';
const PW = 7584;
let sceneImg = sharp(readFileSync(path.join(here, 'scene-pos-terminal.jpg')));
if (FLIP) sceneImg = sceneImg.flop();
const scene = (await sceneImg.jpeg({ quality: 95 }).toBuffer()).toString('base64');
const shotMeta = await sharp(till).metadata();
// Use the right part of the till: menu columns plus the whole order panel.
const [cl, ct, cw, ch] = (process.argv[4] || `380,0,${shotMeta.width - 380},${shotMeta.height}`).split(',').map(Number);
const crop = { left: cl, top: ct, width: cw, height: ch };
const shot = (await sharp(till).extract(crop).png().toBuffer()).toString('base64');
const W = Math.round(7584 * K), H = Math.round(5088 * K);
// Screen corners in the photo: top-left, top-right, bottom-right, bottom-left.
const C = [[2153, 1438], [4954, 1532], [6017, 3276], [3132, 3537]];
const M = FLIP ? [C[1], C[0], C[3], C[2]].map(([x, y]) => [PW - x, y]) : C;
const P = M.map(([x, y]) => [x * K, y * K]);

const html = `<html><body style="margin:0">
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden">
<img src="data:image/jpeg;base64,${scene}" style="position:absolute;inset:0;width:${W}px;height:${H}px">
<img id="s" src="data:image/png;base64,${shot}" style="position:absolute;left:0;top:0;width:${crop.width}px;height:${crop.height}px;transform-origin:0 0;filter:brightness(.96) contrast(1.02)">
</div>
<script>
// Homography from the screenshot rectangle to the four screen corners.
function solve(A,b){const n=b.length;for(let i=0;i<n;i++){let m=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];for(let r=i+1;r<n;r++){const f=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}const x=Array(n).fill(0);for(let i=n-1;i>=0;i--){let t=b[i];for(let c=i+1;c<n;c++)t-=A[i][c]*x[c];x[i]=t/A[i][i]}return x}
const w=${crop.width},h=${crop.height},src=[[0,0],[w,0],[w,h],[0,h]],dst=${JSON.stringify(P)};
const A=[],b=[];for(let i=0;i<4;i++){const[x,y]=src[i],[u,v]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
const [a,bb,c,d,e,f,g,hh]=solve(A,b);
document.getElementById('s').style.transform='matrix3d('+[a,d,0,g,bb,e,0,hh,0,0,1,0,c,f,0,1].join(',')+')';
</script></body></html>`;

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await new Promise((r) => setTimeout(r, 500));
const full = await page.screenshot({ type: 'png' });
await browser.close();

// Frame the terminal, then write web sizes with a content hash in the name (files are cached 30 days).
const fx = FLIP ? W - 420 - 3000 : 420;
const framed = await sharp(full).extract({ left: fx, top: 330, width: 3000, height: 2000 }).png().toBuffer();
const hash = createHash('sha1').update(framed).digest('hex').slice(0, 8);
for (const width of [960, 1600, 2400]) {
  const p = sharp(framed).resize({ width });
  await p.clone().avif({ quality: 60 }).toFile(path.join(outDir, `pos-mockup-${hash}-${width}.avif`));
  await p.clone().webp({ quality: 82 }).toFile(path.join(outDir, `pos-mockup-${hash}-${width}.webp`));
}
await sharp(framed).resize({ width: 1400 }).toFile(path.join(outDir, `pos-mockup-${hash}-preview.png`));
console.log(hash);
