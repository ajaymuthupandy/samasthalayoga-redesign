import Image from "next/image";
import Link from "next/link";
import { credits } from "@/lib/credits";
import { img } from "@/lib/images";
import { course, nav, site } from "@/lib/site";
import FooterArt from "./FooterArt";
import { ArrowIcon } from "./Icons";
import MailingList from "./MailingList";

/**
 * The last frame of every page: a closing "next intake" panel that stretches to fill the screen,
 * then the compact footer. Together they are exactly one screen tall (min-h-svh), so scrolling to
 * the end shows this frame alone, with nothing from the section above peeking in.
 */
export default function Footer() {
  type Group = { label: string; links: { label: string; href: string; external?: boolean }[] };
  const children = nav.filter((n) => n.children).map((n) => ({ label: n.label, links: n.children! }));
  const book: Group = { label: "Book", links: nav.filter((n) => !n.children).map((n) => ({ label: n.label, href: n.href! })) };
  const follow: Group = {
    label: "Follow",
    links: [
      { label: "Instagram", href: site.socials.instagram, external: true },
      { label: "Facebook", href: site.socials.facebook, external: true },
      { label: "YouTube", href: site.socials.youtube, external: true },
    ],
  };
  // Two nav columns, as in the footer design: Training over Book, About over Follow.
  const columns: Group[][] = [
    [children[0], book],
    [children[1], follow],
  ];

  return (
    <footer className="flex min-h-svh flex-col bg-brand-deep text-white">
      <div className="grid flex-1 bg-brand sm:grid-cols-2">
        <div className="flex flex-col justify-center gap-4 py-7 pr-[var(--pad)] pl-[var(--edge)] sm:gap-5 sm:py-12 lg:pr-14">
          <h2 className="t-h1">
            Next intake{" "}
            <br />
            {course.dates}
          </h2>
          <p className="max-w-[44ch] text-lg text-white/85">
            Fourteen days in Selemadeg, Bali. At most {course.maxStudents} trainees, all-inclusive from {course.fromPrice}.
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-5">
            <Link href="/how-to-book" className="btn btn-light">
              Book your place <ArrowIcon />
            </Link>
            <a href={`mailto:${site.email}`} className="link-arrow !text-white">
              Ask a question
            </a>
          </div>
        </div>
        <div className="relative hidden min-h-[240px] sm:block">
          <Image
            src={img.tabananHut}
            alt="Rice fields and a farmer’s hut in Tabanan"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative isolate">
        <FooterArt />
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-7 pt-8 pb-8 sm:gap-10 sm:pt-12 sm:pb-12 lg:grid-cols-12 lg:gap-0">
          <div className="col-span-2 lg:col-span-4 lg:row-span-2 lg:pr-10">
            <Link href="/" className="font-display text-[2.25rem] leading-none font-extralight tracking-[-0.03em]">
              Samasthala
            </Link>
            <p className="t-small mt-3 text-white/80">
              {site.venue}
              <br />
              Selemadeg, Tabanan, Bali · Next intake {course.dates}
            </p>
            <a href={`mailto:${site.email}`} className="t-small mt-2 inline-block text-white/90 transition-colors hover:text-[#a9c7ef]">
              {site.email}
            </a>
            <div className="mt-5 hidden items-center gap-2 sm:flex">
              <span className="flex h-16 w-16 items-center justify-center bg-white p-1.5">
                <Image
                  src={img.rys200}
                  alt="Yoga Alliance Registered Yoga School, RYS 200"
                  sizes="64px"
                  className="h-auto w-full"
                />
              </span>
              <span className="flex h-16 items-center bg-white px-4">
                <Image src={img.yogaAlliance} alt="Yoga Alliance" sizes="96px" className="h-auto w-[92px]" />
              </span>
              <span className="flex h-16 items-center bg-white px-4">
                <Image src={img.omMagazine} alt="Om Yoga and Lifestyle magazine" sizes="110px" className="h-auto w-[100px]" />
              </span>
            </div>
          </div>

          <nav aria-label="Footer" className="contents font-sans text-[1.0625rem]">
            {columns.map((col, i) => (
              <div key={i} className="row-span-2 grid grid-rows-subgrid gap-y-7 lg:col-span-2 lg:border-l lg:border-white/15 lg:px-10">
                {col.map((g) => (
                  <div key={g.label}>
                    <p className="text-white/60">{g.label}</p>
                    <ul className="mt-2 space-y-1.5">
                      {g.links.map((l) => (
                        <li key={l.href}>
                          {l.external ? (
                            <a href={l.href} target="_blank" rel="noopener noreferrer" className="-my-1 inline-block py-1 transition-colors hover:text-[#a9c7ef]">
                              {l.label}
                            </a>
                          ) : (
                            <Link href={l.href} className="-my-1 inline-block py-1 transition-colors hover:text-[#a9c7ef]">
                              {l.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>

          <div className="col-span-2 lg:col-span-4 lg:row-span-2 lg:border-l lg:border-white/15 lg:pl-10">
            <p className="font-display text-xl">Letters from the shala</p>
            <div className="mt-4">
              <MailingList />
            </div>
          </div>
        </div>
      </div>

      <div className="wrap t-small flex flex-col gap-2 border-t border-white/10 py-3 text-white/65 sm:py-4 md:flex-row md:items-baseline md:justify-between md:gap-8">
        <p className="shrink-0">© 2025 Samasthala Yoga Limited</p>
        <details className="group md:max-w-[60ch]">
          <summary className="cursor-pointer list-none transition-colors hover:text-white">
            Photo credits{" "}
            <span aria-hidden className="inline-block transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-2 text-white/75">
            Photographs of the region via Wikimedia Commons:{" "}
            {credits.map((c, i) => (
              <span key={c.page}>
                <a href={c.page} className="underline hover:text-white">
                  “{c.title}”
                </a>{" "}
                by {c.by},{" "}
                <a href={c.licenceUrl} className="underline hover:text-white">
                  {c.licence}
                </a>
                {i < credits.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
        </details>
        <a href="#top" className="shrink-0 transition-colors hover:text-white">
          Back to top
        </a>
      </div>
    </footer>
  );
}
