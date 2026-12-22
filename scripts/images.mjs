// Build-Schritt: responsive WebP-Bilder, Hero-Bühne, OG-Bilder, Logo- und Favicon-Dateien.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { images, stage, logos, posters } from '../src/data/images.js';
import { meta, guideMeta } from '../src/data/meta.js';
import { guides, guidePath } from '../src/data/guides.js';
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

const esc0 = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = 'Segoe UI, Arial, sans-serif';
const frameBg = '#1B1B20';
function diagramSvg(d) {
  const W = 1280, H = 720;
  const head = `<rect width="${W}" height="${H}" fill="#131316"/><rect width="${W}" height="8" fill="#D2202F"/><rect y="8" width="${W}" height="5" fill="#F2C230"/><text x="60" y="84" font-family="${FONT}" font-size="42" font-weight="700" fill="#F3F1EC">${esc0(d.title)}</text><text x="${W - 60}" y="40" text-anchor="end" font-family="${FONT}" font-size="22" fill="#8F8C84">Diagramm</text>`;
  const foot = d.foot ? `<text x="60" y="698" font-family="${FONT}" font-size="22" fill="#B9B6AE">${esc0(d.foot)}</text>` : '';
  let body = '';
  if (d.kind === 'path') {
    const n = d.steps.length, rh = n > 4 ? 82 : 92, gap = n > 4 ? 22 : 28, y0 = 132;
    d.steps.forEach((t, i) => {
      const y = y0 + i * (rh + gap);
      body += `<rect x="60" y="${y}" width="1160" height="${rh}" rx="14" fill="#1B1B20" stroke="#3A3A44" stroke-width="2"/><circle cx="116" cy="${y + rh / 2}" r="26" fill="#F2C230"/><text x="116" y="${y + rh / 2 + 11}" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#131316">${i + 1}</text><text x="170" y="${y + rh / 2 + 12}" font-family="${FONT}" font-size="36" fill="#F3F1EC">${esc0(t)}</text>`;
      if (i < n - 1) body += `<path d="M116 ${y + rh + 3} v${gap - 6}" stroke="#D2202F" stroke-width="4"/>`;
    });
  } else if (d.kind === 'cred') {
    d.fields.forEach(([k, v], i) => {
      const y = 140 + i * 128;
      body += `<rect x="60" y="${y}" width="1160" height="108" rx="14" fill="#1B1B20" stroke="#3A3A44" stroke-width="2"/><rect x="60" y="${y}" width="8" height="108" rx="4" fill="#D2202F"/><text x="100" y="${y + 66}" font-family="${FONT}" font-size="34" font-weight="700" fill="#F2C230">${esc0(k)}</text><text x="470" y="${y + 64}" font-family="${FONT}" font-size="28" fill="#F3F1EC">${esc0(v)}</text>`;
    });
  } else if (d.kind === 'bars') {
    d.rows.forEach(([k, v, label], i) => {
      const y = 170 + i * 150, w = Math.round((v / d.max) * 700);
      body += `<text x="60" y="${y + 52}" font-family="${FONT}" font-size="36" fill="#F3F1EC">${esc0(k)}</text><rect x="360" y="${y}" width="700" height="80" rx="12" fill="#1B1B20"/><rect x="360" y="${y}" width="${w}" height="80" rx="12" fill="#F2C230"/><text x="${360 + w + 18}" y="${y + 54}" font-family="${FONT}" font-size="36" font-weight="700" fill="#F3F1EC">${esc0(label)}</text>`;
    });
  }
  return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${head}${body}${foot}</svg>`;
}

for (const im of images) {
  const entry = { widths: [] };
  let base;
  if (im.diagram) {
    base = await sharp(Buffer.from(diagramSvg(im.diagram))).png().toBuffer();
  } else if (im.contain) {
    const prod = await sharp(src(im.source)).flatten({ background: frameBg }).resize({ height: 320, width: 640, fit: 'inside', kernel: 'lanczos3' }).toBuffer();
    base = await sharp({ create: { width: 1280, height: 720, channels: 3, background: frameBg } }).composite([{ input: await sharp(prod).resize({ height: 520, width: 900, fit: 'inside' }).toBuffer(), gravity: 'center' }]).png().toBuffer();
  } else {
    const pipe = sharp(src(im.source)).flatten({ background: frameBg });
    try { let cr = im.crop; if (cr) { const mm = await sharp(src(im.source)).metadata(); const c = { ...cr }; c.left = Math.min(c.left, mm.width - 10); c.top = Math.min(c.top, mm.height - 10); c.width = Math.min(c.width, mm.width - c.left); c.height = Math.min(c.height, mm.height - c.top); cr = c; } base = await (cr ? pipe.extract(cr) : pipe).toBuffer(); } catch (e) { console.error('FAIL', im.name, im.source, JSON.stringify(im.crop), JSON.stringify(await sharp(src(im.source)).metadata().then(m=>[m.width,m.height]))); throw e; }
  }
  const meta0 = await sharp(base).metadata();
  for (const w of im.widths) {
    if (w > meta0.width && !im.contain && !im.diagram) continue;
    const h = Math.round((w * 9) / 16);
    let pipe = sharp(base).resize({ width: w, height: h, fit: 'cover', kernel: 'lanczos3' });
    if (!im.diagram) pipe = grade(pipe, { ...im, bright: im.bright ?? 0.6 }).sharpen({ sigma: 0.5 });
    await pipe.webp({ quality: im.diagram ? 82 : 80 }).toFile(path.join(imgDir, `${im.name}-${w}.webp`));
    entry.widths.push(w);
  }
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * 9) / 16);
  manifest[im.name] = entry;
}

// Senderlogos: Original-SVG (Wikimedia Commons) auf heller Kachel, damit dunkle Logos lesbar bleiben
for (const l of logos) {
  const svg = fs.readFileSync(path.join(root, 'assets', 'logos', l.file + '.svg'));
  const lg = await sharp(svg, { density: 300 }).resize({ width: 190, height: 56, fit: 'inside' }).png().toBuffer();
  await sharp({ create: { width: 220, height: 84, channels: 3, background: '#F3F1EC' } }).composite([{ input: lg, gravity: 'center' }]).webp({ quality: 85 }).toFile(path.join(imgDir, `${l.name}.webp`));
  manifest[l.name] = { width: 220, height: 84 };
}
// Plakate: klein (140 x 210)
for (const p of posters) {
  await sharp(src(p.file)).flatten({ background: '#131316' }).resize({ width: 140, height: 210, fit: 'cover', kernel: 'lanczos3' }).webp({ quality: 74 }).toFile(path.join(imgDir, `${p.name}.webp`));
  manifest[p.name] = { width: 140, height: 210 };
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
  ...guides.map((g) => ({ path: guidePath(g), ...guideMeta[g.key] })),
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
