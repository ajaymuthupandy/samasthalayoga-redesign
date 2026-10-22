import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Prices from "@/components/Prices";
import { PhotoGrid, Section, SectionHead, Split } from "@/components/Section";
import Timetable from "@/components/Timetable";
import { team } from "@/lib/content/team";
import { img } from "@/lib/images";
import { course, modules } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const faq = [
  { q: "Do I have to want to teach?", a: <p>No. Many come to deepen their practice, and still leave ready to teach.</p> },
  { q: "How much experience do I need?", a: <p>About a year of regular asana practice, ideally some vinyasa or ashtanga.</p> },
  { q: "Is it accredited?", a: <p>Yes. You graduate certified with Yoga Alliance and can register as an RYT 200.</p> },
  {
    q: "How do I book?",
    a: (
      <p>
        Pay the {course.deposit} deposit by bank transfer, then email us. <Link href="/how-to-book">How to book</Link>
      </p>
    ),
  },
];

export default function Home() {
  return (
    <>
      <PageHero
        strip={[
          { v: "200 hours", k: "of training" },
          { v: "14 days", k: "fully immersive" },
          { v: `${course.maxStudents} max`, k: "trainees per group" },
          { v: "RYS 200", k: "Yoga Alliance school" },
        ]}
        image={img.heroHome}
        alt="Watercolour of Bali’s temple skyline with a yogi in pigeon pose"
        position="70% 40%"
        title="200-hour yoga teacher training in Bali"
        text="Fourteen days of vinyasa and yin in the mountains of Selemadeg. Certified by Yoga Alliance."
        facts={[course.dates, `Max ${course.maxStudents} trainees`, `From ${course.fromPrice}`]}
        actions={
          <>
            <Link href="/how-to-book" className="btn">
              Book your place <ArrowIcon />
            </Link>
            <Link href="/yoga-teacher-training-programme" className="link-arrow">
              See the syllabus
            </Link>
          </>
        }
      />

      <Section>
        <Split image={img.womanMeditating} alt="A trainee’s hands in a meditation mudra" position="30% center">
          <h2 className="t-h2 text-brand">Samasthala means balance</h2>
          <p className="mt-4 text-lg">
            We pair dynamic vinyasa with traditional hatha yin: the yang and yin of practice. Few Yoga Alliance courses teach
            both.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2">
            {modules.slice(0, 6).map((m) => (
              <li key={m.title} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-brand" />
                {m.title}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link href="/yoga-teacher-training-programme" className="link-arrow">
              All nine subjects <ArrowIcon />
            </Link>
            <span className="flex items-center gap-4">
              <Image src={img.rys200} alt="Yoga Alliance Registered Yoga School, RYS 200" sizes="64px" className="h-12 w-12" />
              <Image src={img.yogaAlliance} alt="Yoga Alliance" sizes="128px" className="h-12 w-auto" />
            </span>
          </div>
        </Split>
      </Section>

      <Section tone="pale">
        <SectionHead
          title="The place"
          text="In the hills of Tabanan, below Mount Batukaru."
          action={
            <Link href="/our-destination" className="link-arrow">
              Our destination <ArrowIcon />
            </Link>
          }
        />
        <PhotoGrid
          photos={[
            { src: img.resort, alt: "The retreat’s pavilion among tropical gardens", caption: "The retreat" },
            { src: img.roomTwin, alt: "A twin room at the retreat", caption: "A twin room" },
            { src: img.jatiluwih, alt: "Rice terraces at Jatiluwih", caption: "Jatiluwih terraces, nearby" },
            { src: img.puraBatukaru, alt: "Shrines at Pura Luhur Batukaru", caption: "Pura Luhur Batukaru" },
          ]}
        />
      </Section>

      <Section>
        <Split image={img.namaskar} alt="A yogi in prayer at sunset beside a Balinese pavilion" position="center 70%" reverse>
          <h2 className="t-h2 text-brand">A day at the shala</h2>
          <div className="mt-4">
            <Timetable row="bg-mist" />
          </div>
        </Split>
      </Section>

      <Section tone="mist">
        <SectionHead
          title="Your teachers"
          text="Five E-RYT teachers, thousands of hours between them."
          action={
            <Link href="/meet-the-team" className="link-arrow">
              Meet the team <ArrowIcon />
            </Link>
          }
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((t, i) => (
            <li key={t.name} className={i === 0 ? "col-span-2 sm:col-span-1" : ""}>
              <Link href="/meet-the-team" className="group block bg-white">
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/10] sm:aspect-[4/5]" : "aspect-[4/5]"}`}>
                  <Image
                    src={t.photo}
                    alt={`Portrait of ${t.name}`}
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: t.position ?? "center 30%" }}
                  />
                </div>
                <div className="p-3">
                  <p className="t-h3 group-hover:text-brand">{t.name}</p>
                  <p className="t-small text-soft">{t.tags[0]}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead title="Prices" text={`All-inclusive. A ${course.deposit} deposit holds your place.`} />
        <Prices />
      </Section>

      <Section tone="pale">
        <SectionHead
          title="Questions"
          action={
            <Link href="/faq" className="link-arrow">
              All questions <ArrowIcon />
            </Link>
          }
        />
        <Faq items={faq} tile="bg-white" />
      </Section>
    </>
  );
}
