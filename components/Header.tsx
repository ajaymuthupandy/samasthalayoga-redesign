"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { img } from "@/lib/images";
import { nav } from "@/lib/site";

/**
 * Plain bar on the shared edge. It slides away while the visitor scrolls down (so it never covers
 * the content or the footer) and returns on the way up. Dropdowns are state-driven and always
 * close on navigation, so nothing stays open over the next page.
 */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile panel
  const [menu, setMenu] = useState<string | null>(null); // desktop dropdown
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close everything on every route change (state reset during render, the React-recommended way).
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setMenu(null);
    setOpen(false);
    setHidden(false);
  }
  // Drop focus from the clicked menu link so nothing stays highlighted on the new page.
  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }, [pathname]);

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 80) setHidden(false);
        else if (y > last + 6) setHidden(true);
        else if (y < last - 6) setHidden(false);
        if (y > last + 6) setMenu(null);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape and outside clicks close the dropdown.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menu]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href?: string) => (href === "/" ? pathname === "/" : !!href && pathname.startsWith(href));

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-black/5 bg-white transition-transform duration-300 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-8">
          <Link href="/" aria-label="Samasthala Yoga, home" className="shrink-0">
            <Image src={img.logo} alt="Samasthala" className="h-12 w-auto" sizes="120px" preload />
          </Link>

          <nav ref={navRef} aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-8 font-sans text-[1.0625rem]">
              {nav.map((item) =>
                item.children ? (
                  <li key={item.label} className="relative" onMouseEnter={() => setMenu(item.label)} onMouseLeave={() => setMenu(null)}>
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={menu === item.label}
                      onClick={() => setMenu((m) => (m === item.label ? null : item.label))}
                      className={`flex h-[72px] items-center gap-1.5 transition-colors hover:text-brand ${
                        item.children.some((c) => isActive(c.href)) ? "text-brand" : "text-ink"
                      }`}
                    >
                      {item.label}
                      <svg
                        viewBox="0 0 12 12"
                        aria-hidden
                        className={`h-2.5 w-2.5 transition-transform ${menu === item.label ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    </button>
                    <ul
                      className={`absolute top-full -left-5 min-w-60 bg-pale py-3 transition-[opacity,transform,visibility] duration-200 ${
                        menu === item.label ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                      }`}
                    >
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setMenu(null)}
                            className={`block px-5 py-2 whitespace-nowrap transition-colors hover:text-brand ${isActive(c.href) ? "text-brand" : "text-ink"}`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href!}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex h-[72px] items-center transition-colors hover:text-brand ${isActive(item.href) ? "text-brand" : "text-ink"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="hidden lg:flex">
            <Link href="/how-to-book" className="btn">
              Book your place
            </Link>
          </div>

          <button
            type="button"
            className="flex h-12 items-center font-sans text-[0.9375rem] font-medium text-brand lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Mobile panel: sibling of <header> so `fixed` resolves against the viewport */}
      <div
        className={`fixed inset-x-0 top-[72px] bottom-0 z-50 overflow-y-auto bg-white transition-[opacity,visibility] duration-200 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="wrap pt-4 pb-10">
          <ul className="space-y-5">
            <li>
              <Link href="/" onClick={() => setOpen(false)} className={`t-h2 ${pathname === "/" ? "text-brand" : "text-ink"}`}>
                Home
              </Link>
            </li>
            {nav.flatMap((item) => (item.children ? item.children : [{ label: item.label, href: item.href! }])).map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className={`t-h2 ${isActive(l.href) ? "text-brand" : "text-ink"}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/how-to-book" onClick={() => setOpen(false)} className="btn mt-10 w-full">
            Book your place
          </Link>
        </nav>
      </div>
    </>
  );
}
