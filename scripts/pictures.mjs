// Turns the downloaded photos and the drawn diagrams into WebP files at display size, and writes image-sources.md.
import sharp from 'sharp';
import { writeFile, mkdir, stat } from 'node:fs/promises';
import { pictures } from '../src/data/pictures.js';

await mkdir('public/pics', { recursive: true });
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const BG = '#14123A', CARD = '#1B1948', MINT = '#3BE0B0';

function flowSvg({ flow, title }) {
  const n = flow.length, step = 370 / n;
  const rows = flow.map((t, i) => {
    const y = 100 + i * step;
    const h = step - 14;
    return `<rect x="90" y="${y}" width="620" height="${h}" rx="12" fill="${CARD}" stroke="${i === n - 1 ? MINT : '#4a47a3'}" stroke-width="2"/><circle cx="130" cy="${y + h / 2}" r="16" fill="${MINT}"/><text x="130" y="${y + h / 2 + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="${BG}">${i + 1}</text><text x="172" y="${y + h / 2 + 9}" font-size="26" fill="#fff">${esc(t)}</text>`;
  }).join('');
  return `<text x="90" y="62" font-size="32" font-weight="700" fill="${MINT}">${esc(title)}</text>${rows}`;
}
function formSvg({ form, title }) {
  const rows = form.map(([label, value], i) => {
    const y = 120 + i * 110;
    return `<text x="90" y="${y}" font-size="22" fill="${MINT}">${esc(label)}</text><rect x="90" y="${y + 14}" width="620" height="60" rx="10" fill="${CARD}" stroke="#4a47a3" stroke-width="2"/><text x="112" y="${y + 53}" font-size="26" fill="#fff">${esc(value)}</text>`;
  }).join('');
  return `<text x="90" y="70" font-size="34" font-weight="700" fill="#fff">${esc(title)}</text>${rows}`;
}

const rows = [];
for (const [name, p] of Object.entries(pictures)) {
  const out = `public/pics/${name}.webp`;
  const limit = p.w >= 1600 ? 145000 : 90000;
  let base;
  if (p.id) {
    base = sharp(`assets/${p.id}.jpg`).resize(p.w, p.h, { fit: 'cover', position: 'attention', kernel: 'lanczos3' });
    if (p.w >= 1600) base = base.modulate({ brightness: 0.82, saturation: 0.95 }).tint({ r: 214, g: 214, b: 255 });
    base = base.sharpen({ sigma: 0.5 });
  } else {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" font-family="Segoe UI, Arial, sans-serif"><rect width="800" height="500" fill="${BG}"/>${p.flow ? flowSvg(p) : formSvg(p)}</svg>`;
    base = sharp(Buffer.from(svg));
  }
  const png = await base.png().toBuffer();
  let q = 86;
  for (;;) {
    await sharp(png).webp({ quality: q }).toFile(out);
    if ((await stat(out)).size <= limit || q <= 40) break;
    q -= 6;
  }
  rows.push(`| public/pics/${name}.webp | ${p.id ? `https://www.pexels.com/photo/${p.id}/` : 'own vector drawing (scripts/pictures.mjs)'} | ${p.id ? 'Pexels free licence, cropped and re-encoded' : 'menu or field diagram'} |`);
}
// A smaller copy of the hero for phones.
await sharp('public/pics/remote-aimed-soccer-match-night.webp').resize(800).webp({ quality: 74 }).toFile('public/pics/remote-aimed-soccer-match-phone.webp');
rows.push('| public/pics/remote-aimed-soccer-match-phone.webp | https://www.pexels.com/photo/1201996/ | phone size of the hero |');
await writeFile('image-sources.md', `# image-sources.md (digiwaveiptv.net)\n\n| file | source | note |\n|---|---|---|\n${rows.join('\n')}\n`);
console.log(rows.length, 'pictures');
