#!/bin/bash
# GBrain on Railway. /data is the volume: GBRAIN_HOME (config, locks, logs) and the brain's markdown in
# /data/brain, a git repo. Pages, links, embeddings and the job queue are in Postgres.
set -e
for v in GBRAIN_DATABASE_URL GBRAIN_ADMIN_BOOTSTRAP_TOKEN GBRAIN_PUBLIC_URL; do
  if [ -z "${!v}" ]; then echo "[railway] $v must be set"; exit 1; fi
done
if [ ${#GBRAIN_ADMIN_BOOTSTRAP_TOKEN} -lt 32 ]; then echo "[railway] GBRAIN_ADMIN_BOOTSTRAP_TOKEN must be 32+ characters"; exit 1; fi

# Newer GBrain releases require TLS for any Postgres that isn't local, and the pgvector image has none. Railway's
# private network is already encrypted (WireGuard), so opt out there and only there; a sslmode in the URL wins.
case "$GBRAIN_DATABASE_URL" in
  *sslmode=*) ;;
  *.railway.internal*\?*) export GBRAIN_DATABASE_URL="$GBRAIN_DATABASE_URL&sslmode=disable" ;;
  *.railway.internal*) export GBRAIN_DATABASE_URL="$GBRAIN_DATABASE_URL?sslmode=disable" ;;
esac

export GBRAIN_HOME=/data HOME=/data
mkdir -p /data/brain
chown -R bun:bun /data
as_bun() { setpriv --reuid=bun --regid=bun --init-groups "$@"; }

cd /data
# Optional, for templates that run GBrain next to another app: its database on a shared Postgres.
if [ "$GBRAIN_CREATE_DATABASE" = "true" ]; then as_bun bun /opt/gbrain/railway-create-db.ts; fi
if [ ! -f /data/.gbrain/config.json ]; then
  echo "[railway] first start: setting up the brain on Postgres"
  as_bun git config --global user.name "GBrain"
  as_bun git config --global user.email "gbrain@localhost"
  # The embedding provider comes from whichever key is set (Voyage, OpenAI, OpenRouter); with none, search is
  # keyword-only until one is added.
  as_bun gbrain init --url "$GBRAIN_DATABASE_URL" --non-interactive --content-root /data/brain --git
fi
# Setup migrations on a new brain, schema migrations after an upgrade; a no-op when nothing is pending.
as_bun gbrain apply-migrations --yes --no-autopilot-install
# Optional: a key the other app already has. GBrain starts even if this fails; you can mint keys in the dashboard.
if [ -n "$GBRAIN_AGENT_TOKEN" ]; then as_bun bun /opt/gbrain/railway-agent-key.ts || echo "[railway] the agents' key was not registered"; fi

# The worker drains the job queue (embedding, sync, subagent jobs). GBRAIN_AUTOPILOT=true runs autopilot
# instead, which brings its own worker and also runs the maintenance cycle (it spends model tokens).
(
  while true; do
    if [ "$GBRAIN_AUTOPILOT" = "true" ]; then as_bun gbrain autopilot --repo /data/brain; else as_bun gbrain jobs supervisor --concurrency 2; fi
    echo "[railway] worker exited; restarting in 10 s"
    sleep 10
  done
) &

exec setpriv --reuid=bun --regid=bun --init-groups gbrain serve --http --port "${PORT:-8080}" --bind 0.0.0.0 --public-url "$GBRAIN_PUBLIC_URL"
