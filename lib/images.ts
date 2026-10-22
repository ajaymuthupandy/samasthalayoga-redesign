// Images: the school's own artwork and photography (originals from samasthalayoga.com, see
// scripts/download-assets.mjs), plus credited photographs of the region (found/, see lib/credits.ts).
// These are the compressed web copies in assets/images, built by scripts/optimize-images.mjs from the
// full-size originals in _source-images/ (kept out of git and the Vercel upload).
// Static imports give next/image the intrinsic size and a blur placeholder.
import logo from "@/assets/images/logo.png";

import heroHome from "@/assets/images/hero-home-clean.jpg";
import heroSplatter from "@/assets/images/hero-splatter.jpg";
import heroTeam from "@/assets/images/hero-team.jpg";
import heroFaq from "@/assets/images/hero-faq.jpg";

import womanMeditating from "@/assets/images/woman-meditating.jpg";
import namaskar from "@/assets/images/namaskar-clean.jpg";
import rys200 from "@/assets/images/rys-200.png";
import omMagazine from "@/assets/images/om-magazine.jpg";
import yogaAlliance from "@/assets/images/yoga-alliance.png";
import templePillarsYogi from "@/assets/images/temple-pillars-yogi.jpg";
import baliBoysFishing from "@/assets/images/bali-boys-fishing.jpg";
import resort from "@/assets/images/resort.webp";
import roomTwin from "@/assets/images/room-twin.webp";
import dayOffTrips from "@/assets/images/day-off-trips.jpg";
import contact from "@/assets/images/contact.webp";

import teamTroy from "@/assets/images/team-troy-clean.jpg";
import teamKiara from "@/assets/images/team-kiara-clean.jpg";
import teamAthena from "@/assets/images/team-athena-clean.jpg";
import teamRichardHubert from "@/assets/images/team-richard-hubert-clean.jpg";
import teamLauren from "@/assets/images/team-lauren-clean.jpg";

import batukaruTerraces from "@/assets/images/found/batukaru1.jpg";
import jatiluwih from "@/assets/images/found/jatiluwih-rice-terraces-sf0002.jpg";
import tabananPaddies from "@/assets/images/found/tabanan-regency-indonesia-rice-paddies-05.jpg";
import puraBatukaru from "@/assets/images/found/pura-luhur-batukaru-hindu-temple-bali-panoramio.jpg";
import tabananHut from "@/assets/images/found/tabanan-regency-indonesia-rice-paddies-07.jpg";

export const img = {
  logo,
  heroHome,
  heroSplatter,
  heroTeam,
  heroFaq,
  womanMeditating,
  namaskar,
  rys200,
  omMagazine,
  yogaAlliance,
  templePillarsYogi,
  baliBoysFishing,
  resort,
  roomTwin,
  dayOffTrips,
  contact,
  teamTroy,
  teamKiara,
  teamAthena,
  teamRichardHubert,
  teamLauren,
  batukaruTerraces,
  jatiluwih,
  tabananPaddies,
  puraBatukaru,
  tabananHut,
};
