# Docker Compose stack

Single-host stack for the Wells Group Hostinger VPS. Five services:

| Service | Image / source | Public port | Internal | Volume |
| --- | --- | --- | --- | --- |
| `caddy` | `caddy:2.8-alpine` | 80, 443 | — | `caddy_data`, `caddy_config` |
| `web` | `infra/docker/web/Dockerfile` (Next 16 standalone) | — | 3030 | — |
| `cms` | `infra/docker/cms/Dockerfile` (Strapi 5) | — | 1337 | `cms_uploads` |
| `postgres` | `postgres:16-alpine` | — | 5432 | `pg_data` |
| `minio` | `minio/minio:latest` | — | 9000 (S3), 9001 (console) | `minio_data` |
| `minio-init` | `minio/mc:latest` | — | — | (one-shot) |

Two networks:
- `edge` — only Caddy is on it (Caddy listens on host 80/443).
- `internal` — everything else; nothing exposed to the host except Caddy.

## Strapi → MinIO upload provider

After bootstrapping Strapi (see `apps/cms/README.md`), install the S3 provider:

```bash
cd apps/cms && pnpm add @strapi/provider-upload-aws-s3
```

Then `apps/cms/config/plugins.ts`:

```ts
export default ({ env }) => ({
  upload: {
    config: {
      provider: "aws-s3",
      providerOptions: {
        s3Options: {
          credentials: {
            accessKeyId: env("AWS_ACCESS_KEY_ID"),
            secretAccessKey: env("AWS_ACCESS_SECRET"),
          },
          region: env("AWS_REGION", "us-east-1"),
          endpoint: env("AWS_ENDPOINT"),         // http://minio:9000
          forcePathStyle: true,                  // REQUIRED for MinIO
          params: { Bucket: env("AWS_BUCKET") },
        },
        baseUrl: env("AWS_PUBLIC_BASE_URL"),     // https://cdn.wellsgroup.io/<bucket>
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
});
```

And `apps/cms/config/middlewares.ts` needs the CDN host whitelisted on the
content-security-policy and `strapi::security` middleware so admin previews
load from MinIO. (See Strapi S3 provider README for the canonical snippet.)

## Local dev with this stack

You can run the data services locally for parity:

```bash
cd infra/docker
cp .env.example .env             # fill in dev secrets — anything works locally
docker compose up -d postgres minio minio-init
```

Then run `web` and `cms` natively (`pnpm dev`) pointing at `127.0.0.1:5432`
and `127.0.0.1:9000`. To run the **whole** stack in containers locally,
expose Caddy on a non-443 port or trust its self-signed dev cert.

## Production deploy

Driven from the repo root by `scripts/deploy.sh` — see
`documentation/deployment.md` for the full flow.
