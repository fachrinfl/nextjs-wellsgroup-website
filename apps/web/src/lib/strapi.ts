/**
 * Server-only Strapi REST client.
 *
 * Two env vars:
 *   STRAPI_API_URL              — internal URL the Next server uses (e.g. http://cms:1337
 *                                  inside Compose, http://127.0.0.1:1337 in local dev).
 *   STRAPI_API_TOKEN            — read-only API token issued in Strapi admin → Settings →
 *                                  API Tokens. Server-only — never NEXT_PUBLIC_*.
 *
 *   NEXT_PUBLIC_CMS_API_URL     — the *public* URL the browser sees in <img src="...">
 *                                  (https://api.wellsgroup.io). Used for absolute media
 *                                  URLs only. No auth tokens here.
 *
 * The token is enforced server-only by exporting only async functions from this file —
 * importing them into a client component will surface a Next.js error at build time.
 */

import "server-only";

import { type Locale } from "./i18n";

const API_URL = process.env.STRAPI_API_URL || "http://127.0.0.1:1337";
const API_TOKEN = process.env.STRAPI_API_TOKEN || "";

export type StrapiListResponse<T> = {
  data: T[];
  meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } };
};

export type StrapiSingleResponse<T> = { data: T | null; meta: Record<string, unknown> };

class StrapiError extends Error {
  constructor(message: string, public status: number, public details?: unknown) {
    super(message);
    this.name = "StrapiError";
  }
}

type FetchOptions = {
  /** Strapi `populate` parameter (string, comma-separated names, or '*'). */
  populate?: string | string[] | "*";
  /** Strapi `filters` (already URL-encoded `filters[field][$eq]=...` shape). */
  filters?: Record<string, string | number | boolean>;
  /** Locale code (defaults to undefined → Strapi returns default locale). */
  locale?: Locale;
  /** Pagination. */
  pageSize?: number;
  page?: number;
  /** Next.js fetch cache options. Defaults to revalidate every 60s. */
  revalidate?: number | false;
  /** Request a single doc by documentId (or :id). */
  documentId?: string;
  /**
   * Raw query string fragment appended verbatim. Use for nested populates that
   * URLSearchParams can't express cleanly (e.g.
   * `populate[sections][on][sections.hero][populate]=*`).
   */
  rawQuery?: string;
};

function buildQuery(opts: FetchOptions): string {
  const params = new URLSearchParams();
  if (opts.locale) params.set("locale", opts.locale);
  if (opts.populate) {
    const value = Array.isArray(opts.populate) ? opts.populate.join(",") : opts.populate;
    params.set("populate", value);
  }
  if (opts.filters) {
    for (const [k, v] of Object.entries(opts.filters)) {
      params.set(`filters[${k}][$eq]`, String(v));
    }
  }
  if (opts.pageSize) params.set("pagination[pageSize]", String(opts.pageSize));
  if (opts.page) params.set("pagination[page]", String(opts.page));
  let qs = params.toString();
  if (opts.rawQuery) {
    qs = qs ? `${qs}&${opts.rawQuery.replace(/^[?&]/, "")}` : opts.rawQuery.replace(/^[?&]/, "");
  }
  return qs ? `?${qs}` : "";
}

async function strapiFetch<T>(path: string, opts: FetchOptions = {}): Promise<T> {
  const url = `${API_URL}/api/${path}${opts.documentId ? `/${opts.documentId}` : ""}${buildQuery(opts)}`;

  const res = await fetch(url, {
    headers: API_TOKEN
      ? { Authorization: `Bearer ${API_TOKEN}`, "Content-Type": "application/json" }
      : { "Content-Type": "application/json" },
    next: opts.revalidate === false
      ? { revalidate: false }
      : { revalidate: opts.revalidate ?? 60 },
  });

  if (!res.ok) {
    let body: unknown = null;
    try {
      body = await res.json();
    } catch {
      /* ignore */
    }
    throw new StrapiError(
      `Strapi request failed: GET ${path} → ${res.status}`,
      res.status,
      body,
    );
  }

  return (await res.json()) as T;
}

export async function strapiList<T>(
  collection: string,
  opts: FetchOptions = {},
): Promise<StrapiListResponse<T>> {
  return strapiFetch<StrapiListResponse<T>>(collection, opts);
}

export async function strapiSingle<T>(
  singleType: string,
  opts: FetchOptions = {},
): Promise<StrapiSingleResponse<T>> {
  return strapiFetch<StrapiSingleResponse<T>>(singleType, opts);
}

/** Resolve a Strapi-relative media URL ("/uploads/foo.jpg") to a public, absolute URL. */
export function strapiMediaUrl(input: string | null | undefined): string | null {
  if (!input) return null;
  if (/^https?:\/\//.test(input)) return input;
  const base = process.env.NEXT_PUBLIC_CMS_API_URL || API_URL;
  return `${base}${input.startsWith("/") ? "" : "/"}${input}`;
}
