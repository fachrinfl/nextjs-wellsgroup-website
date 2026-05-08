# WellsGroup VPS - Current Server State

Last updated: 2026-05-08 (UTC)

This document records the live server conditions for WellsGroup web deployment as observed from direct checks on the VPS.

## 1) Host + Access

- Hostname: `srv1238663`
- OS: `Ubuntu 25.10`
- Kernel: `6.17.0-23-generic`
- Virtualization: `kvm`
- SSH endpoint: `root@148.230.100.174` on port `2026`
- SSH service: running and listening on IPv4/IPv6 port `2026`

## 2) Network + Firewall

- Public ports open at OS/firewall level:
  - `80/tcp` (HTTP)
  - `443/tcp` (HTTPS)
  - `2026/tcp` (SSH)
- UFW status: `active`
- UFW rules allow only:
  - `2026/tcp`
  - `80/tcp`
  - `443/tcp`
  - (and their IPv6 equivalents)

## 3) Reverse Proxy + TLS

- Reverse proxy in use: `Nginx` (NOT Caddy)
- Nginx service: `active`
- Config test: `nginx -t` successful
- Cert manager: `Certbot`

### Active WellsGroup upstream ports in Nginx

From `/etc/nginx/sites-available/wellsgroup.io`:

- `wellsgroup.io` + `www.wellsgroup.io` -> `127.0.0.1:3110`
- `staging.wellsgroup.io` -> `127.0.0.1:3101`

### Certificates currently installed

- `wellsgroup.io`, `www.wellsgroup.io`, `staging.wellsgroup.io`
  - Certificate name: `wellsgroup.io`
  - Expiry: `2026-08-05`
- Existing dealers certs are also present:
  - `dealers.safeedsautotransport.com`
  - `staging-dealers.safeedsautotransport.com`

## 4) Docker Runtime - Current Running Containers

### WellsGroup containers

- `wellsgroup-web-prod-20260508-152233` -> `wellsgroup-web:initial` -> `127.0.0.1:3110->3030`
- `wellsgroup-web-staging-20260508-152233` -> `wellsgroup-web:initial` -> `127.0.0.1:3101->3030`
- `wellsgroup-web-prod-20260508-145758` -> `a511440c4c89` -> `127.0.0.1:3150->3030`
- `wellsgroup-web-staging-20260508-145758` -> `a511440c4c89` -> `127.0.0.1:3151->3030`

Notes:

- Active traffic (via Nginx) is currently on `3110` (prod) and `3101` (staging).
- Previous generation (`3150`/`3151`) is still running as overlap/leftover.

### Non-WellsGroup containers (existing on VPS)

- `dealers` -> `0.0.0.0:3000->3000` (`unhealthy`)
- `dealers-staging` -> `0.0.0.0:3001->3000` (`unhealthy`)

## 5) Docker Images (Observed)

- `wellsgroup-web:initial` -> current image ID observed: `0cfcd2a1f7bb` (~196MB)
- `dealersafeeds-production-frontend:latest`
- `dealersafeeds-staging-frontend:latest`

## 6) Deployment Source Path on VPS

WellsGroup web-only deployment directory:

- `/root/repos/wellsgroup-website-webonly`

This directory currently contains synced repo files (`apps`, `infra`, `scripts`, `package.json`, lockfile, etc.).

## 7) Deploy Mechanism (Current)

Local command:

- `pnpm deploy:web-only`

Script:

- `scripts/deploy-web-only.sh`

Current deploy behavior:

- Rsync code to `/root/repos/wellsgroup-website-webonly`
- Build Docker image `wellsgroup-web:initial`
- Start new prod/staging containers on free loopback ports from pools
- Update Nginx upstreams to the new ports
- Reload Nginx
- Keep cleanup scoped to `wellsgroup-web*` resources only

## 8) Known Operational Caveat

Intermittent Docker daemon/container kill permission issues have occurred on this VPS in this form:

- `could not kill container: permission denied`

Impact:

- Old WellsGroup generations may remain running after deploy.
- Service availability remains okay because Nginx points to the newest pair.

Operational workaround used:

- Controlled VPS reboot, then targeted WellsGroup-only cleanup.

## 9) Quick Verification Commands

Run from local machine:

- `curl -I https://wellsgroup.io`
- `curl -I https://staging.wellsgroup.io`

Run on VPS:

- `docker ps --format 'table {{.Names}}\\t{{.Image}}\\t{{.Status}}\\t{{.Ports}}'`
- `awk '/server_name wellsgroup.io www.wellsgroup.io/{f=1} f && /proxy_pass/{print; f=0} /server_name staging.wellsgroup.io/{g=1} g && /proxy_pass/{print; g=0}' /etc/nginx/sites-available/wellsgroup.io`
- `nginx -t`
- `certbot certificates`
