import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import { ArrowIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Prices from "@/components/Prices";
import { Section, SectionHead, Tiles } from "@/components/Section";
import { img } from "@/lib/images";
import { bank, course, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Book and Prices | Samasthala Yoga",
  description:
    "Explore Samasthala Yoga's all-inclusive Bali YTT prices from £1,750 to £2,350. View room options & easily book your training.",
  alternates: { canonical: "/how-to-book" },
};

const payment = [
  {
    q: "When is the balance due?",
    a: <p>60 days before the start. Booking within four weeks of the start means paying in full.</p>,
  },
  {
    q: "What if I cancel my place?",
    a: (
      <p>
        The deposit is non-refundable. Cancel 60+ days ahead for a refund of the balance; later, it becomes credit for any
        Samasthala course.
      </p>
    ),
  },
  { q: "What if you cancel the course?", a: <p>You get everything back, or a place on another course.</p> },
  {
    q: "Anything else?",
    a: (
      <p>
        Please take out travel insurance. <Link href="/faq">All questions</Link>
      </p>
    ),
  },
];

export default function HowToBook() {
  return (
    <>
      <PageHero
        strip={[
          { v: "£500", k: "deposit" },
          { v: "From £1,750", k: "all-inclusive" },
          { v: "Save £350", k: "book early, bring a friend" },
          { v: "60 days", k: "balance due before start" },
        ]}
        image={img.resort}
        alt="The retreat’s pavilion among tropical gardens"
        position="center 60%"
        title="How to book your place"
        text="No checkout button: talk to us, pay the deposit, confirm by email."
        facts={[course.dates, `${course.deposit} deposit`, `From ${course.fromPrice}`]}
        actions={
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Booking: 200-hour YTT, August 2027")}`} className="btn">
            Email to book <ArrowIcon />
          </a>
        }
      />

      <Section>
        <SectionHead title="Prices" text="All-inclusive, per person, for the 14 days." />
        <Prices />
      </Section>

      <Section tone="pale">
        <SectionHead title="Three steps" text="Once you have chosen your room." />
        <Tiles
          items={[
            {
              title: "1. Talk to us",
              text: (
                <>
                  Ask anything at{" "}
                  <a className="text-brand underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  .
                </>
              ),
            },
            {
              title: `2. Pay the ${course.deposit} deposit`,
              text: "By bank transfer to the account below. It holds your place.",
            },
            {
              title: "3. Confirm by email",
              text: (
                <>
                  Tell{" "}
                  <a className="text-brand underline" href={`mailto:${site.bookingEmail}`}>
                    Richard-Hubert
                  </a>{" "}
                  you have paid.
                </>
              ),
            },
          ]}
          tile="bg-white"
        />
        <div className="mt-3 grid gap-x-8 gap-y-4 bg-brand p-6 text-white sm:grid-cols-2 md:p-8 lg:grid-cols-5">
          {bank.map((b) => (
            <div key={b.label}>
              <p className="t-small text-white/75">{b.label}</p>
              <p className="mt-1 text-lg tabular-nums select-all">{b.value}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead title="Payment and refunds" />
        <Faq items={payment} />
      </Section>
    </>
  );
}
