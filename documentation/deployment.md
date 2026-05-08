# Deployment — Hostinger VPS (Docker Compose)

Operational reference for the Wells Group stack: Next.js marketing site + Strapi 5 CMS + Postgres 16 + MinIO (S3-compatible storage) + Caddy (TLS + reverse proxy), all in Docker Compose on one Hostinger VPS.

## Topology

| Host | Backed by | Reachable as |
| --- | --- | --- |
| Hostinger VPS (KVM 8: 8 vCPU, 32 GB RAM, 400 GB SSD, Jakarta) | Ubuntu 25.10 | `148.230.100.174` |
| Marketing site | `web` container (Next 16 standalone) on `:3030` | `https://wellsgroup.io` (and `www.*` → apex) |
| Strapi admin | `cms` container on `:1337` | `https://admin.wellsgroup.io` |
| Strapi API (REST + GraphQL) | same `cms` container | `https://api.wellsgroup.io` |
| MinIO public bucket | `minio` container on `:9000` | `https://cdn.wellsgroup.io` |
| Postgres 16 | `postgres` container on `:5432` | internal-only |

Caddy terminates TLS for all four hostnames via Let's Encrypt and reverse-proxies into the internal Compose network. Nothing except Caddy is exposed to the host.

```
/var/www/wellsgroup-website/
├── current → releases/<timestamp>/         # symlink swapped on each deploy
├── releases/
│   ├── 20260507-101500/                    # rsynced source (apps/, infra/, package.json)
│   │   ├── apps/web/
│   │   ├── apps/cms/
│   │   ├── infra/docker/                   # compose + Dockerfiles + Caddyfile
│   │   └── .env → ../../shared/.env        # symlink to secrets
│   └── 20260507-094200/                    # previous release, kept for rollback
└── shared/
    └── .env                                # the only file with secrets — chmod 600
```

Docker volumes (named, managed by Compose, NOT in the release dirs):
- `pg_data` — Postgres data
- `minio_data` — MinIO objects
- `cms_uploads` — legacy Strapi uploads dir (fallback before S3 plugin is wired)
- `caddy_data`, `caddy_config` — Let's Encrypt certs + ACME state

---

## One-time bootstrap (fresh Hostinger VPS)

The VPS arrives with `root` SSH and Ubuntu 25.10 at `148.230.100.174`. We never deploy as root — we create a `deploy` user with Docker access.

### 1. Lock down + base packages

SSH in as root:

```bash
ssh root@148.230.100.174

apt update && apt upgrade -y
apt install -y curl git rsync ufw ca-certificates gnupg

# Firewall.
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp     # HTTP/3
ufw --force enable
```

### 2. Install Docker Engine + Compose plugin

```bash
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list

apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

systemctl enable --now docker
docker --version
docker compose version
```

### 3. Create the `deploy` user

```bash
adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
mkdir -p /home/deploy/.ssh
chmod 700 /home/deploy/.ssh
# Paste your local public key (cat ~/.ssh/id_ed25519.pub on your laptop):
echo "ssh-ed25519 AAAA... fachrinfl@laptop" > /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys
chown -R deploy:deploy /home/deploy/.ssh
```

Test from your laptop:
```bash
ssh deploy@148.230.100.174    # should land in a shell with no password prompt
```

### 4. Create the release tree + secrets file

Still as root (or `sudo` from `deploy`):

```bash
mkdir -p /var/www/wellsgroup-website/{releases,shared}
chown -R deploy:deploy /var/www/wellsgroup-website
```

As `deploy`, write the production `.env` (this is the **only** file with real secrets — never committed):

```bash
ssh deploy@148.230.100.174

# Copy the example to fill in.
cat > /var/www/wellsgroup-website/shared/.env <<'EOF'
WEB_DOMAIN=wellsgroup.io
ADMIN_DOMAIN=admin.wellsgroup.io
API_DOMAIN=api.wellsgroup.io
CDN_DOMAIN=cdn.wellsgroup.io
ACME_EMAIL=fachrinfl@gmail.com

POSTGRES_DB=wellsgroup_cms
POSTGRES_USER=wellsgroup
POSTGRES_PASSWORD=  # openssl rand -base64 32

MINIO_ROOT_USER=wellsgroup
MINIO_ROOT_PASSWORD=  # openssl rand -base64 32
MINIO_BUCKET=wellsgroup-media

STRAPI_APP_KEYS=  # four comma-separated values: $(openssl rand -base64 32),$(openssl rand -base64 32),...
STRAPI_API_TOKEN_SALT=  # openssl rand -base64 32
STRAPI_ADMIN_JWT_SECRET=  # openssl rand -base64 32
STRAPI_JWT_SECRET=  # openssl rand -base64 32
STRAPI_TRANSFER_TOKEN_SALT=  # openssl rand -base64 32
STRAPI_ENCRYPTION_KEY=  # openssl rand -base64 32

# OpenAI EN→RU translation (server-side only; rotate after first deploy).
OPENAI_API_KEY=
OPENAI_TRANSLATE_MODEL=gpt-4o-mini

# Strapi → Next read token. Issue in Strapi admin (Settings → API Tokens) AFTER
# the first deploy + admin user creation, then put it here and re-run compose:up.
STRAPI_API_TOKEN=
EOF

chmod 600 /var/www/wellsgroup-website/shared/.env
```

### 5. DNS

Point all four records at `148.230.100.174` (A records, TTL 300):

| Name | Type | Value |
| --- | --- | --- |
| `wellsgroup.io` | A | `148.230.100.174` |
| `www.wellsgroup.io` | A | `148.230.100.174` |
| `admin.wellsgroup.io` | A | `148.230.100.174` |
| `api.wellsgroup.io` | A | `148.230.100.174` |
| `cdn.wellsgroup.io` | A | `148.230.100.174` |

Wait for propagation (`dig +short wellsgroup.io` should return the IP). Caddy will fail to issue certs if DNS isn't live.

### 6. Strapi is already bootstrapped

`apps/cms/` is a working Strapi 5 project (TypeScript, Postgres). The S3 upload provider, CSP middleware, and OpenAI EN→RU translation lifecycle are pre-wired. You don't need to run `create-strapi-app` again.

What's pre-configured:
- `apps/cms/config/plugins.ts` — S3 provider pointed at MinIO (`forcePathStyle: true`)
- `apps/cms/config/middlewares.ts` — CSP allows `cdn.wellsgroup.io` for media preview in admin
- `apps/cms/src/index.ts` — lifecycle subscriber that drafts an RU translation for every published EN entry of any i18n-localized content type
- `apps/cms/src/services/translate.ts` — OpenAI client (returns the EN text untouched if `OPENAI_API_KEY` is unset, so dev works without a key)

You'll define content types in the admin UI on first launch — i18n is enabled per-type via the "Internationalization" plugin option. Mark which fields are localizable when creating a type.

### 7. First deploy

From your laptop, in the repo:

```bash
cp .env.deploy.local.example .env.deploy.local   # already filled in for you
pnpm run deploy
```

The deploy script will:
1. Refuse to run from non-`main` branches.
2. rsync the source tree (excluding `node_modules`, `.next`, `.env`) into `releases/<timestamp>/`.
3. Symlink `shared/.env` into the release as `.env` (compose env file).
4. Swap `current → releases/<timestamp>`.
5. `docker compose build --pull` + `up -d --remove-orphans`.
6. Trim releases older than 5 builds.
7. Smoke check: `curl https://localhost/ -H 'Host: wellsgroup.io'` from the VPS.

The first build takes 5–10 minutes (Strapi's ~1.5 GB image). Subsequent builds reuse layers.

### 8. Initial Strapi admin user

Strapi exposes admin user setup at the URL on first launch. From your browser:

```
https://admin.wellsgroup.io/admin
```

Fill in the registration form. **There is no second chance** — the form disappears once the first super-admin exists. Save the credentials in a password manager.

### 9. Verify everything

```bash
pnpm run compose:ps           # all services Healthy
pnpm run remote:logs:caddy    # confirm certs issued
curl -I https://wellsgroup.io/
curl -I https://admin.wellsgroup.io/
curl -I https://api.wellsgroup.io/
```

---

## How to deploy

```bash
git push origin main
pnpm run deploy
```

What changes:
- Code in `apps/web` → `web` container rebuilds.
- Code in `apps/cms` → `cms` container rebuilds.
- Caddyfile or compose file → relevant containers reload.
- `.env` does NOT change via deploy — edit `/var/www/wellsgroup-website/shared/.env` on the VPS directly, then `pnpm run compose:up` to apply.

## How to rollback

```bash
pnpm run rollback
```

Symlinks `current` to the previous release dir and rebuilds the images from that source. **Volumes are not affected** — Postgres data, MinIO objects, and Strapi schema migrations are *not* rolled back. If the failed deploy ran a destructive Strapi migration, restore Postgres from backup before rolling back the code.

## Logs and status

```bash
pnpm run compose:ps              # service health table
pnpm run remote:logs:web         # Next.js
pnpm run remote:logs:cms         # Strapi
pnpm run remote:logs:caddy       # TLS / proxy
pnpm run remote:logs:postgres    # database
pnpm run compose:up              # re-apply compose (after env edit)
pnpm run compose:down            # stop everything (does not delete volumes)
```

## Backups

There is currently **no automated backup**. Plan:

1. **Postgres** — `pg_dump` to `/var/backups/postgres/` daily via cron, then `mc cp` into MinIO bucket `wellsgroup-backups`. Retain 7 daily, 4 weekly.
2. **MinIO** — `mc mirror local/wellsgroup-media s3://offsite-bucket` weekly to a different provider (Backblaze B2 / Cloudflare R2) for disaster recovery.
3. **Caddy certs** — back up the `caddy_data` volume monthly (`docker run --rm -v wellsgroup_caddy_data:/data -v $(pwd):/out alpine tar czf /out/caddy_data.tgz /data`).

A `scripts/backup.sh` will be added when this lands.

## SSL / TLS — Let's Encrypt auto-renewal

Caddy issues and renews TLS certificates automatically for **every** host configured in `infra/docker/caddy/Caddyfile`. There is no certbot, no cron job, and no manual step — when a Caddy server block exists, Caddy:

1. Solves the ACME `HTTP-01` challenge against `http://<host>/.well-known/acme-challenge/...`
2. Receives the cert and stores it in the `caddy_data` volume
3. Schedules a renewal ~30 days before expiry (Let's Encrypt cert lifetime is 90 days)

### Hosts with auto-renewal active

| Host | Cert covers | Issuer |
| --- | --- | --- |
| `wellsgroup.io` | apex (marketing site) | Let's Encrypt |
| `www.wellsgroup.io` | www → apex redirect | Let's Encrypt |
| `admin.wellsgroup.io` | Strapi admin UI | Let's Encrypt |
| `api.wellsgroup.io` | Strapi REST + GraphQL | Let's Encrypt |
| `cdn.wellsgroup.io` | MinIO public bucket | Let's Encrypt |

Each host gets its own certificate; there is no wildcard (we use HTTP-01, not DNS-01). Adding a new subdomain requires:

1. Adding the corresponding A record at the DNS registrar (must propagate before Caddy retries).
2. Adding a server block in the Caddyfile.
3. `pnpm run compose:up` — Caddy will request a new cert on first request.

### Renewal email

`ACME_EMAIL` in `infra/docker/.env` (currently `fachrinfl@gmail.com`) receives:
- Expiry warnings if a cert renewal fails 20 / 10 / 1 day(s) before expiry
- Account recovery emails from Let's Encrypt

Update it via `/var/www/wellsgroup-website/shared/.env` then `pnpm run compose:up` to push.

### Verifying renewal

```bash
# Caddy logs renewal attempts at INFO level — search for the lifecycle events.
pnpm run remote:logs:caddy | grep -E "(certificate obtained|renewing|renewed|certificate expires)"

# Inspect cert expiry from outside the VPS:
echo | openssl s_client -servername wellsgroup.io -connect wellsgroup.io:443 2>/dev/null \
  | openssl x509 -noout -dates
```

### Renewal failure modes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `acme: error: 403` in Caddy logs | DNS no longer points at the VPS | Restore the A record at the registrar |
| `connection timeout` on port 80 | Firewall blocks port 80 | `sudo ufw allow 80/tcp` |
| Rate-limited (`too many certificates`) | Multiple cert requests in 7 days (5/week limit) | Switch to staging CA temporarily — uncomment `acme_ca` in Caddyfile global block, redeploy, verify, then revert |
| One host fails, others succeed | DNS misconfig on that one host | `dig +short <host>` — confirm it resolves to `148.230.100.174` |

### Disaster: caddy_data volume lost

If you accidentally `docker volume rm wellsgroup_caddy_data`, Caddy will reissue all certs on next boot. **Beware the LE rate limit (5 certs per week per registered domain).** If you've recently deployed many times, you may temporarily land in a rate-limit window — wait it out or use staging CA. Back up the volume monthly to avoid this:

```bash
ssh deploy@148.230.100.174 \
  'docker run --rm -v wellsgroup_caddy_data:/data -v $HOME:/out alpine \
     tar czf /out/caddy_data-$(date +%Y%m%d).tgz /data'
```

## Common emergencies

| Symptom | First check | Then |
| --- | --- | --- |
| 502 from Caddy | `pnpm run compose:ps` — which service is `unhealthy`? | `pnpm run remote:logs:<service>` |
| Cert challenge fails | `pnpm run remote:logs:caddy` | Check DNS resolves to `148.230.100.174`; check ports 80/443 in `ufw status` |
| Strapi can't reach DB | `pnpm run remote:logs:cms` for `ECONNREFUSED 127.0.0.1:5432` | Confirm `DATABASE_HOST=postgres` (not localhost) in compose env |
| Strapi uploads 500 | `pnpm run remote:logs:cms` for S3 errors | Check `AWS_ENDPOINT=http://minio:9000`, `forcePathStyle: true` in `apps/cms/config/plugins.ts` |
| MinIO bucket 403 | `docker exec wellsgroup-minio-1 mc anonymous get local/wellsgroup-media` | Re-run `minio-init`: `docker compose up -d minio-init` |
| Disk > 80% | `ssh ... 'df -h && docker system df'` | `docker system prune -a --volumes` (carefully — does NOT touch named volumes), prune old releases |
| OOM-killed container | `dmesg | grep -i kill` | Lower service memory limits in compose, or upgrade the VPS plan |
| Strapi admin won't load after deploy | `pnpm run remote:logs:cms` | Common: schema migration mid-deploy; rollback then investigate |

## Future work

- Automated nightly Postgres + MinIO backup to off-host storage.
- Healthcheck-driven deploy (block symlink swap until `cms` reports healthy, not just `web`).
- Move secrets into Hostinger's secrets manager or Bitwarden CLI rather than a flat `.env`.
- Add a staging subdomain (`staging.wellsgroup.io`) using a second Compose project.

## Files in this repo

| Path | Purpose |
| --- | --- |
| `apps/web/` | Next.js 16 marketing site |
| `apps/cms/` | Strapi 5 (bootstrapped via `create-strapi-app` — see its README) |
| `infra/docker/docker-compose.yml` | Service definitions + networks + volumes |
| `infra/docker/caddy/Caddyfile` | TLS + reverse-proxy rules for the four hosts |
| `infra/docker/web/Dockerfile` | Next standalone production image |
| `infra/docker/cms/Dockerfile` | Strapi production image |
| `infra/docker/postgres/init/` | First-boot SQL (creates `wellsgroup_app` DB) |
| `infra/docker/.env.example` | Template for the VPS-side `.env` |
| `scripts/deploy.sh` | Build → rsync → swap → `docker compose up -d` |
| `scripts/rollback.sh` | Revert to previous release dir + rebuild |
| `.env.deploy.local.example` | SSH target for the deploy scripts |
