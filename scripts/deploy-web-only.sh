#!/usr/bin/env bash
# Deploy/update the isolated web-only stack on the VPS using blue/green.
# This script deploys new containers on alternate loopback ports and then
# switches only WellsGroup nginx upstreams (wellsgroup.io/staging.wellsgroup.io).
#
# It does NOT touch nginx/certbot or non-WellsGroup services.
#
# Usage:
#   bash scripts/deploy-web-only.sh
set -euo pipefail

[ -f .env.deploy.local ] || {
  echo "❌ .env.deploy.local not found (copy .env.deploy.local.example)."
  exit 1
}

# shellcheck source=/dev/null
source .env.deploy.local

: "${VPS_HOST:?VPS_HOST not set in .env.deploy.local}"
: "${VPS_USER:?VPS_USER not set in .env.deploy.local}"
VPS_PORT="${VPS_PORT:-22}"

REMOTE_DIR="${WEBONLY_REMOTE_DIR:-/root/repos/wellsgroup-website-webonly}"
NGINX_SITE_FILE="${WEBONLY_NGINX_SITE_FILE:-/etc/nginx/sites-available/wellsgroup.io}"

SSH_BASE=(ssh -p "$VPS_PORT" -o StrictHostKeyChecking=no)
RSYNC_RSH="ssh -p $VPS_PORT -o StrictHostKeyChecking=no"

if [ -n "${SSH_PASS:-}" ]; then
  if ! command -v sshpass >/dev/null 2>&1; then
    echo "❌ SSH_PASS is set but sshpass is not installed."
    exit 1
  fi
  export SSHPASS="$SSH_PASS"
  SSH_CMD=(sshpass -e "${SSH_BASE[@]}" "$VPS_USER@$VPS_HOST")
  RSYNC_CMD=(sshpass -e rsync -az --delete -e "$RSYNC_RSH")
else
  SSH_CMD=("${SSH_BASE[@]}" "$VPS_USER@$VPS_HOST")
  RSYNC_CMD=(rsync -az --delete -e "$RSYNC_RSH")
fi

echo "▶ Ensuring remote directory exists: $REMOTE_DIR"
"${SSH_CMD[@]}" "mkdir -p \"$REMOTE_DIR\""

echo "▶ Syncing source to VPS..."
"${RSYNC_CMD[@]}" \
  --exclude '.git/' \
  --exclude 'node_modules/' \
  --exclude '**/node_modules/' \
  --exclude '.next/' \
  --exclude '**/.next/' \
  --exclude '.env' \
  --exclude '.env.*' \
  --exclude 'apps/cms/.env' \
  --exclude 'apps/web/.env.local' \
  --exclude '.deploy-artifact/' \
  --exclude 'documentation/' \
  ./ "$VPS_USER@$VPS_HOST:$REMOTE_DIR/"

echo "▶ Building web image and updating web-only containers..."
"${SSH_CMD[@]}" "bash -se" <<EOF
set -euo pipefail
cd "$REMOTE_DIR"

docker build --pull -t wellsgroup-web:initial -f infra/docker/web/Dockerfile .

if [ ! -f "$NGINX_SITE_FILE" ]; then
  echo "❌ WellsGroup nginx file not found: $NGINX_SITE_FILE"
  exit 1
fi

extract_port() {
  local pattern="\$1"
  local default_port="\$2"
  local p
  p=\$(grep -Eo "\$pattern" "$NGINX_SITE_FILE" | head -n1 | awk -F: '{print \$2}' | tr -d ';' || true)
  if [ -z "\$p" ]; then
    echo "\$default_port"
  else
    echo "\$p"
  fi
}

PROD_PORT_POOL=(3110 3120 3130 3140 3150 3160)
STAGING_PORT_POOL=(3101 3121 3131 3141 3151 3161)

# Current active ports inferred from nginx.
CURRENT_PROD_PORT=\$(extract_port '127\\.0\\.0\\.1:(3110|3120|3130|3140|3150|3160);' '3110')
CURRENT_STAGING_PORT=\$(extract_port '127\\.0\\.0\\.1:(3101|3121|3131|3141|3151|3161);' '3101')

# Blue/green next port selection from a safe WellsGroup-only pool.
pick_free_port() {
  local current="\$1"
  shift
  for p in "\$@"; do
    if [ "\$p" = "\$current" ]; then
      continue
    fi
    if ! ss -ltn "( sport = :\$p )" | grep -q ":\$p"; then
      echo "\$p"
      return 0
    fi
  done
  return 1
}

NEXT_PROD_PORT=\$(pick_free_port "\$CURRENT_PROD_PORT" "\${PROD_PORT_POOL[@]}") || {
  echo "❌ No free production port in pool (\${PROD_PORT_POOL[*]})"
  exit 1
}
NEXT_STAGING_PORT=\$(pick_free_port "\$CURRENT_STAGING_PORT" "\${STAGING_PORT_POOL[@]}") || {
  echo "❌ No free staging port in pool (\${STAGING_PORT_POOL[*]})"
  exit 1
}

TS=\$(date +%Y%m%d-%H%M%S)
NEW_PROD_NAME="wellsgroup-web-prod-\$TS"
NEW_STAGING_NAME="wellsgroup-web-staging-\$TS"

echo "Current prod port: \$CURRENT_PROD_PORT | next: \$NEXT_PROD_PORT"
echo "Current staging port: \$CURRENT_STAGING_PORT | next: \$NEXT_STAGING_PORT"

docker rm -f "\$NEW_PROD_NAME" >/dev/null 2>&1 || true
docker rm -f "\$NEW_STAGING_NAME" >/dev/null 2>&1 || true

docker run -d --name "\$NEW_PROD_NAME" --restart unless-stopped \
  -p "127.0.0.1:\$NEXT_PROD_PORT:3030" \
  -e NODE_ENV=production -e PORT=3030 -e HOSTNAME=0.0.0.0 \
  -e NEXT_PUBLIC_SITE_URL=https://wellsgroup.io -e NEXT_PUBLIC_ENV=production \
  wellsgroup-web:initial >/dev/null

docker run -d --name "\$NEW_STAGING_NAME" --restart unless-stopped \
  -p "127.0.0.1:\$NEXT_STAGING_PORT:3030" \
  -e NODE_ENV=production -e PORT=3030 -e HOSTNAME=0.0.0.0 \
  -e NEXT_PUBLIC_SITE_URL=https://staging.wellsgroup.io -e NEXT_PUBLIC_ENV=staging \
  wellsgroup-web:initial >/dev/null

# Wait up to 30s for both to answer.
for i in \$(seq 1 30); do
  PROD_OK=0
  STAGING_OK=0
  curl -fsS "http://127.0.0.1:\$NEXT_PROD_PORT/" >/dev/null 2>&1 && PROD_OK=1
  curl -fsS "http://127.0.0.1:\$NEXT_STAGING_PORT/" >/dev/null 2>&1 && STAGING_OK=1
  if [ "\$PROD_OK" = "1" ] && [ "\$STAGING_OK" = "1" ]; then
    break
  fi
  sleep 1
done

curl -fsS "http://127.0.0.1:\$NEXT_PROD_PORT/" >/dev/null
curl -fsS "http://127.0.0.1:\$NEXT_STAGING_PORT/" >/dev/null

cp "$NGINX_SITE_FILE" "$NGINX_SITE_FILE.bak.\$TS"

NGINX_SITE_FILE="$NGINX_SITE_FILE" NEXT_PROD_PORT="\$NEXT_PROD_PORT" NEXT_STAGING_PORT="\$NEXT_STAGING_PORT" python3 - <<'PY'
from pathlib import Path
import os

p = Path(os.environ["NGINX_SITE_FILE"])
s = p.read_text()
prod = os.environ["NEXT_PROD_PORT"]
staging = os.environ["NEXT_STAGING_PORT"]

# Replace only WellsGroup known upstream port set.
for old in ("3110", "3120", "3130", "3140", "3150", "3160"):
    s = s.replace(f"127.0.0.1:{old};", f"127.0.0.1:{prod};")
for old in ("3101", "3121", "3131", "3141", "3151", "3161"):
    s = s.replace(f"127.0.0.1:{old};", f"127.0.0.1:{staging};")

p.write_text(s)
PY

nginx -t
systemctl reload nginx

echo
echo "=== active wellsGroup containers ==="
docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}' | grep 'wellsgroup-web' || true

echo
echo "=== local smoke checks ==="
curl -I -sS -H 'Host: wellsgroup.io' https://127.0.0.1 --insecure | sed -n '1,3p'
curl -I -sS -H 'Host: staging.wellsgroup.io' https://127.0.0.1 --insecure | sed -n '1,3p'

echo
echo "=== wellsGroup-only cleanup (best effort) ==="
# Try to remove previous running generation bound to old active ports.
for c in \$(docker ps --format '{{.Names}} {{.Ports}}' \
  | awk -v p="\$CURRENT_PROD_PORT" -v s="\$CURRENT_STAGING_PORT" '/wellsgroup-web/ && (\$0 ~ (":" p "->") || \$0 ~ (":" s "->")) {print \$1}'); do
  docker rm -f "\$c" >/dev/null 2>&1 || true
done

docker ps -a \
  --filter "name=wellsgroup-web" \
  --filter "status=created" \
  --filter "status=exited" \
  --format '{{.ID}}' | xargs -r docker rm >/dev/null 2>&1 || true

CURRENT_IMAGE_ID=\$(docker image inspect --format '{{.ID}}' wellsgroup-web:initial)
docker image ls --no-trunc --format '{{.Repository}} {{.ID}}' \
  | awk '\$1 == "wellsgroup-web" { print \$2 }' \
  | sort -u \
  | while read -r IMAGE_ID; do
      if [ "\$IMAGE_ID" != "\$CURRENT_IMAGE_ID" ]; then
        docker image rm "\$IMAGE_ID" >/dev/null 2>&1 || true
      fi
    done
EOF

echo "✅ Web-only deploy complete."
