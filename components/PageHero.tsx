import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { team } from "@/lib/content/team";
import { img } from "@/lib/images";
import { StatStrip } from "./Section";

/** A hero chip: plain text, or a jump link to a section further down the page. */
export type Fact = string | { label: string; href: string };

const chip = "bg-pale px-2 py-1.5 font-sans text-[0.8125rem] text-brand sm:px-3 sm:text-sm";

/**
 * Full-screen split hero: title and essentials on the shared left edge, picture filling the right
 * half, and a strip of key figures along the bottom. Exactly one screen tall (below the header).
 */
export default function PageHero({
  image,
  alt,
  title,
  text,
  facts,
  actions,
  strip,
  position = "center",
}: {
  image: StaticImageData;
  alt: string;
  title: ReactNode;
  text: ReactNode;
  facts?: Fact[];
  actions?: ReactNode;
  strip?: { v: string; k: string }[];
  position?: string;
}) {
  return (
    <section className="flex min-h-[calc(100svh-73px)] flex-col bg-white">
      <div className="grid flex-1 grid-rows-[1fr_auto] lg:grid-cols-2 lg:grid-rows-1">
        <div className="relative aspect-[3/2] lg:order-2 lg:aspect-auto">
          <Image src={image} alt={alt} fill preload quality={85} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: position }} />
        </div>
        {/* Copy and trust row as one group, centred in the column, so no band of the half sits empty. */}
        <div className="fade-up flex flex-col justify-center gap-5 py-8 pr-[var(--pad)] pl-[var(--edge)] lg:order-1 lg:py-10 lg:pr-14">
          <h1 className="t-h1 text-brand">{title}</h1>
          <p className="max-w-[46ch] text-lg text-soft">{text}</p>
          {facts && (
            <ul className="flex flex-wrap gap-1.5 sm:gap-2">
              {facts.map((f) =>
                typeof f === "string" ? (
                  <li key={f} className={chip}>
                    {f}
                  </li>
                ) : (
                  <li key={f.label}>
                    <a href={f.href} className={`${chip} block transition-colors hover:bg-brand hover:text-white`}>
                      {f.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          )}
          {actions && <div className="mt-1 flex flex-wrap items-center gap-5">{actions}</div>}

          <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-4 bg-mist px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex">
                {team.map((t, i) => (
                  <span key={t.name} className={`relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-mist ${i ? "-ml-2.5" : ""}`}>
                    <Image src={t.photo} alt="" fill sizes="40px" className="object-cover" style={{ objectPosition: t.position ?? "center 30%" }} />
                  </span>
                ))}
              </div>
              <p className="t-small text-ink">Taught by five E-RYT teachers</p>
            </div>
            <div className="flex items-center gap-3">
              <Image src={img.rys200} alt="" sizes="40px" className="h-10 w-10" />
              <p className="t-small text-ink">Registered with Yoga Alliance</p>
            </div>
          </div>
        </div>
      </div>
      {strip && <StatStrip stats={strip} />}
    </section>
  );
}
