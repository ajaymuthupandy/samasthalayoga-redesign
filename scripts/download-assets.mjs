// Downloads the original samasthalayoga.com assets into _source-images (then run optimize-images.mjs).
// Usage: node scripts/download-assets.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://samasthalayoga.com/wp-content/uploads/";
const OUT = path.join(process.cwd(), "_source-images");

const assets = {
  "logo.png": "2025/03/ba6o7vr9k5k4wgsk8owcw0w0sbpglmooadn480w844g0scwowgbwh1y00bpm0ogw0o0o40go0gk1.png",
  "logo-icon-100.png": "2025/03/ba6o7vr9k5k4wgsk8owcw0w0sbpglmooadn480w844g0scwowgbwh1y00bpm0ogw0o0o40go0gk1-100x100.png",

  "hero-home.jpg": "2025/03/Samasthala-Homepage-Picture-3.jpg",
  "hero-what-we-cover.jpg": "2025/03/SamasthalaYogaPoster-1.jpg",
  "hero-splatter.jpg": "2025/03/Samasthala-Yogi-Splatter-Effect-1-scaled.jpg",
  "hero-destination.jpg": "2025/03/Samasthala-Yoga-Bali-Moontain-Retreat-scaled.jpg",
  "hero-team.jpg": "2025/03/1742749942198-scaled.jpg",
  "hero-faq.jpg": "2025/03/SamasthalaYogaPoster-3.jpg",
  "hero-contact.jpg": "2025/03/Bali200-HourTeacherTrainingTabananCombination-4a450d8c.jpg",

  "banner-selemadeg.jpg": "2025/03/Selemadeg-Stripation5-9df59983.jpg",
  "texture-grunge.jpg": "2025/03/Grunge-Background-HD-Wallpapers-14383.jpg",
  "texture-faded-2.jpg": "2025/03/Faded-2-1.jpg",
  "texture-faded-3.jpg": "2025/03/Faded-3.jpg",
  "texture-faded-3b.jpg": "2025/03/Faded-3-1.jpg",

  "woman-meditating.jpg": "2025/03/Woman-Meditating-Samasthala-200-Hour-Teacher-Training-Bali-1-1.jpg",
  "yin-yang.png": "2025/03/360_F_1161848925_Sw7LOnB9mhNJ6NjPZ9YfkOz7F2ynAP5L.png",
  "namaskar.jpg": "2025/03/NamaskarPrayerSamasthalaBali200-HourYogaTeacherTraining2-1024x962.jpg",
  "rys-200.png": "2025/03/rys-200-yoga-alliance-e1623137230308-fotor-bg-remover-202503191732411.png",
  "discounts.jpg": "2025/09/Discounts-scaled.jpg",
  "discounts-destination.jpg": "2025/03/Discounts-930e4cb8.jpg",
  "om-magazine.jpg": "2025/03/OmMagazineImage.jpg",
  "yoga-alliance.png": "2025/03/WebsiteFooterLayoutExampleforSamasthala.png",
  "temple-pillars-yogi.png": "2025/03/9dsr1n3aei8s4swgw8kc800wk4q5oa6axbi4gcwg08c0w8w0gk2e0rmd51zhhcwo088swww4gs0.png",
  "temple.jpg": "2025/03/temple-640w.jpg",
  "bali-boys-fishing.jpg": "2025/03/BaliBoysFishing.jpg",
  "resort.webp": "2025/03/e4450d32-b50c-4ca2-a194-51d2868b8f3f.webp",
  "room-twin.webp": "2025/03/Blue_Karma_Twin_1024x563.webp",
  "day-off-trips.jpg": "2025/03/Samsasthala-Yoga-Day-Off-Trips.jpg",
  "contact.webp": "2025/03/71029996-b5f0-45d2-9895-365a225f293c.webp",

  "team-troy.jpg": "2025/03/Troy-Cropped.jpg",
  "team-kiara.jpg": "2025/03/Kiara-Cropped.jpg",
  "team-athena.jpg": "2025/03/Athena-Bkr-Cropped.jpg",
  "team-richard-hubert.jpg": "2025/03/Richard-Hubert-Cropped-2.jpg",
  "team-lauren.png": "2025/03/Lauen-Brown-Cropped-2.png",
};

await mkdir(OUT, { recursive: true });

let failed = 0;
for (const [name, rel] of Object.entries(assets)) {
  const dest = path.join(OUT, name);
  try {
    await access(dest);
    console.log(`skip  ${name}`);
    continue;
  } catch {}
  const res = await fetch(BASE + rel);
  if (!res.ok) {
    console.error(`FAIL  ${name} (${res.status})`);
    failed++;
    continue;
  }
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`ok    ${name}`);
}

if (failed) process.exit(1);
