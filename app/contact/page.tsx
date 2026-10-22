import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { ArrowIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { LinkTiles, Section, SectionHead } from "@/components/Section";
import { img } from "@/lib/images";
import { course, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Samasthala Yoga",
  description: "Get in touch with Samasthala Yoga about our 200-hour yoga teacher training in Selemadeg, Bali.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero
        strip={[
          { v: "15–29 Aug", k: "next intake, 2027" },
          { v: "Selemadeg", k: "Tabanan, Bali" },
          { v: "UTC+8", k: "Bali time" },
          { v: `${course.maxStudents} max`, k: "trainees per group" },
        ]}
        image={img.tabananPaddies}
        alt="Rice paddies under a blue sky in Tabanan, Bali"
        title="Contact"
        text="Questions about the training, rooms or travel? We reply to every message ourselves."
        actions={
          <a href={`mailto:${site.email}`} className="link-arrow">
            {site.email} <ArrowIcon />
          </a>
        }
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* The form stretches (its message box grows) so both columns end on the same line. */}
          <div className="flex flex-col lg:col-span-7">
            <h2 className="t-h2 text-brand">Send a message</h2>
            <div className="mt-6 flex-1">
              <ContactForm />
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="space-y-5 bg-pale p-6 md:p-8">
              <div>
                <p className="t-small text-soft">Email</p>
                <a href={`mailto:${site.email}`} className="text-lg text-brand hover:underline">
                  {site.email}
                </a>
              </div>
              <div>
                <p className="t-small text-soft">Bookings</p>
                <a href={`mailto:${site.bookingEmail}`} className="break-all text-brand hover:underline">
                  {site.bookingEmail}
                </a>
              </div>
              <div>
                <p className="t-small text-soft">The retreat</p>
                <p>{site.venue}</p>
                <p className="text-soft">{site.address}</p>
              </div>
              <div className="flex gap-5">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  Instagram
                </a>
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  Facebook
                </a>
                <a href={site.socials.youtube} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  YouTube
                </a>
              </div>
            </div>
            <div className="relative min-h-[220px] flex-1 overflow-hidden">
              <Image
                src={img.contact}
                alt="Watercolour of a Balinese temple gate among flowers"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "center 25%" }}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="pale">
        <SectionHead title="Before you write" text="Most answers are already here." />
        <LinkTiles
          items={[
            {
              href: "/how-to-book",
              title: "Prices and booking",
              text: "Rooms from £1,750, all-inclusive.",
              src: img.roomTwin,
              alt: "A twin room at the retreat",
            },
            {
              href: "/faq",
              title: "Questions",
              text: "Experience, travel, money, refunds.",
              src: img.womanMeditating,
              alt: "Hands in a meditation mudra",
            },
            {
              href: "/our-destination",
              title: "Our destination",
              text: "The retreat and the land around it.",
              src: img.jatiluwih,
              alt: "Rice terraces at Jatiluwih",
            },
          ]}
        />
      </Section>

      {/* The address and a map link sit underneath, so the band is never blank while the map loads (or if it is blocked). */}
      <div className="relative h-[420px] bg-mist">
        <div className="wrap flex h-full flex-col items-center justify-center gap-3 text-center">
          <p className="t-h3 text-brand">{site.venue}</p>
          <p className="max-w-[48ch] text-soft">{site.address}</p>
          <a href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`} target="_blank" rel="noopener noreferrer" className="link-arrow">
            Open in Google Maps <ArrowIcon />
          </a>
        </div>
        <iframe
          src={site.mapEmbed}
          title="Map: Bali Mountain Retreat, Selemadeg"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    </>
  );
}
