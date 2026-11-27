// scripts/gen-favicon.cjs
// Generates favicon PNGs: WHITE background + original green AA logo mark
const sharp = require('sharp');
const path = require('path');

const WHITE_BG = { r: 255, g: 255, b: 255, alpha: 1 };
const MARK = path.join(__dirname, '../public/assets/brand/logo-mark.png');

async function gen(size, out) {
  const inner = Math.round(size * 0.80);
  const pad   = Math.round((size - inner) / 2);

  // Simply resize the original mark (white bg + green shapes) and place on white square
  // The logo-mark.png already has white background + dark green mark — perfect as-is
  const markBuf = await sharp(MARK)
    .resize(inner, inner, { fit: 'inside', background: WHITE_BG })
    .flatten({ background: WHITE_BG })
    .png()
    .toBuffer();

  const meta = await sharp(markBuf).metadata();
  const w = meta.width;
  const h = meta.height;

  // White square background
  const bg = await sharp({
    create: { width: size, height: size, channels: 4, background: WHITE_BG }
  }).png().toBuffer();

  const left = pad + Math.round((inner - w) / 2);
  const top  = pad + Math.round((inner - h) / 2);

  await sharp(bg)
    .composite([{ input: markBuf, left, top }])
    .toFile(out);

  console.log(`✓ ${path.basename(out)}  (${size}x${size})`);
}

async function main() {
  const tasks = [
    [16,  'public/favicon-16x16.png'],
    [32,  'public/favicon-32x32.png'],
    [48,  'public/favicon-48x48.png'],
    [96,  'public/favicon-96x96.png'],
    [144, 'public/favicon-144x144.png'],
    [192, 'public/favicon-192x192.png'],
    [512, 'public/favicon-512x512.png'],
    [180, 'public/apple-touch-icon.png'],
    [512, 'public/favicon.png'],
    [32,  'public/favicon.ico'],
  ];
  for (const [sz, f] of tasks) {
    await gen(sz, path.join(__dirname, '..', f));
  }
  console.log('All done!');
}

main().catch(e => { console.error(e); process.exit(1); });
