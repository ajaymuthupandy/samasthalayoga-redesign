import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  "",
  "/what-we-cover",
  "/yoga-teacher-training-programme",
  "/our-destination",
  "/meet-the-team",
  "/faq",
  "/how-to-book",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
