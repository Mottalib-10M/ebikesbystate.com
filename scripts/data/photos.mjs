// Frames every free-license photo on the WHOLE bike at 3:2 (cards show 3:2, so no wheel is ever cut): webp 1200 px and 480 px.
// Box = [x, y, width] as fractions of the source, set by eye; a box larger than the source is completed by mirroring the edge.
import sharp from 'sharp';
import fs from 'node:fs';
const R = process.env.HOME + '/Documents/GitHub/reports/etude-ve-velo-pays-2026-12-12/';
const Q = R + 'construction/ebikesbystate/recherche/photos/', P = R + 'photos-velos/';
const BOX = {
  'rad-radrunner-plus': [Q, 'rad-radrunner-plus.jpg', 0.05, 0.12, 0.88], 'trek-verve-plus-2-lowstep': [Q, 'trek-verve-plus-2-lowstep.jpg', 0.04, 0.17, 0.92],
  'specialized-turbo-levo-4-alloy': [Q, 'specialized-turbo-levo-4-alloy.jpg', 0, 0.05, 1], 'tern-gsd-s10': [Q, 'tern-gsd-s10.jpg', 0.03, 0, 0.939],
  'tern-quick-haul-d8': [Q, 'tern-quick-haul-d8.jpg', -0.06, 0.03, 1.08], 'heybike-helio-f': [Q, 'heybike-helio-f.jpg', 0, 0.15, 0.9],
  'jansno-x70': [Q, 'jansno-x70.jpg', 0, 0, 0.998], 'tenways-cgo600-pro': [Q, 'tenways-cgo600-pro.jpg', 0.055, 0.1, 0.86],
  'addmotor-greattan': [Q, 'addmotor-greattan.jpg', 0.13, 0.2, 0.74],
  'specialized-turbo-vado-2-5-igh': [P, 'specialized-turbo-vado-2.webp', 0.06, 0.02, 0.92], 'specialized-haul-st': [P, 'specialized-globe-haul-st.webp', 0.3, 0.37, 0.655],
  'tern-orox-s12': [P, 'tern-orox.webp', 0.03, 0.1, 0.94], 'tern-quick-haul-long-d9': [P, 'tern-quick-haul-long.webp', 0, 0.12, 0.92],
  'brompton-electric-g-line': [P, 'brompton-electric-g-line.webp', 0.22, 0.18, 0.76], 'stromer-st7': [P, 'stromer-st7.webp', -0.04, 0.025, 1.08], 'addmotor-m-81': [P, 'addmotor-m-81.webp', 0.285, 0.3, 0.7],
};
const O = 'public/images/modeles/';
fs.mkdirSync(`${O}small`, { recursive: true });
for (const [slug, [dir, f, x, y, w]] of Object.entries(BOX)) {
  const { width: W, height: H } = await sharp(dir + f).metadata();
  const b = { left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W) }; b.height = Math.round(b.width / 1.5);
  const l = Math.max(0, b.left), t = Math.max(0, b.top), r = Math.min(W, b.left + b.width), d = Math.min(H, b.top + b.height);
  const brut = await sharp(dir + f).extract({ left: l, top: t, width: r - l, height: d - t }).extend({ left: l - b.left, top: t - b.top, right: b.left + b.width - r, bottom: b.top + b.height - d, extendWith: 'mirror' }).png().toBuffer();
  await sharp(brut).resize(1200, 800, { fit: 'fill' }).webp({ quality: 76 }).toFile(`${O}${slug}.webp`);
  await sharp(brut).resize(480, 320, { fit: 'fill' }).webp({ quality: 74 }).toFile(`${O}small/${slug}.webp`);
}
console.log(Object.keys(BOX).length, 'photos');
