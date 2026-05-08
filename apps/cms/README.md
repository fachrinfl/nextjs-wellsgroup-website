# Wells Group — CMS (Strapi 5)

Headless CMS for `wellsgroup.io`. Strapi 5 + Postgres 16 + MinIO (S3-compatible
media). Designed so the production storage layer can be swapped to Cloudflare R2
or AWS S3 without touching application code.

---

## Run locally

Postgres + MinIO live in Docker; Strapi runs natively on the host.

```bash
# 1. Start Postgres + MinIO + bucket initialiser
pnpm data:up

# 2. Start Strapi (in a separate terminal)
pnpm dev:cms

# Or run web + cms together
pnpm dev
```

Endpoints:
- Strapi admin → http://localhost:1337/admin
- Public REST → http://localhost:1337/api
- MinIO console → http://localhost:9001 (login with the values from `infra/docker/.env`)

The first run boots an empty Strapi, builds the schema in Postgres, and runs the
seed (see [Seed behaviour](#seed-behaviour)). Subsequent runs are no-ops on
existing data.

---

## Content model

| Type | Kind | i18n | Public read | Notes |
|---|---|---|---|---|
| `page` | collection | ✅ | ✅ | Marketing pages — home + arbitrary slugs. Dynamic-zone sections. |
| `service` | collection | ✅ | ✅ | Service offerings rendered at `/services/<slug>`. Same dynamic-zone surface as Page. |
| `faq` | collection | ✅ | ✅ | Reusable Q&A entries. Categorised, orderable. |
| `partner` | collection | – | ✅ | Logo strip entries. Logos served from MinIO. |
| `site-setting` | single | ✅ | ✅ (find only) | Brand, contact, social, footer, default SEO. |
| `main-navigation` | single | ✅ | ✅ (find only) | Top-bar nav tree. |

### Components

**Section components** — each entry below is selectable inside a `Page.sections` or `Service.sections` dynamic zone. Order is editor-driven.

| Component | Purpose |
|---|---|
| `sections.hero` | Top-of-page hero (eyebrow / title / subtitle / CTA / background) |
| `sections.rich-block` | Title + Strapi-blocks body + image |
| `sections.cta-banner` | Closing CTA band |
| `sections.feature-grid` | Repeatable feature cards (uses `shared.feature-item`) |
| `sections.faq` | Inline FAQ section (uses `shared.faq-item`) |
| `sections.partners` | Pulls partner-strip from `partner` collection (logos only) |
| `sections.partner-stats` | Partner strip + featured stat (value + label + description) — recurring band on every page |
| `sections.testimonial` | Single quote with attribution + photo |
| `sections.numbered-list` | Numbered rows with icons (Key Sectors, Standards, Lifecycle, What We Build) |
| `sections.stats-grid` | 2/3/4-column metric grid (Operational Excellence, vision targets) |
| `sections.media-text` | Two-up media + rich-text (CEO Message, Who We Are content, Long-term Vision) |
| `sections.service-cards` | Grid of service offering cards (DM services, Web Design approach) |

**Shared components** — used by section components and singletons.

| Component | Used by | Purpose |
|---|---|---|
| `shared.seo` | Page / Service / Site-setting | Per-locale meta title / description / keywords / og image |
| `shared.cta` | feature-grid, media-text, numbered-list, site-setting.primaryCta | Label + href + variant |
| `shared.feature-item` | feature-grid | Title + description + icon |
| `shared.faq-item` | sections.faq | Question + rich-text answer |
| `shared.numbered-item` | numbered-list | Number + title + body + icon |
| `shared.stat-item` | stats-grid | Value + label + optional trend |
| `shared.service-card` | service-cards | Title + body + icon + href |
| `shared.social-link` | site-setting | Platform enum + URL |
| `shared.newsletter` | site-setting.newsletter | Recurring newsletter band copy + form action URL |
| `shared.nav-item` / `shared.nav-child` | main-navigation | Two-level nav (Strapi components can't recurse) |

Section components are wired into the `Page` and `Service` dynamic zones — admin
can mix any of them in any order per entry.

---

## Localisation

EN is the source locale; RU is generated via OpenAI on publish and saved as a
**draft** for admin review. RU is never auto-published — that satisfies the
spec acceptance requirement.

Mechanics:

1. Admin creates / publishes an EN entry.
2. `src/index.ts` `afterCreate` / `afterUpdate` lifecycles fire and walk the
   content type's localised string fields.
3. Each string is translated via `src/services/translate.ts` (OpenAI
   `gpt-4o-mini`, EN→RU). Rich-text JSON, media, relations, dates pass through
   untouched.
4. A draft is created at the same `documentId`, `locale: 'ru'`,
   `status: 'draft'`. Admin reviews in the admin UI and clicks **Publish**.

Failure modes are non-blocking — if OpenAI is down or rate-limited, the
translator returns the original EN text and logs an error. The draft is still
created (with EN placeholder text), so admin always has something to edit.

---

## Seed behaviour

`src/seed.ts` runs on every Strapi bootstrap. Each seeder is idempotent — it
checks for existing entries in its table and bails out, so re-running on a
non-empty DB is a no-op.

What gets seeded on a fresh DB:

- 7 `page` entries — `home` plus the six routes under `/about/*` (who-we-are,
  what-we-build, our-values, how-we-operate, industries-we-support,
  long-term-vision). Each EN published + RU draft, with section dynamic zones
  populated to demonstrate the available component types.
- 2 `service` (web-design-and-development, digital-marketing) — EN published,
  RU draft, full sections including `service-cards` + `faq`.
- 3 `faq` — EN published, RU draft (separate global FAQ pool, distinct from
  per-page inline `sections.faq`).
- 4 `partner` — drafts, **no logo** (admin must upload via Media Library —
  that exercises the MinIO upload path).
- 1 `site-setting` — EN + RU, including `primaryCta` and `newsletter` groups.
- 1 `main-navigation` — EN + RU, two-level tree mirroring the routes.

Coverage maps 1:1 to the routes that exist under `apps/web/src/app/[locale]/`.

To reset: drop the Postgres DB and bring data services back up.

```bash
pnpm data:down
docker volume rm wellsgroup_pg_data wellsgroup_minio_data
pnpm data:up
pnpm dev:cms
```

---

## Media / MinIO

Strapi's upload provider points at MinIO via the AWS S3 SDK
(`@strapi/provider-upload-aws-s3`, `forcePathStyle: true`). Config lives in
`config/plugins.ts`; credentials in `apps/cms/.env`.

Bucket policy is **GetObject only** — anonymous users can read individual
objects but cannot list the bucket. Set by the `minio-init` Compose service on
every start.

**Migrating to Cloudflare R2 / AWS S3 later** is config-only:

1. Create the R2/S3 bucket.
2. Update `AWS_ACCESS_KEY_ID`, `AWS_ACCESS_SECRET`, `AWS_BUCKET`, `AWS_REGION`,
   `AWS_ENDPOINT`, `AWS_PUBLIC_BASE_URL` in the production env.
3. Migrate existing objects: `mc mirror local/wellsgroup-media r2/wellsgroup-media`.
4. Restart Strapi. URLs in existing entries already match the new
   `AWS_PUBLIC_BASE_URL` because we serve through `cdn.wellsgroup.io`.

### End-to-end upload probe

`scripts/probe-upload.cjs` writes a tiny test object via the exact same provider
config Strapi uses, then verifies it can be read back over the public bucket
URL. Use it whenever you suspect MinIO is wedged:

```bash
node apps/cms/scripts/probe-upload.cjs
# → upload ok → http://127.0.0.1:9000/wellsgroup-media/probe/probe_<ts>.txt
# → public GET status 200 / body: probe <iso-timestamp>
```

---

## Security posture (local + prod)

| Concern | How we handle it | Evidence |
|---|---|---|
| Public role over-permissioned | Bootstrapped allowlist in `src/index.ts` — only `find`/`findOne` on the six public-readable types | `bootstrap` log: `public role pinned to 10 read-only actions` |
| Write endpoints exposed | Public-role grants no `create`/`update`/`delete` on any type | `POST /api/services` → 403 |
| Admin paths exposed | Strapi serves `/admin` separately; CSP + frame-ancestors lock it down | n/a |
| Info disclosure via headers | `strapi::poweredBy` removed; `helmet` defaults via `strapi::security` | No `X-Powered-By` / `Server` headers |
| CORS open by default | `config/middlewares.ts` reads `CMS_CORS_ORIGINS` (CSV) — no fallback to `*` in prod; localhost allowed in dev only | `Origin: evil.com` → no `Access-Control-Allow-Origin` |
| Rate limiting | `src/middlewares/rate-limit.ts` — per-IP token bucket, 60 req/min on `/api/*`. Trusts `X-Forwarded-For` first hop | `X-RateLimit-*` headers; trips 429 at request 61 |
| Body-size abuse | `strapi::body` capped at 256 kB for json/form/text | `config/middlewares.ts` |
| MinIO bucket enumeration | Custom anonymous policy: `s3:GetObject` only, no `s3:ListBucket` | `?list-type=2` → 403 AccessDenied |
| HSTS / CSP / X-Frame / Permissions-Policy | All set via `strapi::security` (HSTS only in production) | `curl -I` headers |
| Secret hygiene | `.env` files gitignored; `.env.example` committed with placeholders | `.gitignore` |
| OpenAI key in browser | Server-side only; never `NEXT_PUBLIC_*` | `src/services/translate.ts` reads from `process.env.OPENAI_API_KEY` |

### Hardening still to do (production)

- **Rotate the OpenAI key.** The current key in `apps/cms/.env` is the same one
  in the (gitignored) ClickUp spec — assume compromised, rotate before going
  live.
- **Strapi admin user discipline.** Keep admin accounts to two people max in
  production. Disable any test accounts.
- **API tokens for the frontend.** Use a *Read-only, Custom* token scoped only
  to the public-readable types (no `Full access` tokens). Issued from
  Settings → API Tokens in admin UI.
- **CMS_CORS_ORIGINS in prod env.** Set to
  `https://wellsgroup.io,https://staging.wellsgroup.io` (no trailing comma).
- **Multi-instance rate limiting.** The current rate limiter is in-memory and
  per-process; if you scale Strapi to >1 replica, swap to a Redis-backed store.

---

## Issuing a frontend service token (later, when integrating)

1. Log in to admin → Settings → API Tokens → Create new API Token.
2. Token type: **Custom**.
3. Permissions: `find` + `findOne` on `Page`, `Service`, `Faq`, `Partner`,
   `Site-setting`, `Main-navigation`. Nothing else.
4. Save the token value into `apps/web/.env.local` as `STRAPI_API_TOKEN=…`
   (server-side only — never `NEXT_PUBLIC_*`).
5. The Next.js server uses it to fetch published content from
   `https://cms.wellsgroup.io/api/...`.

---

## File map

```
apps/cms/
├── config/
│   ├── admin.ts           # JWT secrets, encryption key
│   ├── api.ts             # default REST limit / max limit
│   ├── database.ts        # Postgres / sqlite / mysql connection (env-driven)
│   ├── middlewares.ts     # CSP, CORS, rate-limit ordering, body limits
│   ├── plugins.ts         # S3/MinIO upload provider
│   └── server.ts          # host/port/app keys
├── src/
│   ├── api/               # one folder per content type — schema + factories
│   │   ├── faq/
│   │   ├── main-navigation/
│   │   ├── page/
│   │   ├── partner/
│   │   ├── service/
│   │   └── site-setting/
│   ├── components/
│   │   ├── sections/      # dynamic-zone sections
│   │   └── shared/        # reusable building blocks
│   ├── middlewares/
│   │   └── rate-limit.ts  # custom IP-based limiter on /api/*
│   ├── services/
│   │   └── translate.ts   # OpenAI EN→RU translator
│   ├── index.ts           # bootstrap — auto-translate lifecycle + role hardening + seed
│   └── seed.ts            # idempotent first-run seed for all collection + single types
└── scripts/
    └── probe-upload.cjs   # ad-hoc end-to-end MinIO upload check
```
