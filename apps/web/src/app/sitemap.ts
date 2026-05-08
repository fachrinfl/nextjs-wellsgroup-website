import type { MetadataRoute } from "next";
import { LOCALES, DEFAULT_LOCALE, absoluteUrl } from "@/lib/i18n";

// Static route list (matches the [locale]/* pages). When the CMS lands, replace
// this with a Strapi query that yields all published documents per locale.
const STATIC_PATHS = [
  "/",
  "/about/who-we-are",
  "/about/what-we-build",
  "/about/how-we-operate",
  "/about/our-values",
  "/about/long-term-vision",
  "/about/industries-we-support",
  "/services/digital-marketing",
  "/services/web-design-and-development",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_PATHS.map((path) => ({
    url: absoluteUrl(DEFAULT_LOCALE, path),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1.0 : 0.7,
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(l, path)])),
    },
  }));
}
