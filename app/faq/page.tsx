import type { Metadata } from "next";
import Faq from "@/components/Faq";
import { ArrowIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { Section, SectionHead } from "@/components/Section";
import { faqGroups } from "@/lib/content/faq";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ: Bali Yoga Teacher Training | Samasthala Yoga",
  description: "Find answers to frequently asked questions about Samasthala Yoga's Bali YTT. Get all the information you need.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        strip={[
          { v: "£500", k: "deposit holds your place" },
          { v: "60 days", k: "balance due before start" },
          { v: "16 max", k: "trainees per group" },
          { v: "RYT 200", k: "on completion" },
        ]}
        image={img.heroFaq}
        alt="A yogi in prayer at sunset beside a Balinese pavilion"
        position="100% center"
        title="Questions, answered"
        text="Everything to know before you join us in Bali. Anything missing? Email us."
        facts={faqGroups.map((g) => ({ label: g.title, href: `#${g.id}` }))}
        actions={
          <a href={`mailto:${site.email}`} className="link-arrow">
            {site.email} <ArrowIcon />
          </a>
        }
      />
      <Section>
        <div className="grid gap-10">
          {faqGroups.map((g) => (
            <div key={g.id} id={g.id} className="scroll-mt-24">
              <SectionHead title={g.title} />
              <Faq items={g.items} />
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
