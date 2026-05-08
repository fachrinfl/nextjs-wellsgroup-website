/**
 * Strapi response types — match the schemas in apps/cms/src/api and apps/cms/src/components.
 *
 * Anywhere a typed shape is preferable to `any`, prefer importing from this file. We
 * intentionally don't auto-generate from Strapi — the types here are narrow to what
 * the frontend actually consumes.
 */

import type { Locale } from "./i18n";

export type StrapiMedia = {
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
  formats?: Record<string, { url: string; width: number; height: number }>;
};

export type SeoComponent = {
  metaTitle: string;
  metaDescription: string;
  metaImage?: { data?: { attributes: StrapiMedia } } | StrapiMedia | null;
  keywords?: string;
  noindex?: boolean;
};

export type HeroSection = {
  __component: "sections.hero";
  id: number;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  background?: { data?: { attributes: StrapiMedia } } | StrapiMedia | null;
};

/** Strapi blocks rich-text node — minimal shape for the renderer. */
export type RichBlock =
  | { type: "paragraph"; children: { type: "text"; text: string; bold?: boolean; italic?: boolean }[] }
  | { type: "heading"; level: 1 | 2 | 3 | 4 | 5 | 6; children: { type: "text"; text: string }[] }
  | { type: "list"; format: "ordered" | "unordered"; children: { type: "list-item"; children: { type: "text"; text: string }[] }[] };

export type RichBlockSection = {
  __component: "sections.rich-block";
  id: number;
  eyebrow?: string;
  title: string;
  body?: RichBlock[];
  image?: { data?: { attributes: StrapiMedia } } | StrapiMedia | null;
  imagePosition?: "left" | "right" | "center";
};

export type CtaBannerSection = {
  __component: "sections.cta-banner";
  id: number;
  title: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
};

export type Section = HeroSection | RichBlockSection | CtaBannerSection;

export type Page = {
  id: number;
  documentId: string;
  slug: string;
  title: string;
  locale: Locale;
  seo?: SeoComponent | null;
  sections?: Section[];
};
