// Put the real screenshots onto the Magnific device scene, so every word stays exact.
const s = require('D:/hiilsan-website/node_modules/sharp');
const d = 'C:/Users/User/AppData/Local/Temp/claude/s/250492586710/scratchpad/mock/';
const base = d + 'm1.png';
const rr = (w, h, r) => Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}" fill="#fff"/></svg>`);

(async () => {
  // Laptop screen x 893..3892, y 650..2348
  const LX = 893, LY = 650, LW = 2999, LH = 1698;
  const dash = await s(d + 'dashboard.png').resize({ width: LW, kernel: 'lanczos3' }).extract({ left: 0, top: 0, width: LW, height: LH }).png().toBuffer();

  // Phone: outer frame x 1228..2064, y 1050..2806; screen x 1244..2048, y 1066..2790
  const PX = 1228, PY = 1050, PW = 836, PH = 1756;
  const phoneBody = await s(base).extract({ left: PX, top: PY, width: PW, height: PH })
    .composite([{ input: rr(PW, PH, 165), blend: 'dest-in' }]).png().toBuffer();
  const SX = 1244, SY = 1066, SW = 804, SH = 1724, BAR = 0;
  const shot = await s(d + 'phone-analytics.jpg').resize({ width: SW, height: SH, fit: 'cover', position: 'top', kernel: 'lanczos3' }).png().toBuffer();
  const shotH = (await s(shot).metadata()).height;
  const screen = await s({ create: { width: SW, height: SH, channels: 4, background: '#ffffff' } })
    .composite([{ input: shot, left: 0, top: BAR }]).png().toBuffer();
  const screenMasked = await s(screen).extract({ left: 0, top: 0, width: SW, height: Math.min(SH, BAR + shotH) })
    .resize({ width: SW, height: SH, fit: 'contain', position: 'top', background: '#ffffff' })
    .composite([{ input: rr(SW, SH, 150), blend: 'dest-in' }]).png().toBuffer();
  const island = Buffer.from(`<svg width="240" height="64"><rect width="240" height="64" rx="32" fill="#0b0b0d"/></svg>`);

  await s(base).composite([
    { input: dash, left: LX, top: LY },
    { input: phoneBody, left: PX, top: PY },
    { input: screenMasked, left: SX, top: SY },
    { input: island, left: SX + SW / 2 - 120, top: SY + 14 },
  ]).png().toFile(d + 'hero-mockup.png');

  // Web sizes, cropped a little to the devices. Files are cached for 30 days:
  // after a change, rename them with a new hash and update the paths in HomePage.tsx.
  const crop = { left: 300, top: 250, width: 4200, height: 2900 };
  for (const w of [960, 1600, 2400]) {
    const p = s(d + 'hero-mockup.png').extract(crop).resize({ width: w });
    await p.clone().avif({ quality: 60 }).toFile(`D:/hiilsan-website/public/screens/hero-mockup-${w}.avif`);
    await p.clone().webp({ quality: 82 }).toFile(`D:/hiilsan-website/public/screens/hero-mockup-${w}.webp`);
  }
  await s(d + 'hero-mockup.png').extract(crop).resize({ width: 1400 }).toFile(d + 'hero-mockup-preview.png');
  console.log('done', crop.width, crop.height);
})();
