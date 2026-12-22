#!/bin/sh
# Start step for Vibe-Trading on Railway. Runs as root, prepares the volume, then runs the server as `vibe`.
set -e
mkdir -p /data/runs /data/sessions /data/uploads /data/swarm-runs /data/home
# Railway mounts the volume owned by root; the server runs as vibe.
[ "$(stat -c %U /data/home)" = vibe ] || chown -R vibe:vibe /data
chown vibe:vibe /data

if [ -z "$API_AUTH_KEY" ]; then
  echo "[railway] API_AUTH_KEY is empty. Set it on this service; without it the web UI refuses every visitor." >&2
fi

export HOME=/home/vibe USER=vibe
cd /app
exec setpriv --reuid=vibe --regid=vibe --init-groups vibe-trading serve --host 0.0.0.0 --port "${PORT:-8899}"
