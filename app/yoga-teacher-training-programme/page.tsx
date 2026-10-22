import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { Section, SectionHead, Split, Tiles } from "@/components/Section";
import { img } from "@/lib/images";
import { modules } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Programme: Style, Subjects and Manuals | Samasthala Yoga",
  description:
    "Vinyasa and yin in balance: the nine subjects of Samasthala Yoga's 200-hour training in Bali, and the two manuals you keep.",
  alternates: { canonical: "/yoga-teacher-training-programme" },
};

export default function Programme() {
  return (
    <>
      <PageHero
        strip={[
          { v: "9 subjects", k: "asana to Ayurveda" },
          { v: "180 pages", k: "training manual" },
          { v: "Vinyasa + yin", k: "two styles, in balance" },
          { v: "RYT 200", k: "Yoga Alliance certificate" },
        ]}
        image={img.heroSplatter}
        alt="A yogi meditating in lotus pose, painted in watercolour splashes"
        position="center 45%"
        title="Our style and philosophy"
        text="Vinyasa flow and yin at the core, so you can teach any class, to any student, anywhere."
        facts={["Asana", "Philosophy", "Anatomy", "Pranayama", "Yin"]}
        actions={
          <Link href="/how-to-book" className="btn">
            Book your place <ArrowIcon />
          </Link>
        }
      />

      <Section>
        <SectionHead title="Nine subjects" text="Taught in a clear order and practised every day." />
        <Tiles items={modules.map((m) => ({ title: m.title, text: m.text, meta: m.terms.join(" · ") }))} />
      </Section>

      <Section tone="pale">
        <Split image={img.namaskar} alt="A yogi in prayer at sunset beside a Balinese pavilion" position="center 70%">
          <h2 className="t-h2 text-brand">Two manuals, yours to keep</h2>
          <p className="mt-4 text-lg">
            A 180-page training manual and a separate Yin manual, sent 30 days before the start so you can read ahead.
          </p>
          <p className="mt-4 text-soft">The main manual covers all nine subjects; the Yin manual goes deeper into slow, held practice.</p>
        </Split>
      </Section>
    </>
  );
}
