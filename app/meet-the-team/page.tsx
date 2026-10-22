import type { Metadata } from "next";
import Image from "next/image";
import { ArrowIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import YouTube from "@/components/YouTube";
import { team } from "@/lib/content/team";
import { img } from "@/lib/images";
import { videos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Meet the Team | Samasthala Yoga",
  description: "Meet the five E-RYT teachers behind Samasthala Yoga's 200-hour teacher training in Bali: vinyasa, yin, nidra and philosophy.",
  alternates: { canonical: "/meet-the-team" },
};

export default function Team() {
  return (
    <>
      <PageHero
        strip={[
          { v: "5 teachers", k: "E-RYT certified" },
          { v: "30 years", k: "combined experience" },
          { v: "15,000+", k: "hours taught" },
          { v: "16 max", k: "trainees per group" },
        ]}
        image={img.heroTeam}
        alt="A yogi in dancer’s pose at sunset, reflected in the water"
        position="100% center"
        title="Meet our instructors"
        text="Five E-RYT teachers with thousands of hours between them, who remain students of yoga."
        facts={["E-RYT 500", "Vinyasa and yin", "Yoga nidra", "Philosophy"]}
        actions={
          <a href="#teachers" className="link-arrow">
            Meet them below
          </a>
        }
      />

      <Section id="teachers">
        <ul className="grid gap-3">
          {team.map((t) => (
            <li key={t.name} className="grid bg-mist sm:grid-cols-[minmax(0,260px)_1fr]">
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[300px]">
                <Image
                  src={t.photo}
                  alt={`Portrait of ${t.name}`}
                  fill
                  sizes="(min-width: 640px) 260px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: t.position ?? "center 30%" }}
                />
              </div>
              {/* From lg the credentials take the right-hand column, so the tile has no empty half. */}
              <div className="p-6 md:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-x-12">
                <div>
                  <h2 className="t-h2 text-brand">{t.name}</h2>
                  <p className="t-small mt-2 text-soft lg:hidden">{t.tags.join(" · ")}</p>
                  <div className="mt-4 max-w-[70ch] space-y-2">
                    {t.bio.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                  {t.link && (
                    <a href={t.link.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4">
                      {t.link.label} <ArrowIcon />
                    </a>
                  )}
                </div>
                <ul className="t-small hidden space-y-2 self-start border-l border-black/10 pl-6 text-soft lg:mt-2 lg:block">
                  {t.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="pale">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="t-h2 text-brand">How we teach</h2>
            <p className="mt-4 text-lg">
              Knowledgeable, yet always willing to learn. Confident without arrogance. Firm, but filled with love.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[
                { t: "Asana clinic", d: "Every afternoon, posture by posture" },
                { t: "Teaching practice", d: "You teach from the first week" },
                { t: "Evening yin and nidra", d: "Stillness to close each day" },
                { t: "Small group", d: "At most 16, so everyone is seen" },
              ].map((x) => (
                <li key={x.t} className="bg-white p-4">
                  <p className="t-h3 text-brand">{x.t}</p>
                  <p className="t-small mt-1 text-soft">{x.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <YouTube {...videos.team} />
        </div>
      </Section>
    </>
  );
}
