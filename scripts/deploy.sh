#!/usr/bin/env bash
# Deploy the Compose stack to the Hostinger VPS.
#
# Strategy: rsync the source tree (apps/ + infra/ + package.json + lockfile + workspace)
# into a timestamped release dir, swap the `current` symlink, copy the secrets env into
# place, then `docker compose build` + `up -d`. Old containers stay running until the new
# image is healthy, so swap is near-zero-downtime per service.
#
# Usage: bash scripts/deploy.sh
set -euo pipefail

APP="wellsgroup-website"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
GIT_SHA="$(git rev-parse --short HEAD 2>/dev/null || echo no-git)"
GIT_BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo unknown)"
DEPLOYER="$(git config user.name 2>/dev/null || echo unknown) <$(git config user.email 2>/dev/null || echo unknown)>"

if [ "$GIT_BRANCH" != "main" ] && [ "$GIT_BRANCH" != "unknown" ]; then
  echo "❌ Deploy only allowed from 'main' branch. Currently on '$GIT_BRANCH'."
  exit 1
fi

if [ "$GIT_BRANCH" != "unknown" ] && [ -n "$(git status --porcelain)" ]; then
  echo "⚠️  Uncommitted changes:"
  git status --short
  read -p "Continue deploy? (y/N) " -n 1 -r
  echo
  [[ $REPLY =~ ^[Yy]$ ]] || exit 1
fi

[ -f .env.deploy.local ] || { echo "❌ .env.deploy.local not found (copy .env.deploy.local.example)"; exit 1; }
# shellcheck source=/dev/null
source .env.deploy.local

: "${VPS_HOST:?VPS_HOST not set in .env.deploy.local}"
: "${VPS_USER:?VPS_USER not set in .env.deploy.local}"
VPS_PORT="${VPS_PORT:-22}"
SSH="ssh -p $VPS_PORT"

REMOTE_BASE="/var/www/$APP"
RELEASE_DIR="$REMOTE_BASE/releases/$TIMESTAMP"

# --- Sanity: production secrets must exist on the VPS ---
echo "▶ Checking remote secrets at $REMOTE_BASE/shared/.env ..."
$SSH "$VPS_USER@$VPS_HOST" "test -f $REMOTE_BASE/shared/.env" || {
  cat <<EOF
❌ $REMOTE_BASE/shared/.env not found on remote.
   Bootstrap it first:
     ssh $VPS_USER@$VPS_HOST
     mkdir -p $REMOTE_BASE/shared
     cp infra/docker/.env.example $REMOTE_BASE/shared/.env  # then edit with real secrets
EOF
  exit 1
}

# --- Pack source ---
echo "▶ Packing source for $APP @ $GIT_SHA ..."
ARTIFACT_DIR=".deploy-artifact"
rm -rf "$ARTIFACT_DIR"
mkdir -p "$ARTIFACT_DIR"

# rsync local → artifact, excluding everything we don't want on the server.
rsync -a \
  --exclude '.git/' \
  --exclude 'node_modules/' \
  --exclude '.next/' \
  --exclude '.deploy-artifact/' \
  --exclude '.deploy-artifact-*/' \
  --exclude '.env' \
  --exclude '.env.local' \
  --exclude '.env.deploy.local' \
  --exclude 'apps/cms/.cache/' \
  --exclude 'apps/cms/.tmp/' \
  --exclude 'apps/cms/build/' \
  --exclude 'apps/cms/dist/' \
  --exclude 'apps/cms/public/uploads/' \
  --exclude 'temp/' \
  --exclude 'documentation/' \
  ./ "$ARTIFACT_DIR/"

echo "$GIT_SHA $GIT_BRANCH $TIMESTAMP $DEPLOYER" > "$ARTIFACT_DIR/DEPLOY_INFO.txt"

# --- Upload ---
echo "▶ Uploading to $VPS_USER@$VPS_HOST:$RELEASE_DIR ..."
$SSH "$VPS_USER@$VPS_HOST" "mkdir -p $RELEASE_DIR"
rsync -az --delete -e "ssh -p $VPS_PORT" "$ARTIFACT_DIR/" "$VPS_USER@$VPS_HOST:$RELEASE_DIR/"

# --- Remote: link env, swap symlink, build + up ---
echo "▶ Building images and starting stack on remote ..."
$SSH "$VPS_USER@$VPS_HOST" bash -se <<EOF
  set -euo pipefail
  cd $RELEASE_DIR

  # Symlink shared secrets into the release.
  ln -sfn $REMOTE_BASE/shared/.env $RELEASE_DIR/.env

  # Swap "current" pointer FIRST so docker compose sees the new dir as the project root.
  ln -sfn $RELEASE_DIR $REMOTE_BASE/current

  cd $REMOTE_BASE/current

  # Build and start. Compose names containers under project "wellsgroup" (see compose name:),
  # so old containers from previous releases get reused/replaced rather than duplicated.
  docker compose -f infra/docker/docker-compose.yml --env-file .env build --pull
  docker compose -f infra/docker/docker-compose.yml --env-file .env up -d --remove-orphans

  # Trim old releases (keep last 5).
  cd $REMOTE_BASE/releases
  ls -1t | tail -n +6 | xargs -r rm -rf
EOF

# --- Smoke check ---
echo "▶ Smoke check (Caddy → web)..."
$SSH "$VPS_USER@$VPS_HOST" "docker compose -f $REMOTE_BASE/current/infra/docker/docker-compose.yml --env-file $REMOTE_BASE/current/.env ps" || true

WEB_DOMAIN="$($SSH "$VPS_USER@$VPS_HOST" "grep -E '^WEB_DOMAIN=' $REMOTE_BASE/shared/.env | cut -d= -f2")"
if [ -n "$WEB_DOMAIN" ]; then
  if $SSH "$VPS_USER@$VPS_HOST" "curl -sf -o /dev/null -w '%{http_code}\n' -k https://localhost/ -H 'Host: $WEB_DOMAIN'" | grep -qE '^(200|301|302)$'; then
    echo "✅ Deploy $APP @ $TIMESTAMP succeeded ($GIT_SHA)"
  else
    echo "⚠️  Smoke check did not return 2xx/3xx — inspect logs (pnpm run remote:logs:web) before declaring success."
  fi
fi

rm -rf "$ARTIFACT_DIR"
