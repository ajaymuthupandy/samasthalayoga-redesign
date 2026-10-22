// Single source of truth for site-wide facts (contact, course, prices, timetable, nav).

export const site = {
  name: "Samasthala Yoga",
  url: "https://samasthalayoga.com",
  email: "info@samasthalayoga.com",
  bookingEmail: "richard-hubert@samasthalayoga.com",
  // Add a number (digits only, with country code) to enable WhatsApp links.
  whatsapp: "",
  venue: "The Mountain Shala, Bali Mountain Retreat",
  address: "Jalan Arjuna, Br. Biyahan, Wanagiri, Selemadeg, Tabanan, Bali 82162, Indonesia",
  mapEmbed:
    "https://maps.google.com/maps?q=Jalan%20Arjuna%20Br.%20Biyahan%2C%20Wanagiri%2C%20Kec.%20Selemadeg%2C%20Kabupaten%20Tabanan%2C%20Bali%2082162%2C%20Indonesia&t=m&z=10&output=embed&iwloc=near",
  socials: {
    instagram: "https://www.instagram.com/samasthalayogabali",
    facebook: "https://www.facebook.com/samasthalayoga/",
    youtube: "https://www.youtube.com/@samasthalayoga9889",
  },
  elfsightAppId: "ee90389c-4ae4-46bd-9bb9-4a5c2afc6c0a",
} as const;

export const course = {
  name: "Dynamic Vinyasa and Yin 200-hour yoga teacher training",
  dates: "15–29 August 2027",
  fromPrice: "£1,750",
  deposit: "£500",
  maxStudents: 16,
  days: 14,
  nights: 14,
};

/** Two all-inclusive plans; each price covers training, room, meals, manuals and transfers. */
export const plans = [
  {
    name: "Basic",
    who: "Simple, comfortable room",
    twin: "£1,750",
    single: "£2,150",
  },
  {
    name: "Deluxe",
    who: "More space · few rooms left",
    twin: "£1,950",
    single: "£2,350",
  },
];

export const discounts = [
  { amount: "£250", text: "off when you book six months before the start" },
  { amount: "£150", text: "off when you book three months before the start" },
  { amount: "£100", text: "more off when you join with a friend" },
];

export const bank = [
  { label: "Account name", value: "Samasthala Yoga Limited" },
  { label: "Account number", value: "07-49-39-34" },
  { label: "Sort code", value: "60-83-71" },
  { label: "IBAN", value: "GB60 SRLG 6083 7107 4939 34" },
  { label: "BIC / SWIFT", value: "SRLGGB2L" },
];

/** The shala's day, in Bali time (WITA, UTC+8). Minutes since midnight drive the live timetable. */
export const schedule = [
  { start: 450, end: 540, time: "07:30", what: "Pranayama and asana" },
  { start: 570, end: 630, time: "09:30", what: "Breakfast" },
  { start: 630, end: 780, time: "10:30", what: "Anatomy, yin and philosophy" },
  { start: 780, end: 840, time: "13:00", what: "Lunch" },
  { start: 840, end: 900, time: "14:00", what: "Asana clinic" },
  { start: 900, end: 1020, time: "15:00", what: "Methodology and teaching practice" },
  { start: 1050, end: 1140, time: "17:30", what: "Evening yin, yoga nidra, workshop" },
  { start: 1170, end: 1230, time: "19:30", what: "Dinner" },
  { start: 1230, end: 1320, time: "20:30", what: "Self-study" },
];

export const modules = [
  { title: "Asana", text: "How each posture works on the body and the mind.", terms: ["Gravity", "Nervous system", "Alignment"] },
  { title: "The sequence", text: "Our ashtanga-inspired vinyasa flow, honed over thousands of classes.", terms: ["Vinyasa", "Sun salutes", "Transitions"] },
  { title: "Philosophy", text: "Where yoga comes from, and how its ideas shape practice today.", terms: ["Sutras", "Eight limbs", "Three guṇas"] },
  { title: "Breath and subtle body", text: "The science of breath, the locks, and the energy body.", terms: ["Pranayama", "Bandha", "Chakras"] },
  { title: "Anatomy", text: "How the body moves, for safe and effective teaching.", terms: ["Joints", "Fascia", "Safe practice"] },
  { title: "Yin and Ayurveda", text: "Slow, held practice and the principles behind it.", terms: ["Five elements", "Meridians", "Props"] },
  { title: "Mantra and meditation", text: "Chant, gaze and stillness, practised every day.", terms: ["Mantra", "Drishti", "Mudra"] },
  { title: "Hands-on assists", text: "When and how to assist, for every body type.", terms: ["Timing", "Body types", "Personalities"] },
  { title: "Ethics and teaching", text: "Ethics, self-care and finding your own voice.", terms: ["Ethics", "Voice", "Class design"] },
];

export const included = [
  "Training, 200 hours over 14 days",
  `${course.nights} nights’ accommodation`,
  "Three vegetarian meals a day",
  "180-page manual and Yin manual",
  "Yoga Alliance RYT 200 certificate",
  "One Balinese massage",
  "Mountain spring water",
  "Airport transfers both ways",
];
export const notIncluded = ["Flights", "Rice field and jungle trips", "Extra massages"];

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  {
    label: "Training",
    children: [
      { label: "What we cover", href: "/what-we-cover" },
      { label: "The programme", href: "/yoga-teacher-training-programme" },
      { label: "Our destination", href: "/our-destination" },
    ],
  },
  {
    label: "About",
    children: [
      { label: "Meet the team", href: "/meet-the-team" },
      { label: "Questions", href: "/faq" },
    ],
  },
  { label: "Prices", href: "/how-to-book" },
  { label: "Contact", href: "/contact" },
];

export const videos = {
  home1: { id: "YN0R6pOgUzg", title: "Samasthala Yoga in Bali" },
  home2: { id: "km0dCrGQj1k", start: 8, title: "A walk through the retreat" },
  destination: { id: "OZw5_-bVn4c", title: "Bali Mountain Retreat, Selemadeg" },
  // This video is letterboxed inside its own frame; the zoom crops the bars off the poster.
  team: { id: "UoTjJgo44lE", start: 11, title: "Samasthala Yoga practice", zoom: 1.24 },
};
