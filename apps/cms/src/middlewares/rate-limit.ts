/**
 * Strapi global rate-limit middleware.
 *
 * Token-bucket per remote IP. In-memory state — adequate for a single-container
 * deploy. If we scale to multiple Strapi instances, swap to a Redis-backed store.
 *
 * Defaults: 60 req/min/IP across /api/*. Strapi admin paths (/admin, /content-manager,
 * /content-type-builder, /upload, /users-permissions) are excluded.
 *
 * Configure via apps/cms/config/middlewares.ts (see middleware order there) and
 * tune via env: STRAPI_RATE_LIMIT_WINDOW_MS (default 60000), STRAPI_RATE_LIMIT_MAX (60).
 */

type Bucket = { count: number; resetAt: number };

const SKIP_PREFIXES = [
  '/admin',
  '/content-manager',
  '/content-type-builder',
  '/upload',
  '/users-permissions',
  '/i18n',
  '/_health',
];

export default (_config: unknown, { strapi }: { strapi: unknown }) => {
  const windowMs = Number(process.env.STRAPI_RATE_LIMIT_WINDOW_MS) || 60_000;
  const max = Number(process.env.STRAPI_RATE_LIMIT_MAX) || 60;
  const buckets = new Map<string, Bucket>();

  // Periodic cleanup of expired buckets so memory doesn't grow unbounded.
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of buckets) {
      if (v.resetAt <= now) buckets.delete(k);
    }
  }, windowMs).unref?.();

  return async (ctx: {
    path: string;
    ip: string;
    request: { headers: Record<string, string | string[] | undefined> };
    set: (h: string, v: string) => void;
    throw: (status: number, msg: string) => never;
  }, next: () => Promise<void>) => {
    if (SKIP_PREFIXES.some((p) => ctx.path.startsWith(p))) {
      return next();
    }

    // Trust X-Forwarded-For (Caddy sets it). First entry is the original client.
    const xff = ctx.request.headers['x-forwarded-for'];
    const ip = (Array.isArray(xff) ? xff[0] : xff?.split(',')[0]?.trim()) || ctx.ip;
    const now = Date.now();

    let b = buckets.get(ip);
    if (!b || b.resetAt <= now) {
      b = { count: 0, resetAt: now + windowMs };
      buckets.set(ip, b);
    }
    b.count += 1;

    ctx.set('X-RateLimit-Limit', String(max));
    ctx.set('X-RateLimit-Remaining', String(Math.max(0, max - b.count)));
    ctx.set('X-RateLimit-Reset', String(Math.ceil(b.resetAt / 1000)));

    if (b.count > max) {
      const retryAfter = Math.ceil((b.resetAt - now) / 1000);
      ctx.set('Retry-After', String(retryAfter));
      // Do NOT echo the IP in the public error.
      return ctx.throw(429, 'Too many requests');
    }

    return next();
  };
};
