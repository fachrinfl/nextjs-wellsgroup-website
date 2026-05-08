# wellsgroup.io — international site

Monorepo for the WellsGroup international marketing site (`wellsgroup.io`). Strict separation: this repo serves the international market only. Uzbekistan-specific content lives at `wellsgroup.uz` and must NOT appear here.

| Concern | Tool |
| --- | --- |
| Frontend | Next.js 16 (App Router, standalone output) — `apps/web` |
| CMS | Strapi 5 (TypeScript, Postgres, i18n) — `apps/cms` |
| Translation | OpenAI EN→RU, admin-reviewed, draft-by-default |
| Database | Postgres 16 |
| Object storage | MinIO (S3-compatible) |
| TLS / proxy | Caddy 2 (auto-renewing Let's Encrypt) |
| Runtime | Docker Compose on a single Hostinger VPS |

The full operational runbook lives at [`documentation/deployment.md`](documentation/deployment.md). The translation workflow lives at [`documentation/translation-workflow.md`](documentation/translation-workflow.md).

---

## Repo layout

```
.
├── apps/
│   ├── web/                 # Next.js 16 marketing site
│   │   ├── src/app/         # App Router — root + [locale]/* segments
│   │   ├── src/components/  # ui/ (atoms), sections/ (Figma sections), cms/ (CMS renderers)
│   │   ├── src/lib/         # i18n.ts, strapi.ts, cms.ts, seo.ts, sanitize.ts
│   │   └── src/proxy.ts     # Locale routing (was middleware.ts; renamed in Next 16)
│   └── cms/                 # Strapi 5
│       ├── config/          # database, server, plugins (S3), middlewares (CSP + rate limit)
│       └── src/             # api/page (collection type), components/, services/translate.ts, index.ts
├── infra/docker/            # docker-compose.yml + Caddyfile + Dockerfiles + Postgres init SQL
├── scripts/                 # deploy.sh, rollback.sh
├── documentation/           # deployment.md, translation-workflow.md
├── package.json             # workspace root + deploy scripts
└── pnpm-workspace.yaml
```

---

## Local development

### Prerequisites

- Node.js 20.x LTS (Strapi 5 supports up to Node 24)
- pnpm 10.x (`corepack enable && corepack prepare pnpm@10.30.3 --activate`)
- Docker Desktop (for the Postgres + MinIO data services)

### 1. Install dependencies

```bash
pnpm install
```

### 2. Run everything

The repo ships with real `.env` files for local dev (gitignored). One command boots data services (Postgres + MinIO) and runs Strapi + Next.js side-by-side with prefixed output:

```bash
pnpm dev
```

What that does:
1. `docker compose up -d postgres minio minio-init` — Postgres on `127.0.0.1:5433` (5432 is in use by a local Postgres install on this machine — see `infra/docker/docker-compose.override.yml`), MinIO S3 on `127.0.0.1:9000`, console on `127.0.0.1:9001`.
2. `concurrently` launches Strapi at <http://localhost:1337/admin> (prefix `cms`, green) and Next.js at <http://localhost:3030> (prefix `web`, cyan).

Press `Ctrl+C` once to stop both watchers; the data containers keep running so subsequent restarts are instant. Stop them explicitly with `pnpm data:down`.

Other useful scripts:

```bash
pnpm dev:web         # only Next.js
pnpm dev:cms         # only Strapi
pnpm data:up         # only the docker data services
pnpm data:down       # stop them (volumes preserved)
pnpm data:logs       # follow Postgres + MinIO logs
pnpm data:ps         # status table
pnpm build           # build web + cms
pnpm lint            # lint everything
```

### 3. First-time Strapi setup

After `pnpm dev` boots Strapi the first time:

1. Open <http://localhost:1337/admin> and **register the super-admin**. The form disappears once any admin exists — save the credentials in a password manager.
2. **Settings → Internationalization → Add new locale → Russian (ru)**. EN is already the default.
3. **Settings → API Tokens → Create new API Token**:
   - Name: `web-readonly`
   - Type: **Read-only**
   - Duration: **Unlimited**
   - Copy the token, paste it into `apps/web/.env.local` as `STRAPI_API_TOKEN=...`, and restart `pnpm dev` (Next.js needs to pick it up).
4. **Content Manager → Page → Create new entry**:
   - `title`: WellsGroup home
   - `slug`: `home`
   - Add at least one section (Hero / Rich block / CTA banner)
   - Save → Publish
5. Reload <http://localhost:3030> — the homepage now renders the CMS sections instead of the fallback.

The `Page` content type, `shared.seo` component, and three section components (`hero`, `rich-block`, `cta-banner`) are pre-defined in `apps/cms/src/api` and `apps/cms/src/components`. The Public role is locked at boot to read-only access on `api::page.page` only — toggling permissions in the admin UI is overridden on every restart.

### 4. Translation (EN → RU)

Without `OPENAI_API_KEY` set, publishing an EN entry creates an RU draft with the EN text mirrored — useful for verifying the i18n plumbing without burning OpenAI quota.

To enable real translation: paste your key into `apps/cms/.env` as `OPENAI_API_KEY=sk-proj-...` and restart `pnpm dev:cms`. See `documentation/translation-workflow.md` for full details.

---

## How the multilingual site works

| URL | Locale | Source of content |
| --- | --- | --- |
| `https://wellsgroup.io/` | English (default) | Strapi `Page(slug="home", locale="en")` |
| `https://wellsgroup.io/about/who-we-are` | English | `Page(slug="who-we-are")` |
| `https://wellsgroup.io/ru/` | Russian | `Page(slug="home", locale="ru")` (admin-reviewed translation) |
| `https://wellsgroup.io/ru/about/who-we-are` | Russian | localized version |

The proxy (`apps/web/src/proxy.ts`) rewrites bare paths onto `/en/...` internally; the canonical URL is always `wellsgroup.io/...` for EN. `<html lang>` is set per request via the `x-locale` header.

Each page renders hreflang for both locales (see `apps/web/src/lib/seo.ts`). The sitemap (`/sitemap.xml`) emits `alternates.languages` for every page.

---

## Translation workflow (EN → RU via OpenAI)

Detailed in [`documentation/translation-workflow.md`](documentation/translation-workflow.md). Summary:

1. Admin creates / updates an English entry in Strapi.
2. On **publish**, the lifecycle subscriber in `apps/cms/src/index.ts` calls OpenAI to translate the localized string fields.
3. The translation is saved as a **draft** RU entry — never auto-published.
4. Admin reviews, edits as needed, and clicks **Publish** to take it live.
5. Frontend fetches the published RU version when a visitor hits `/ru/*`.

Without `OPENAI_API_KEY` set, the lifecycle creates an RU draft mirroring the EN text — useful for local dev. Set the key in production via `infra/docker/.env`.

---

## Security model

- All `.env*` files are gitignored. Templates committed: `.env.deploy.local.example`, `infra/docker/.env.example`, `apps/web/.env.example`, `apps/cms/.env.example`.
- Strapi → Next reads use a **read-only API token** issued in the Strapi admin. Token is **server-only** (never `NEXT_PUBLIC_*`).
- Strapi Public role is locked to `find` / `findOne` on `api::page.page` only (enforced in code via the bootstrap function in `apps/cms/src/index.ts` — admin-side toggling is overridden every restart).
- OpenAI key is **server-only**; only `apps/cms` reads it.
- Caddy adds CSP, HSTS (preload-ready, 2-year), X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy on every response.
- Strapi runs a custom IP-based rate-limit middleware (60 req/min/IP by default; tunable via `STRAPI_RATE_LIMIT_*`).
- Rich-text from the CMS uses Strapi's `blocks` JSON format, walked by `components/cms/RichText.tsx` — never `dangerouslySetInnerHTML`.

The clickup task spec (`documentation/clickup-tasks/`) is gitignored because it contains plaintext credentials. Rotate those (root SSH password, OpenAI key) after first deploy.

---

## Deployment

Single command from your laptop, after the VPS is bootstrapped (see deployment runbook):

```bash
pnpm run deploy
```

What happens:
1. Source rsynced to `/var/www/wellsgroup-website/releases/<timestamp>/` on the VPS
2. `current` symlink swapped
3. `docker compose build --pull && up -d --remove-orphans`
4. Smoke check via the apex domain

Rollback:

```bash
pnpm run rollback   # swaps to previous release dir + rebuilds
```

Logs:

```bash
pnpm run remote:logs:web      # Next
pnpm run remote:logs:cms      # Strapi
pnpm run remote:logs:caddy    # TLS / reverse proxy
pnpm run remote:logs:postgres
pnpm run compose:ps           # health table
```

---

## Branching & PRs (when GitHub is set up)

Per the spec, the workflow is:

```
main (production)
└── staging
    └── feature/*
```

- Feature branches off `staging`. Examples: `feature/openai-translation`, `feature/multilanguage`, `fix/responsive-issues`.
- PRs require review + status checks before merging to `staging`.
- `staging` deploys automatically; `main` is gated behind manual approval.
- No direct push to `main` or `staging`. Force-push and branch deletion are blocked.
- Signed commits are encouraged. Set up via `git config commit.gpgsign true` and a [GPG key on GitHub](https://docs.github.com/en/authentication/managing-commit-signature-verification).

CI/CD, branch protection rules, secret scanning, Dependabot, and Gitleaks are deferred until the GitHub repo is created.

---

## Performance checklist

Before any production push, run:

```bash
# Production build to check bundle size
pnpm --filter @wellsgroup/web build

# Lighthouse from the CLI
pnpm dlx lighthouse https://wellsgroup.io \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=html --output-path=./lighthouse.html

# Or from Chrome DevTools → Lighthouse panel against the staging URL.
```

Targets (per spec §15): mobile and desktop ≥ 90 across the four categories. Layout-shift threshold should remain green (CLS < 0.1).

---

## Known limitations / pending items

1. **CI/CD, staging environment, GitHub setup** — deferred per the current sprint.
2. **Strapi rate limiter** is in-memory; if we scale to multiple Strapi containers, swap to Redis.
3. **Caddy `rate_limit` module** is commented out in the Caddyfile because the official `caddy:2.8-alpine` image doesn't ship it. Strapi-side rate limiting is the live control.
4. **CAPTCHA** is not yet wired — there is no public submit form on the site at the moment. Add Cloudflare Turnstile / hCaptcha before launching the contact form.
5. **Lighthouse audit** has not been run against a deployed instance yet.
6. **Figma fidelity** — the current marketing sections were built against the Figma file ([link](https://www.figma.com/design/JHfDwcCiG11gaq2Gy2PXVS/WellsGroup-Website)). They are functional but have not been pixel-audited end-to-end since the i18n + CMS work landed.
