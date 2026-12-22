// Build-Schritt: responsive WebP-Bilder, Hero-Bühne, OG-Bilder, Logo- und Favicon-Dateien.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { images, stage } from '../src/data/images.js';
import { meta, guideMeta } from '../src/data/meta.js';
import { posts } from '../src/data/posts.js';
import { markSvg, markInner } from '../src/lib/mark.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => path.join(root, 'assets', 'source', f);
const imgDir = path.join(root, 'public', 'img');
const ogDir = path.join(root, 'public', 'og');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(ogDir, { recursive: true });
const manifest = {};

const grade = (p, im) => p.modulate({ hue: im.hue || 0, saturation: im.sat ?? 0.95, brightness: im.bright ?? 0.62 });

for (const im of images) {
  const base = await sharp(src(im.source)).extract(im.crop).toBuffer();
  const meta0 = await sharp(base).metadata();
  const entry = { widths: [] };
  for (const w of im.widths) {
    if (w > meta0.width) continue;
    const h = Math.round((w * 9) / 16);
    await grade(sharp(base).resize({ width: w, height: h, fit: 'cover', kernel: 'lanczos3' }), { ...im, bright: im.bright ?? 0.6 })
      .sharpen({ sigma: 0.5 }).webp({ quality: 80 }).toFile(path.join(imgDir, `${im.name}-${w}.webp`));
    entry.widths.push(w);
  }
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * 9) / 16);
  manifest[im.name] = entry;
}

const screen = async (source, crop, w, h, name) => {
  await grade(sharp(src(source)).extract(crop).resize({ width: w, height: h, fit: 'cover', kernel: 'lanczos3' }), { hue: -88, bright: 0.62 })
    .sharpen({ sigma: 0.4 }).webp({ quality: 78 }).toFile(path.join(imgDir, `${name}.webp`));
  manifest[name] = { width: w, height: h };
};
await screen('s-tv.webp', { left: 235, top: 50, width: 790, height: 405 }, 560, 287, stage.tv);
await screen('s-tiles.webp', { left: 165, top: 78, width: 770, height: 445 }, 420, 243, stage.tablet);
await screen('s-stick.webp', { left: 100, top: 60, width: 350, height: 500 }, 168, 240, stage.phone);

const W = 1280, H = 620;
const bgSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#2A2A31"/><stop offset="1" stop-color="#131316"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><ellipse cx="690" cy="560" rx="470" ry="26" fill="#000" opacity=".35"/></svg>`;
const frame = (x, y, w, h, r, rot, stroke = '#3A3A44') => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#0C0C0E" stroke="${stroke}" stroke-width="3"/></g>`;
const rotated = async (file, w, h, rot) => sharp(path.join(imgDir, `${file}.webp`)).resize(w, h).rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const tv = { x: 380, y: 80, w: 600, h: 330 };
const layers = [];
const place = async (file, sw, sh, cx, cy, rot) => {
  const buf = await rotated(file, sw, sh, rot);
  const m = await sharp(buf).metadata();
  layers.push({ input: buf, left: Math.round(cx - m.width / 2), top: Math.round(cy - m.height / 2) });
};
const frames = [
  frame(tv.x, tv.y, tv.w, tv.h, 22, 0, '#4A4A55'),
  `<rect x="650" y="410" width="60" height="40" fill="#1B1B20"/><rect x="560" y="448" width="240" height="14" rx="7" fill="#2A2A31"/>`,
  frame(60, 280, 360, 244, 22, -6),
  frame(1010, 215, 180, 320, 30, 6),
];
const overlay = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${frames.join('')}</svg>`);
await place(stage.tv, 560, 287, tv.x + tv.w / 2, tv.y + tv.h / 2, 0);
await place(stage.tablet, 332, 192, 240, 402, -6);
await place(stage.phone, 144, 205, 1100, 375, 6);
const flatBuf = await sharp(Buffer.from(bgSvg)).composite([{ input: overlay }, ...layers]).png().toBuffer();
const flatWidths = [640, 960, 1280];
for (const w of flatWidths) {
  await sharp(flatBuf).resize({ width: w, kernel: 'lanczos3' }).webp({ quality: 78 }).toFile(path.join(imgDir, `${stage.flat}-${w}.webp`));
}
manifest[stage.flat] = { widths: flatWidths, width: W, height: H };
fs.writeFileSync(path.join(root, 'src', 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 1));

// Logo und Favicons (original gezeichnet)
fs.writeFileSync(path.join(root, 'src', 'app', 'icon.svg'), markSvg(64));
const pub = path.join(root, 'public');
for (const [n, s] of [['logo-512.png', 512], ['favicon-16.png', 16], ['favicon-32.png', 32], ['favicon-48.png', 48]]) {
  await sharp(Buffer.from(markSvg(64)), { density: 72 * Math.max(1, s / 64) * 2 }).resize(s, s).png().toFile(path.join(pub, n));
}
const apple = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="#131316"/><g transform="translate(26 26) scale(2)">${markInner}</g></svg>`;
await sharp(Buffer.from(apple)).png().toFile(path.join(root, 'src', 'app', 'apple-icon.png'));

// OG-Bilder 1200x630
const all = [
  ...Object.values(meta),
  ...Object.entries(guideMeta).map(([k, v]) => ({ path: `/iptv-einrichten/iptv-${k}/`, ...v })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, title: p.title })),
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const lines = []; let line = '';
  for (const w of text.split(' ')) { if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w; }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 4);
};
for (const p of all) {
  const slug = p.path === '/' ? 'start' : p.path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  const lines = wrap(p.title.replace(/\s*\|\s*IPTV Germany VIP$/, ''), 26);
  const tspans = lines.map((l, i) => `<tspan x="80" dy="${i === 0 ? 0 : 74}">${esc(l)}</tspan>`).join('');
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#131316"/><rect width="1200" height="10" fill="#D2202F"/><rect y="10" width="1200" height="6" fill="#F2C230"/><g transform="translate(80 70) scale(1.1)">${markInner}</g><text x="165" y="118" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="700" fill="#F3F1EC">IPTV Germany <tspan fill="#F2C230">VIP</tspan></text><text x="80" y="270" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="700" fill="#F3F1EC">${tspans}</text><text x="80" y="572" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#B9B6AE">iptvgermanyvip.de</text></svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(path.join(ogDir, `gv-${slug}.png`));
}
console.log(`images: ${images.length} sources, og: ${all.length}`);
