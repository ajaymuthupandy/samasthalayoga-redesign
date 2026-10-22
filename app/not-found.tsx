import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "Page not found | Samasthala Yoga" };

const links = [
  { href: "/", label: "Home" },
  { href: "/how-to-book", label: "Prices and booking" },
  { href: "/faq", label: "Questions" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <Section>
      <div className="py-8 md:py-14">
        <h1 className="t-h1 text-brand">Page not found</h1>
        <p className="mt-4 max-w-[46ch] text-lg text-soft">It may have moved when the site was rebuilt. These pages are a good place to start.</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group flex items-center justify-between bg-pale px-5 py-4 text-brand">
                <span className="t-h3">{l.label}</span>
                <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
