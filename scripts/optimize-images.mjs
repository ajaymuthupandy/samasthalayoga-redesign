// Builds the web copies of every image the site uses, from the full-size originals.
// Originals live in _source-images/ (git- and Vercel-ignored); web copies go to assets/images/,
// which lib/images.ts imports, so next/image emits each one once with an immutable hash.
// Run: node scripts/optimize-images.mjs
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "_source-images";
const OUT = "assets/images";
const MAX = 2400; // longest edge; heroes fill half a 1440px screen at 2x

// [source, output, options]
const images = [
  ["logo.png", "logo.png", { png: true }],
  ["rys-200.png", "rys-200.png", { png: true, width: 320 }],
  ["yoga-alliance.png", "yoga-alliance.png", { png: true, width: 480 }],
  ["om-magazine.jpg", "om-magazine.jpg", {}],

  ["hero-home-clean.jpg", "hero-home-clean.jpg", {}],
  // Full-size originals from samasthalayoga.com, cropped to the subject so colour reaches the frame.
  ["originals/hero-splatter.jpg", "hero-splatter.jpg", { extract: { left: 527, top: 87, width: 1984, height: 1462 }, width: 2000 }],
  ["originals/hero-team.jpg", "hero-team.jpg", { extract: { left: 4150, top: 0, width: 5066, height: 3424 }, width: 2200, q: 78 }],
  // The full sunset photo, cropped clear of its white splatter edge.
  ["namaskar-full.jpg", "hero-faq.jpg", { extract: { left: 530, top: 0, width: 720, height: 930 } }],
  ["temple-pillars-yogi-2x.png", "temple-pillars-yogi.jpg", { sharpen: true }],

  ["woman-meditating-clean.jpg", "woman-meditating.jpg", {}],
  ["namaskar-clean.jpg", "namaskar-clean.jpg", {}],
  ["bali-boys-fishing.jpg", "bali-boys-fishing.jpg", { extract: { left: 190, top: 0, width: 900, height: 640 } }],
  ["day-off-trips.jpg", "day-off-trips.jpg", { extract: { left: 60, top: 0, width: 700, height: 680 } }],
  ["resort.webp", "resort.webp", { webp: true }],
  ["room-twin.webp", "room-twin.webp", { webp: true }],
  ["contact.webp", "contact.webp", { webp: true }],

  ["team-troy-clean.jpg", "team-troy-clean.jpg", {}],
  ["team-kiara-clean.jpg", "team-kiara-clean.jpg", { width: 1000 }],
  ["team-athena-clean.jpg", "team-athena-clean.jpg", { sharpen: true }],
  ["team-richard-hubert-clean.jpg", "team-richard-hubert-clean.jpg", { width: 1000 }],
  ["team-lauren-clean.jpg", "team-lauren-clean.jpg", { sharpen: true }],

  ["found/batukaru1.jpg", "found/batukaru1.jpg", { width: 1800, q: 74 }],
  ["found/jatiluwih-rice-terraces-sf0002.jpg", "found/jatiluwih-rice-terraces-sf0002.jpg", { width: 1800, q: 74 }],
  ["found/tabanan-regency-indonesia-rice-paddies-05.jpg", "found/tabanan-regency-indonesia-rice-paddies-05.jpg", { width: 1800, q: 74 }],
  ["found/pura-luhur-batukaru-hindu-temple-bali-panoramio.jpg", "found/pura-luhur-batukaru-hindu-temple-bali-panoramio.jpg", { width: 1800, q: 74 }],
  ["found/tabanan-regency-indonesia-rice-paddies-07.jpg", "found/tabanan-regency-indonesia-rice-paddies-07.jpg", { width: 1800, q: 74 }],
];

// Social share card, served by URL from public/.
const og = ["hero-home-clean.jpg", "public/images/og.jpg"];

let before = 0;
let after = 0;
for (const [src, out, o] of images) {
  const from = path.join(SRC, src);
  const to = path.join(OUT, out);
  await mkdir(path.dirname(to), { recursive: true });
  let img = sharp(from).rotate();
  if (o.extract) img = img.extract(o.extract);
  if (o.width) img = img.resize({ width: o.width, withoutEnlargement: true });
  else img = img.resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true });
  if (o.sharpen) img = img.sharpen({ sigma: 0.8 }); // soft, small sources
  if (o.png) img = img.png({ palette: true, quality: 85, compressionLevel: 9, effort: 10 });
  else if (o.webp) img = img.webp({ quality: 78, effort: 6 });
  else img = img.jpeg({ quality: o.q ?? 80, mozjpeg: true, progressive: true });
  await img.toFile(to);
  const a = (await stat(from)).size;
  const b = (await stat(to)).size;
  before += a;
  after += b;
  console.log(`${out.padEnd(58)} ${(a / 1024).toFixed(0).padStart(5)} KB -> ${(b / 1024).toFixed(0).padStart(4)} KB`);
}
await sharp(path.join(SRC, og[0])).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true }).toFile(og[1]);
console.log(`\nTotal ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
