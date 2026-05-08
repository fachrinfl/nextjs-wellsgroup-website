/**
 * Page-level CMS helpers — thin wrappers around `lib/strapi.ts` that return the
 * shape the frontend pages consume directly.
 */

import "server-only";
import { strapiList } from "./strapi";
import type { Page } from "./cms-types";
import type { Locale } from "./i18n";

/**
 * Look up a single Page by slug + locale. Returns null if not found / CMS down.
 *
 * We swallow errors here intentionally — if the CMS is unreachable, the caller
 * falls back to hardcoded layout. We log the error server-side so it shows up
 * in `pnpm run remote:logs:web` but the visitor never sees a 500.
 */
export async function getPageBySlug(
  slug: string,
  locale: Locale,
): Promise<Page | null> {
  try {
    // Strapi 5 doesn't support `populate=deep,4` out of the box — we have to
    // describe the nested populate explicitly. SEO has a media child; each
    // section component has its own media.
    const populate = [
      "populate[seo][populate]=*",
      "populate[sections][on][sections.hero][populate]=*",
      "populate[sections][on][sections.rich-block][populate]=*",
      "populate[sections][on][sections.cta-banner][populate]=*",
    ].join("&");

    const res = await strapiList<Page>("pages", {
      filters: { slug },
      locale,
      pageSize: 1,
      revalidate: 60,
      rawQuery: populate,
    });
    return res.data[0] ?? null;
  } catch (err) {
    console.error(`[cms] getPageBySlug(${slug}, ${locale}) failed:`, (err as Error).message);
    return null;
  }
}
