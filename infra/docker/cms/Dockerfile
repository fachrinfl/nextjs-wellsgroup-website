# Strapi 5 production image. Build context = monorepo root.
# This Dockerfile assumes apps/cms has been bootstrapped via create-strapi-app
# (see apps/cms/README.md). Until then the build will fail — that's expected.

FROM node:20-alpine AS deps
WORKDIR /srv/app
RUN apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev vips-dev git \
  && corepack enable && corepack prepare pnpm@10.30.3 --activate

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/cms/package.json apps/cms/
RUN pnpm install --frozen-lockfile --filter @wellsgroup/cms...

FROM node:20-alpine AS builder
WORKDIR /srv/app
RUN apk add --no-cache vips-dev \
  && corepack enable && corepack prepare pnpm@10.30.3 --activate
COPY --from=deps /srv/app/node_modules ./node_modules
COPY --from=deps /srv/app/apps/cms/node_modules ./apps/cms/node_modules
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/cms ./apps/cms
WORKDIR /srv/app/apps/cms
ENV NODE_ENV=production
RUN pnpm build

FROM node:20-alpine AS runner
WORKDIR /srv/app
RUN apk add --no-cache vips dumb-init \
  && addgroup --system --gid 1001 strapi \
  && adduser --system --uid 1001 strapi

COPY --from=builder --chown=strapi:strapi /srv/app/node_modules ./node_modules
COPY --from=builder --chown=strapi:strapi /srv/app/apps/cms ./apps/cms

WORKDIR /srv/app/apps/cms
USER strapi
EXPOSE 1337
ENV NODE_ENV=production

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "node_modules/.bin/strapi", "start"]
