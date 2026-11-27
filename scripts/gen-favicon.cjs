// scripts/gen-favicon.cjs
// Generates favicon PNGs: green background (#0E3B2D) + WHITE logo mark (clean, anti-aliased)
const sharp = require('sharp');
const path = require('path');

const BG = { r: 14, g: 59, b: 45, alpha: 1 };   // #0E3B2D brand green
const MARK = path.join(__dirname, '../public/assets/brand/logo-mark.png');

async function gen(size, out) {
  const inner = Math.round(size * 0.75);
  const pad   = Math.round((size - inner) / 2);

  // logo-mark.png: solid WHITE background + dark-green & orange shapes
  // Goal: green square bg + WHITE shapes (smooth, anti-aliased)
  //
  // Raw pixel approach:
  //   1. Resize + flatten to white bg, get raw RGBA pixels
  //   2. For each pixel: compute perceived luminance
  //      - Near-white bg (lum >= 230) → alpha = 0 (fully transparent)
  //      - Dark/colorful shapes (lum <= 50) → alpha = 255 (fully opaque white)
  //      - Edges (50 < lum < 230) → smooth linear interpolation for clean anti-aliasing
  //   3. Composite white RGBA onto green square

  // 1. Resize original mark and get raw RGBA pixels
  const { data: rawPixels, info } = await sharp(MARK)
    .resize(inner, inner, { fit: 'inside', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;

  // 2. Build RGBA: white mark with smooth alpha from pixel darkness
  const rgbaData = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const r = rawPixels[i * 4];
    const g = rawPixels[i * 4 + 1];
    const b = rawPixels[i * 4 + 2];
    // Perceived luminance (ITU-R BT.601)
    const lum = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
    // Map: white bg (high lum) → transparent; dark shapes (low lum) → opaque white
    let alpha;
    if (lum >= 230) {
      alpha = 0;           // white bg → fully transparent
    } else if (lum <= 50) {
      alpha = 255;         // dark shapes → fully opaque white
    } else {
      // Smooth linear interpolation between 50 and 230
      alpha = Math.round((230 - lum) / (230 - 50) * 255);
    }
    rgbaData[i * 4]     = 255;   // R = white
    rgbaData[i * 4 + 1] = 255;   // G = white
    rgbaData[i * 4 + 2] = 255;   // B = white
    rgbaData[i * 4 + 3] = alpha;
  }

  const whiteMarkRgba = await sharp(rgbaData, {
    raw: { width: w, height: h, channels: 4 }
  }).png().toBuffer();

  // 3. Green square background
  const bg = await sharp({
    create: { width: size, height: size, channels: 4, background: BG }
  }).png().toBuffer();

  const left = pad + Math.round((inner - w) / 2);
  const top  = pad + Math.round((inner - h) / 2);

  await sharp(bg)
    .composite([{ input: whiteMarkRgba, left, top }])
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
