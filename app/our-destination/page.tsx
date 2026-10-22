import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Prices from "@/components/Prices";
import { PhotoGrid, Section, SectionHead, Split } from "@/components/Section";
import Timetable from "@/components/Timetable";
import YouTube from "@/components/YouTube";
import { img } from "@/lib/images";
import { included, notIncluded, videos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Destination: Bali Mountain Retreat | Samasthala Yoga",
  description:
    "Discover our Bali YTT destination in Selemadeg. A tranquil oasis nestled in rainforest mountains with lush views & rice fields.",
  alternates: { canonical: "/our-destination" },
};

export default function Destination() {
  return (
    <>
      <PageHero
        strip={[
          { v: "14 nights", k: "at the retreat" },
          { v: "3 meals", k: "vegetarian, every day" },
          { v: "Transfers", k: "to and from Denpasar" },
          { v: "Batukaru", k: "mountain views" },
        ]}
        image={img.jatiluwih}
        alt="Rice terraces at Jatiluwih below Mount Batukaru"
        title="Island of the gods"
        text="Bali Mountain Retreat, in the hills of Selemadeg, among jungle and rice terraces below Mount Batukaru."
        facts={["Airport transfers included", "August: dry season", "Bali time, UTC+8"]}
        actions={
          <Link href="#prices" className="link-arrow">
            Rooms and prices <ArrowIcon />
          </Link>
        }
      />

      <Section>
        <Split image={img.roomTwin} alt="A twin room at the retreat, open to the garden">
          <h2 className="t-h2 text-brand">Everything included</h2>
          <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {included.map((i) => (
              <li key={i} className="flex gap-2">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                {i}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-soft">Not included: {notIncluded.join(", ").toLowerCase()}.</p>
        </Split>
      </Section>

      <Section tone="pale">
        <SectionHead title="Days off" text="Cooking school, temples, villages, jungle walks, rice-field treks, or a massage." />
        <PhotoGrid
          photos={[
            { src: img.puraBatukaru, alt: "Shrines at Pura Luhur Batukaru", caption: "Pura Luhur Batukaru temple" },
            { src: img.batukaruTerraces, alt: "A shrine in the rice terraces of Batukaru", caption: "Batukaru terraces" },
            { src: img.baliBoysFishing, alt: "Boys fishing at sunrise on Bali’s coast", caption: "The coast at sunrise" },
            {
              src: img.dayOffTrips,
              alt: "A jungle swing above the forest canopy",
              caption: "Jungle swings and walks",
            },
          ]}
        />
      </Section>

      <Section id="prices">
        <SectionHead title="Rooms and prices" text="All-inclusive, per person, for the 14 days." />
        <Prices />
      </Section>

      <Section tone="mist">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="t-h2 text-brand">The daily schedule</h2>
            <div className="mt-4">
              <Timetable />
            </div>
          </div>
          {/* From lg the video stretches to the timetable's height, so both columns end on one line. */}
          <div className="flex flex-col">
            <YouTube {...videos.destination} className="aspect-video lg:aspect-auto lg:flex-1" />
            <p className="t-small mt-2 text-soft">Bali Mountain Retreat, Selemadeg</p>
          </div>
        </div>
      </Section>
    </>
  );
}
