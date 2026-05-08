/**
 * Locale routing proxy (formerly middleware in Next 15).
 *
 * - `/` and any path NOT starting with a known locale → internally rewrite to `/en/...`,
 *   keeping the URL bar clean (apex serves EN).
 * - `/en/...` requests are 308-redirected to the bare path (canonical EN URL has no /en/ prefix).
 * - `/ru/...` passes through unchanged.
 *
 * Sets `x-locale` request header so the root layout can render `<html lang>` correctly
 * for the resolved locale.
 */

import { NextResponse, type NextRequest } from 'next/server';
import { LOCALES, DEFAULT_LOCALE, type Locale } from './lib/i18n';

const LOCALE_SET = new Set<string>(LOCALES);

export const config = {
  // Skip Next internals, public assets, API.
  matcher: ['/((?!_next|api|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\..*).*)'],
};

function withLocaleHeader(res: NextResponse, locale: Locale): NextResponse {
  res.headers.set('x-locale', locale);
  return res;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const segments = pathname.split('/').filter(Boolean);
  const first = segments[0];

  if (first && LOCALE_SET.has(first)) {
    if (first === DEFAULT_LOCALE) {
      // Strip explicit /en/ prefix.
      const stripped = '/' + segments.slice(1).join('/');
      const url = req.nextUrl.clone();
      url.pathname = stripped || '/';
      return NextResponse.redirect(url, 308);
    }
    return withLocaleHeader(NextResponse.next(), first as Locale);
  }

  // Bare path → rewrite onto /en internally.
  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  return withLocaleHeader(NextResponse.rewrite(url), DEFAULT_LOCALE);
}
