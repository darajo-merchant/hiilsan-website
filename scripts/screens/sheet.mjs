import { createRequire } from 'node:module';
const require = createRequire('D:/hiilsan-website/package.json');
const sharp = require('sharp');
import fs from 'node:fs';
const dir = 'raw/'; const files = process.argv.slice(2);
const W = 720, H = 450, cols = 3;
const tiles = await Promise.all(files.map(f => sharp(dir + f + '.png').resize(W, H, { fit: 'contain', background: '#ddd' }).png().toBuffer()));
const rows = Math.ceil(files.length / cols);
await sharp({ create: { width: W * cols, height: H * rows, channels: 3, background: '#fff' } })
  .composite(tiles.map((t, i) => ({ input: t, left: (i % cols) * W, top: Math.floor(i / cols) * H })))
  .jpeg({ quality: 80 }).toFile('sheet.jpg');
