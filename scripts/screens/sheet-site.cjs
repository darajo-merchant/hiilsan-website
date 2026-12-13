const sharp = require('sharp'); const fs = require('fs');
const [dir, prefix, out, cols = 3, W = 720] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => f.startsWith(prefix)).sort();
(async () => {
  const metas = await Promise.all(files.map(f => sharp(dir + '/' + f).metadata()));
  const H = Math.round(W * metas[0].height / metas[0].width);
  const tiles = await Promise.all(files.map(f => sharp(dir + '/' + f).resize(+W, H, { fit: 'contain', background: '#ccc' }).png().toBuffer()));
  const rows = Math.ceil(files.length / cols);
  await sharp({ create: { width: W * cols, height: H * rows, channels: 3, background: '#fff' } })
    .composite(tiles.map((t, i) => ({ input: t, left: (i % cols) * W, top: Math.floor(i / cols) * H }))).jpeg({ quality: 78 }).toFile(out);
  console.log(files.join(' '));
})();
