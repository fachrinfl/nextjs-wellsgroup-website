/**
 * Helpers for building per-page metadata (Open Graph, Twitter, canonical, hreflang).
 * The site is multilingual EN/RU; every page must emit hreflang for both.
 */

import type { Metadata } from "next";
import { LOCALES, DEFAULT_LOCALE, type Locale, absoluteUrl, siteUrl } from "./i18n";

export type PageSeoInput = {
  title?: string;
  description?: string;
  path?: string; // canonical path WITHOUT locale prefix, e.g. "/about/who-we-are". Default "/".
  locale: Locale;
  ogImage?: string; // absolute or site-relative
  noindex?: boolean;
};

export function pageMetadata(input: PageSeoInput): Metadata {
  const path = input.path ?? "/";
  const canonical = absoluteUrl(input.locale, path);

  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l] = absoluteUrl(l, path);
  }
  // x-default → the EN URL.
  languages["x-default"] = absoluteUrl(DEFAULT_LOCALE, path);

  const og = input.ogImage
    ? input.ogImage.startsWith("http")
      ? input.ogImage
      : `${siteUrl()}${input.ogImage}`
    : `${siteUrl()}/og-default.png`;

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical,
      languages,
    },
    robots: input.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      url: canonical,
      title: input.title,
      description: input.description,
      siteName: "WellsGroup",
      locale: input.locale === "en" ? "en_US" : "ru_RU",
      alternateLocale: LOCALES.filter((l) => l !== input.locale).map((l) =>
        l === "en" ? "en_US" : "ru_RU",
      ),
      images: [{ url: og }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [og],
    },
  };
}
