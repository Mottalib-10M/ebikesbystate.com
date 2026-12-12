// Redimensionne les photos libres retenues (reports/.../recherche/photos) en webp 1000 px pour public/images/modeles. Rejouable.
import sharp from 'sharp';
import fs from 'node:fs';
const R = process.env.HOME + '/Documents/GitHub/reports/etude-ve-velo-pays-2026-12-12/construction/ebikesbystate/recherche/photos';
const out = {};
for (const f of fs.readdirSync(R).filter((x) => x.endsWith('.jpg'))) {
  const slug = f.replace('.jpg', '');
  const info = await sharp(`${R}/${f}`).rotate().resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/images/modeles/${slug}.webp`);
  out[slug] = { width: info.width, height: info.height };
}
fs.writeFileSync('scripts/data/photos-dims.json', JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, 'photos');
