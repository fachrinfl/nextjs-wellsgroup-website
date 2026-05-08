# Multi-stage build for apps/web (Next 16 standalone).
# Build context = monorepo root. Image is ~150 MB final.

# ---------- deps ----------
FROM node:20-alpine AS deps
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.30.3 --activate
# Workspace metadata first for layer caching.
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/web/package.json apps/web/
# CMS package may not exist yet at build time.
COPY apps/cms/package.json* apps/cms/
RUN pnpm install --frozen-lockfile --filter @wellsgroup/web...

# ---------- builder ----------
FROM node:20-alpine AS builder
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.30.3 --activate
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/web ./apps/web
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @wellsgroup/web build

# ---------- runner ----------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

# Standalone output layout (with outputFileTracingRoot pointing at monorepo root):
#   apps/web/.next/standalone/      ← server.js, minimal node_modules
#   apps/web/.next/standalone/apps/web   ← server.js entrypoint sits here
#   apps/web/.next/static/          ← hashed JS/CSS, must be served from .next/static
#   apps/web/public/                ← static assets
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public

USER nextjs
EXPOSE 3030
ENV PORT=3030
ENV HOSTNAME=0.0.0.0

CMD ["node", "apps/web/server.js"]
