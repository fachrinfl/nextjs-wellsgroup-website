import type { Core } from '@strapi/strapi';

/**
 * Middleware order matters: logger → errors → security → cors → rate-limit
 * → query parsing → body parsing → session → static.
 *
 * Hardening notes:
 *   - CSP allows MinIO-served images at `cdn.wellsgroup.io` for both the admin
 *     preview pane and public API media URLs. In local dev we also allow
 *     `127.0.0.1:9000` so admin previews work against the local MinIO.
 *   - CORS is closed by default. Set CMS_CORS_ORIGINS in .env as a CSV of
 *     allowed origins (e.g. `https://wellsgroup.io,https://staging.wellsgroup.io`).
 *     In dev we allow common localhost origins automatically.
 *   - X-Powered-By is suppressed (no `strapi::poweredBy`).
 *   - Body limits capped at 256kb to deter accidental large-payload abuse.
 */

const PROD = process.env.NODE_ENV === 'production';

const DEV_CORS_ORIGINS = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:1337',
  'http://127.0.0.1:1337',
];

const corsOrigins = (() => {
  const fromEnv = (process.env.CMS_CORS_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (PROD) return fromEnv;
  return [...new Set([...fromEnv, ...DEV_CORS_ORIGINS])];
})();

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': [
            "'self'",
            'data:',
            'blob:',
            'market-assets.strapi.io',
            'cdn.wellsgroup.io',
            ...(PROD ? [] : ['http://127.0.0.1:9000', 'http://localhost:9000']),
          ],
          'media-src': [
            "'self'",
            'data:',
            'blob:',
            'cdn.wellsgroup.io',
            ...(PROD ? [] : ['http://127.0.0.1:9000', 'http://localhost:9000']),
          ],
          upgradeInsecureRequests: null,
        },
      },
      // X-Frame-Options + cross-origin policies tightened down.
      xframe: { action: 'SAMEORIGIN' },
      hsts: PROD
        ? { maxAge: 63_072_000, includeSubDomains: true, preload: true }
        : false,
    },
  },
  {
    name: 'strapi::cors',
    config: {
      origin: corsOrigins,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
      keepHeaderOnError: true,
      credentials: false,
    },
  },
  // Custom IP-based rate limiter on /api/* (admin paths excluded inside the
  // middleware itself). Default 60 req/min/IP; tune via STRAPI_RATE_LIMIT_*.
  'global::rate-limit',
  'strapi::query',
  {
    name: 'strapi::body',
    config: {
      jsonLimit: '256kb',
      formLimit: '256kb',
      textLimit: '256kb',
    },
  },
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
