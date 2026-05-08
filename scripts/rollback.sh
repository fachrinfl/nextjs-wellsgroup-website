#!/usr/bin/env bash
# Rollback to the previous release. Symlink swap + docker compose up -d (rebuild from
# the previous release's source). Volumes (Postgres, MinIO, Caddy certs) are persistent
# and are NOT touched — code rolls back, data does not.
#
# Usage: bash scripts/rollback.sh
set -euo pipefail

APP="wellsgroup-website"

[ -f .env.deploy.local ] || { echo "❌ .env.deploy.local not found"; exit 1; }
# shellcheck source=/dev/null
source .env.deploy.local

: "${VPS_HOST:?VPS_HOST not set in .env.deploy.local}"
: "${VPS_USER:?VPS_USER not set in .env.deploy.local}"
VPS_PORT="${VPS_PORT:-22}"
SSH="ssh -p $VPS_PORT"

REMOTE_BASE="/var/www/$APP"

$SSH "$VPS_USER@$VPS_HOST" bash -se <<EOF
  set -euo pipefail
  cd $REMOTE_BASE/releases
  PREV=\$(ls -1t | sed -n '2p')
  if [ -z "\$PREV" ]; then
    echo "❌ No previous release to roll back to."
    exit 1
  fi
  echo "▶ Rolling back $APP to release \$PREV"
  ln -sfn $REMOTE_BASE/shared/.env $REMOTE_BASE/releases/\$PREV/.env
  ln -sfn $REMOTE_BASE/releases/\$PREV $REMOTE_BASE/current

  cd $REMOTE_BASE/current
  docker compose -f infra/docker/docker-compose.yml --env-file .env up -d --build --remove-orphans
EOF

echo "✅ Rollback of $APP complete."
