import Link from "next/link";
import { course, discounts, plans } from "@/lib/site";
import { ArrowIcon } from "./Icons";

/** Two all-inclusive plans side by side, then the early-booking discounts in one row. */
export default function Prices() {
  return (
    <div>
      <div className="grid gap-3 md:grid-cols-2">
        {plans.map((p, i) => {
          const dark = i === 0;
          return (
            <div key={p.name} className={`flex flex-col gap-5 p-6 md:p-8 ${dark ? "bg-brand text-white" : "bg-pale"}`}>
              {/* Room note sits under the name on phones, at the right from sm up. */}
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="t-h2">{p.name}</h3>
                <p className={dark ? "text-white/80" : "text-soft"}>{p.who}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-display text-5xl font-light tracking-tight">{p.twin}</p>
                  <p className={`mt-1 ${dark ? "text-white/80" : "text-soft"}`}>twin room · {p.single} single</p>
                </div>
                <Link href="/how-to-book" className={dark ? "btn btn-light" : "btn"}>
                  Book {p.name.toLowerCase()} <ArrowIcon />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-soft">
        All-inclusive: training, {course.nights} nights, meals, manuals, certificate, massage and airport transfers.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {discounts.map((d) => (
          <li key={d.amount} className="flex items-baseline gap-3 bg-mist px-5 py-3 sm:block sm:p-5">
            <span className="t-h2 shrink-0 text-brand">{d.amount}</span>
            <span className="block text-soft sm:mt-1">{d.text}</span>
          </li>
        ))}
      </ul>
      <p className="t-small mt-3 text-soft">Discounts come off the balance after your deposit.</p>
    </div>
  );
}
