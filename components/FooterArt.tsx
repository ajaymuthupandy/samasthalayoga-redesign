/**
 * Faint backdrop for the footer: palm fronds in three corners, a mountain range and two drifting
 * lines on the right. Pure SVG, drawn in white at low opacity, so it never competes with the text.
 */

const r = (n: number) => Math.round(n * 10) / 10;

/** One palm frond pointing along +x from the origin: a curved stem with paired, tapering leaflets. */
function frondPath(length: number, bend: number, maxLeaf: number, count = 15) {
  const cx = length * 0.5;
  const cy = -bend;
  let d = "";
  for (let i = 0; i < count; i++) {
    const t = 0.06 + (0.92 * i) / (count - 1);
    const px = 2 * (1 - t) * t * cx + t * t * length;
    const py = 2 * (1 - t) * t * cy;
    const a = Math.atan2(2 * (1 - t) * cy + 2 * t * -cy, 2 * (1 - t) * cx + 2 * t * (length - cx));
    const len = maxLeaf * (1 - 0.72 * Math.pow(t, 1.3));
    for (const s of [1, -1]) {
      const dir = a + s * (0.95 - 0.35 * t);
      const tx = px + len * Math.cos(dir);
      const ty = py + len * Math.sin(dir);
      const nx = -Math.sin(dir);
      const ny = Math.cos(dir);
      const w = len * 0.1;
      const mx = (px + tx) / 2 + nx * s * w * 0.9;
      const my = (py + ty) / 2 + ny * s * w * 0.9;
      d += `M${r(px)} ${r(py)}Q${r(mx + nx * w)} ${r(my + ny * w)} ${r(tx)} ${r(ty)}Q${r(mx - nx * w)} ${r(my - ny * w)} ${r(px)} ${r(py)}Z`;
    }
  }
  return { leaves: d, stem: `M0 0Q${r(cx)} ${r(cy)} ${r(length)} 0` };
}

type Frond = { angle: number; length: number; bend: number; leaf: number };

function Fronds({ origin, fronds, className }: { origin: [number, number]; fronds: Frond[]; className: string }) {
  return (
    <svg viewBox="0 0 320 320" className={`absolute overflow-visible ${className}`} fill="currentColor">
      {fronds.map((f, i) => {
        const p = frondPath(f.length, f.bend, f.leaf);
        return (
          <g key={i} transform={`translate(${origin[0]} ${origin[1]}) rotate(${f.angle})`}>
            <path d={p.leaves} />
            <path d={p.stem} fill="none" stroke="currentColor" strokeWidth="2" />
          </g>
        );
      })}
    </svg>
  );
}

export default function FooterArt() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden text-white/[0.1]">
      <Fronds
        origin={[0, 320]}
        className="-bottom-8 -left-12 w-[180px] sm:w-[260px]"
        fronds={[
          { angle: -18, length: 250, bend: 36, leaf: 62 },
          { angle: -52, length: 280, bend: -30, leaf: 70 },
          { angle: -80, length: 220, bend: 28, leaf: 56 },
        ]}
      />
      <Fronds
        origin={[320, 0]}
        className="-top-10 -right-6 w-[170px] sm:w-[230px]"
        fronds={[
          { angle: 118, length: 260, bend: 32, leaf: 64 },
          { angle: 150, length: 230, bend: -28, leaf: 58 },
        ]}
      />
      <Fronds
        origin={[320, 320]}
        className="-right-10 -bottom-12 hidden w-[300px] lg:block"
        fronds={[
          { angle: 200, length: 250, bend: -34, leaf: 64 },
          { angle: 232, length: 280, bend: 30, leaf: 70 },
          { angle: 262, length: 210, bend: -26, leaf: 54 },
        ]}
      />

      <svg
        viewBox="0 0 800 260"
        preserveAspectRatio="xMaxYMax meet"
        className="absolute right-0 bottom-0 h-auto w-[90%] sm:w-[62%] lg:w-[52%]"
      >
        <defs>
          <linearGradient id="footer-mtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M180 260 C260 215 300 200 360 196 C410 192 440 170 480 150 L540 112 C560 100 572 98 590 108 L650 142 C680 158 700 150 730 160 C760 170 780 176 800 172 L800 260 Z"
          fill="url(#footer-mtn)"
        />
        <path
          d="M340 260 C400 236 450 226 500 214 C540 204 560 186 600 176 C640 168 680 184 720 196 C752 206 780 204 800 200 L800 260 Z"
          fill="url(#footer-mtn)"
        />
        <path
          d="M0 252 C120 250 190 236 250 200 C300 168 330 150 380 162 C440 176 470 230 560 246 C620 256 700 250 800 240"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <path
          d="M60 258 C160 254 230 236 290 208 C330 190 360 182 400 192 C450 204 500 240 580 252 C650 260 720 256 800 250"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
