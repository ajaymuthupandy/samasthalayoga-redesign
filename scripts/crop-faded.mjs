// The school's original photos have white fades and paint splatter baked into one side.
// Each photo is cropped to its subject, then the white fade is lifted: a fade is the photo blended
// toward white, like haze, so the blend amount is estimated from the darkest nearby pixels
// (dark-channel prior) and inverted. Run: node scripts/crop-faded.mjs
import sharp from "sharp";

const dir = "_source-images";
const crops = [
  { src: "team-troy.jpg", out: "team-troy-clean.jpg", left: 270, top: 0, width: 712, height: 890, lift: true },
  { src: "team-kiara.jpg", out: "team-kiara-clean.jpg", left: 540, top: 0, width: 1420, height: 1775 },
  { src: "team-athena.jpg", out: "team-athena-clean.jpg", left: 40, top: 120, width: 400, height: 500, lift: true },
  { src: "team-richard-hubert.jpg", out: "team-richard-hubert-clean.jpg", left: 900, top: 370, width: 1040, height: 1300 },
  { src: "team-lauren.png", out: "team-lauren-clean.jpg", left: 0, top: 50, width: 424, height: 530, lift: true },
  { src: "namaskar-full.jpg", out: "namaskar-clean.jpg", left: 540, top: 0, width: 710, height: 900 },
  { src: "woman-meditating.jpg", out: "woman-meditating-clean.jpg", left: 0, top: 0, width: 900, height: 799, lift: true },
];

/** Separable min filter over a square window. */
function minFilter(src, w, h, r) {
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let m = 1;
      for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++) m = Math.min(m, src[y * w + k]);
      tmp[y * w + x] = m;
    }
  for (let x = 0; x < w; x++)
    for (let y = 0; y < h; y++) {
      let m = 1;
      for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) m = Math.min(m, tmp[k * w + x]);
      out[y * w + x] = m;
    }
  return out;
}

/** Repeated separable box blur, close to a Gaussian. */
function boxBlur(src, w, h, r, passes) {
  let a = Float32Array.from(src);
  const b = new Float32Array(w * h);
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < h; y++) {
      let sum = 0, n = 0;
      for (let x = -r; x < w + r; x++) {
        if (x + r < w) { sum += a[y * w + x + r]; n++; }
        if (x - r - 1 >= 0) { sum -= a[y * w + x - r - 1]; n--; }
        if (x >= 0 && x < w) b[y * w + x] = sum / n;
      }
    }
    for (let x = 0; x < w; x++) {
      let sum = 0, n = 0;
      for (let y = -r; y < h + r; y++) {
        if (y + r < h) { sum += b[(y + r) * w + x]; n++; }
        if (y - r - 1 >= 0) { sum -= b[(y - r - 1) * w + x]; n--; }
        if (y >= 0 && y < h) a[y * w + x] = sum / n;
      }
    }
  }
  return a;
}

async function liftFade(buf) {
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const scale = w / 600;
  const dark = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) dark[i] = Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) / 255;
  // The fade is smooth, so the haze map is the local dark channel, heavily blurred.
  const local = minFilter(dark, w, h, Math.round(18 * scale));
  const haze = boxBlur(local, w, h, Math.round(14 * scale), 3);
  const out = Buffer.alloc(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    // Leave the photo's own light tones alone: only lift where the dark channel is clearly raised.
    const lifted = Math.max(0, haze[i] - 0.3) / 0.7;
    const t = Math.max(0.25, 1 - 0.95 * lifted);
    for (let c = 0; c < 3; c++) {
      const v = (data[i * 3 + c] - 255) / t + 255;
      out[i * 3 + c] = Math.max(0, Math.min(255, Math.round(v)));
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } });
}

for (const c of crops) {
  let img = sharp(`${dir}/${c.src}`)
    .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
    .flatten({ background: "#ffffff" });
  if (c.lift) img = await liftFade(await img.toBuffer());
  await img.jpeg({ quality: 86, mozjpeg: true }).toFile(`${dir}/${c.out}`);
  console.log(c.out);
}
