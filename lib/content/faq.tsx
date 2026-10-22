import Link from "next/link";
import type { QA } from "@/components/Faq";
import { course, site } from "@/lib/site";

const ext = "text-brand underline decoration-azure underline-offset-2";

export const faq: QA[] = [
  {
    q: "Is this course only for people who want to teach?",
    a: <p>No. It suits aspiring teachers and anyone wanting to deepen their knowledge and personal growth. You’ll still graduate with every tool you need to teach.</p>,
  },
  {
    q: "How much yoga experience do I need?",
    a: (
      <>
        <p>Ideally a year of asana practice, 2–3 times a week, with 3–6 months of vinyasa flow or aṣṭāṅga. Pilates, martial arts, fitness and dance backgrounds are considered too.</p>
        <p>If you’re versed in the practice, willing to work hard and passionate about yoga, you’re more ready than you know.</p>
      </>
    ),
  },
  {
    q: "Can I start teaching straight after the course?",
    a: <p>Yes. You’ll teach one-on-one, in small groups and in front of the whole class, so you find your own voice and leave ready to teach.</p>,
  },
  {
    q: "Why an intensive abroad instead of a weekend programme?",
    a: (
      <p>
        Weekend courses spread over months lack rhythm. Going deep into philosophy and self-study needs your full attention, away
        from work and everyday life. The intensive gives you that space, plus the chance to experience Bali.
      </p>
    ),
  },
  {
    q: "What do I need to do to pass?",
    a: <p>Be attentive, open-minded, respectful and willing to work. Yoga Alliance® requires 100% attendance; if something unavoidable happens, we’ll arrange private catch-up sessions.</p>,
  },
  {
    q: "How do I prepare?",
    a: <p>Keep practising! You’ll receive the course material 30 days before the start, so it helps to read through it.</p>,
  },
  {
    q: "How much does it cost?",
    a: (
      <p>
        From {course.fromPrice} for basic shared accommodation and training, up to £2,350 for a single deluxe room, all-inclusive.{" "}
        <Link href="/how-to-book" className={ext}>See all prices</Link>.
      </p>
    ),
  },
  {
    q: "What is included in the course fee?",
    a: (
      <ul>
        <li>Three healthy vegetarian meals daily</li>
        <li>{course.nights} nights’ accommodation</li>
        <li>180-page training manual + Yin manual</li>
        <li>RYT Hatha | Vinyasa | Yin 200-hour certification</li>
        <li>1 Balinese massage and free mountain spring water</li>
        <li>Airport transfers both ways</li>
      </ul>
    ),
  },
  {
    q: "What is your refund policy?",
    a: (
      <ul>
        <li>Deposits are non-refundable. If we cancel, you get 100% back or an alternative placement.</li>
        <li>Cancel 60+ days before the start: the balance (minus deposit) is refunded.</li>
        <li>Within 60 days: no refund, but credit transfers to any Samasthala course with no expiry.</li>
        <li>Please buy travel/cancellation insurance; we can’t cover flights or other costs.</li>
      </ul>
    ),
  },
  {
    q: "When should I pay?",
    a: (
      <p>
        Secure your spot with a {course.deposit} deposit now. The balance is due 60 days before the start; if it isn’t received four
        weeks before, your place goes to the waiting list. Registering within four weeks of the start means paying in full.
      </p>
    ),
  },
  {
    q: "Is this course accredited?",
    a: <p>Yes. On completion you’re Yoga Alliance® accredited and can use the title RYT 200, recognised in 130+ countries.</p>,
  },
  {
    q: "Do I book my own flights?",
    a: <p>Yes. Fly into Ngurah Rai International Airport (DPS, Denpasar). Our drivers meet you there for the scenic transfer up to the mountain retreat.</p>,
  },
  {
    q: "What should I bring?",
    a: (
      <ul>
        <li>Your own mat if you prefer (a foldable travel mat is ideal); mats are provided</li>
        <li>Shawls, cardigans and a light rain jacket: the mountain is cooler</li>
        <li>A sarong for temple visits; shoulders and knees covered</li>
        <li>Notebooks, pens and markers</li>
        <li>Toiletries, DEET repellent, sunscreen, hand sanitiser and a first-aid kit</li>
        <li>A good probiotic and digestive enzymes (laundry service available nearby)</li>
      </ul>
    ),
  },
  {
    q: "What health precautions should I take?",
    a: (
      <p>
        Check with your local travel clinic about vaccinations.{" "}
        <a href="https://bali.com/bali/travel-guide/health-safety/vaccinations-for-bali/" target="_blank" rel="noopener noreferrer" className={ext}>
          Vaccinations for Bali
        </a>
        .
      </p>
    ),
  },
  {
    q: "Can my friend or partner stay with me?",
    a: <p>The intensive works best with time and space away from daily life and bonds formed with the group, so we recommend coming on your own.</p>,
  },
  {
    q: "How many students attend?",
    a: <p>We keep groups small: a maximum of {course.maxStudents} students.</p>,
  },
  {
    q: "Will I have to share a room?",
    a: <p>It depends on your room choice. Twin Basic and Twin Deluxe are shared; a Single room is entirely your own.</p>,
  },
  {
    q: "Will I get time to study and socialise?",
    a: <p>Yes. Evenings and days off are free to study, read, socialise, join activities or simply relax at the villa.</p>,
  },
  {
    q: "Do you cater for special diets?",
    a: <p>Yes. Gluten-free, dairy-free and other requests can be catered for if you let us know in advance.</p>,
  },
  {
    q: "Is Wi-Fi available?",
    a: <p>Yes. You’ll get the password on site.</p>,
  },
  {
    q: "What money will I need?",
    a: (
      <ul>
        <li>Meals and accommodation are covered; around £350 is plenty for gifts and day trips.</li>
        <li>Cards are widely accepted, but always carry some cash. Tell your bank you’re travelling.</li>
        <li>Change only a little at the airport; rates are better in town. US notes must be recent and undamaged.</li>
        <li>Staying longer? Budget about £500 a week and mind the 30-day visa stamp.</li>
        <li>
          <a href="https://www.bali.com/information-tips-must-know-advice.html" target="_blank" rel="noopener noreferrer" className={ext}>
            Bali travel tips
          </a>
        </li>
      </ul>
    ),
  },
  {
    q: "How do I sign up?",
    a: (
      <p>
        Apply and pay your deposit at your earliest convenience. <Link href="/how-to-book" className={ext}>How to book</Link>, or email{" "}
        <a href={`mailto:${site.email}`} className={ext}>{site.email}</a>.
      </p>
    ),
  },
];

/** The FAQ page's sections: every question above, in one of three groups, in the order listed. */
const groups = [
  {
    id: "course",
    title: "The course",
    qs: [
      "Is this course only for people who want to teach?",
      "How much yoga experience do I need?",
      "Can I start teaching straight after the course?",
      "Why an intensive abroad instead of a weekend programme?",
      "What do I need to do to pass?",
      "How do I prepare?",
      "Is this course accredited?",
      "How many students attend?",
      "Will I get time to study and socialise?",
    ],
  },
  {
    id: "booking",
    title: "Booking and money",
    qs: [
      "How much does it cost?",
      "What is included in the course fee?",
      "When should I pay?",
      "What is your refund policy?",
      "How do I sign up?",
      "What money will I need?",
    ],
  },
  {
    id: "stay",
    title: "Travel and stay",
    qs: [
      "Do I book my own flights?",
      "What should I bring?",
      "What health precautions should I take?",
      "Will I have to share a room?",
      "Can my friend or partner stay with me?",
      "Do you cater for special diets?",
      "Is Wi-Fi available?",
    ],
  },
];

export const faqGroups = groups.map((g) => ({
  id: g.id,
  title: g.title,
  items: g.qs.map((q) => {
    const item = faq.find((f) => f.q === q);
    if (!item) throw new Error(`FAQ group "${g.title}" lists an unknown question: ${q}`);
    return item;
  }),
}));
