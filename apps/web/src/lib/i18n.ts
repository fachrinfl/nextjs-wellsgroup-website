/**
 * Locale config for the international Wells Group site.
 *
 * URL structure:
 *   /              → English (default, source language)
 *   /ru            → Russian (machine-translated via OpenAI in Strapi, admin-reviewed)
 *
 * Internally we always thread an explicit `locale: Locale` so server components
 * fetch the right localization from Strapi.
 */

export const LOCALES = ['en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * In Next 16 App Router we map URL path → locale via a `[locale]` segment.
 * Default-locale paths look like `/en/...` internally; `middleware.ts`
 * rewrites bare `/...` requests onto `/en/...` so the URL stays clean.
 */
export function pathForLocale(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  return `/${locale}${clean === '/' ? '' : clean}`;
}

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://wellsgroup.io';
}

export function absoluteUrl(locale: Locale, path: string): string {
  return `${siteUrl()}${pathForLocale(locale, path)}`;
}
