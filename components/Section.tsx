import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const tones = {
  white: "bg-white text-ink",
  pale: "bg-pale text-ink",
  mist: "bg-mist text-ink",
  brand: "bg-brand text-white",
} as const;

/** One section: a tone, the shared edge, the shared padding. */
export function Section({ tone = "white", id, children }: { tone?: keyof typeof tones; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={`sec ${tones[tone]}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Heading row used by every section: title and one line on the left edge, an optional action on the right. */
export function SectionHead({ title, text, action }: { title: string; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
      <div>
        <h2 className="t-h2 text-brand">{title}</h2>
        {text && <p className="mt-2 text-soft">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Picture and content side by side inside the shared edge. */
export function Split({
  image,
  alt,
  reverse = false,
  position = "center",
  children,
}: {
  image: StaticImageData;
  alt: string;
  reverse?: boolean;
  position?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className={`relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[340px] ${reverse ? "lg:order-2" : ""}`}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <div className="self-center">{children}</div>
    </div>
  );
}

/** Filled tiles in a tight grid. */
export function Tiles({
  items,
  cols = 3,
  tile = "bg-pale",
}: {
  items: { title: string; text: ReactNode; meta?: string }[];
  cols?: 2 | 3 | 4;
  tile?: string;
}) {
  const c = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <ul className={`grid gap-3 ${c}`}>
      {items.map((t) => (
        <li key={t.title} className={`${tile} p-6`}>
          <h3 className="t-h3 text-brand">{t.title}</h3>
          <p className="mt-2 text-pretty text-ink/85">{t.text}</p>
          {t.meta && <p className="t-small mt-3 text-soft">{t.meta}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Equal photo tiles with a one-line caption under each. */
export function PhotoGrid({ photos }: { photos: { src: StaticImageData; alt: string; caption: string; position?: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {photos.map((p) => (
        <li key={p.caption}>
          <div className="group relative aspect-[4/3] overflow-hidden">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: p.position ?? "center" }}
            />
          </div>
          <p className="t-small mt-2 text-soft">{p.caption}</p>
        </li>
      ))}
    </ul>
  );
}

/** A row of key figures on the brand blue. */
export function StatStrip({ stats }: { stats: { v: string; k: string }[] }) {
  return (
    <div className="bg-brand text-white">
      <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4">
        {stats.map((s) => (
          <li key={s.k}>
            <p className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] leading-tight font-normal tracking-normal">{s.v}</p>
            <p className="mt-1 font-display text-[1.0625rem] font-normal tracking-normal text-balance text-white/85">{s.k}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Picture tiles that link onward: fills a row with something useful instead of empty space. */
export function LinkTiles({
  items,
}: {
  items: { href: string; title: string; text: string; src: StaticImageData; alt: string; position?: string }[];
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {items.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="group flex h-full flex-col bg-white">
            <span className="relative block aspect-[16/9] overflow-hidden">
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: t.position ?? "center" }}
              />
            </span>
            <span className="flex flex-1 items-start justify-between gap-4 p-5">
              <span>
                <span className="t-h3 block text-brand">{t.title}</span>
                <span className="mt-1 block text-soft">{t.text}</span>
              </span>
              <span aria-hidden className="mt-1 font-sans text-brand transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
