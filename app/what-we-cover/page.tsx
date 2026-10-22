import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { PhotoGrid, Section, SectionHead, Tiles } from "@/components/Section";
import { img } from "@/lib/images";
import { course, modules } from "@/lib/site";

export const metadata: Metadata = {
  title: "What We Cover: 200-Hour YTT Syllabus | Samasthala Yoga",
  description:
    "Dive into Samasthala Yoga's 200-hour YTT syllabus. Learn Asana, Philosophy, Anatomy, Subtle Body, Yin, & teaching methods.",
  alternates: { canonical: "/what-we-cover" },
};

export default function WhatWeCover() {
  return (
    <>
      <PageHero
        strip={[
          { v: "30 years", k: "combined experience" },
          { v: "15,000+", k: "hours taught" },
          { v: "200 hours", k: "in 14 days" },
          { v: `${course.maxStudents} max`, k: "trainees per group" },
        ]}
        image={img.templePillarsYogi}
        alt="A yogi in side plank between temple pillars"
        title="What we cover"
        text="A refined 200-hour course, taught by seasoned teachers in an immersive Bali setting."
        facts={["14 days", "Small group", "All-inclusive"]}
        actions={
          <Link href="/yoga-teacher-training-programme" className="link-arrow">
            The full syllabus <ArrowIcon />
          </Link>
        }
      />

      <Section>
        <SectionHead
          title="Nine subjects"
          text="Practice, theory and teaching, in one clear order."
          action={
            <Link href="/yoga-teacher-training-programme" className="link-arrow">
              The full syllabus <ArrowIcon />
            </Link>
          }
        />
        <Tiles items={modules.map((m) => ({ title: m.title, text: m.text }))} />
      </Section>

      <Section tone="mist">
        <SectionHead
          title="Why train with us"
          text="Teachers chosen for their fit with the curriculum and their care for every trainee."
        />
        <Tiles
          items={[
            {
              title: "Intensive, not weekends",
              text: "Fourteen days away from daily life let you settle fully into the practice.",
            },
            { title: "Refined content", text: "Complete, practical and easy to digest, refined over years of teaching." },
            {
              title: "Fair, all-inclusive price",
              text: "Training, room, three vegetarian meals a day and transfers in one price.",
            },
          ]}
          tile="bg-white"
        />
      </Section>

      <Section tone="pale">
        <SectionHead
          title="Where you’ll learn"
          action={
            <Link href="/our-destination" className="link-arrow">
              Our destination <ArrowIcon />
            </Link>
          }
        />
        <PhotoGrid
          photos={[
            { src: img.resort, alt: "The retreat’s pavilion among tropical gardens", caption: "The shala pavilion" },
            { src: img.roomTwin, alt: "A twin room at the retreat", caption: "A twin room" },
            { src: img.womanMeditating, alt: "Hands resting in a meditation mudra", caption: "Daily meditation" },
            { src: img.jatiluwih, alt: "Rice terraces at Jatiluwih", caption: "Rice terraces nearby" },
          ]}
        />
      </Section>
    </>
  );
}
