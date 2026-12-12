#!/bin/sh
# Start step for OpenMausBot on Railway. Runs as root under the image's tini, then drops to the image's user.
set -e
as_maus() { setpriv --reuid=maus --regid=maus --init-groups "$@"; }

mkdir -p /run/openmausbot /data
chown maus:maus /run/openmausbot
# Railway mounts the volume owned by root; the server and its engines run as maus.
[ "$(stat -c %U /data)" = maus ] || chown -R maus:maus /data

: "${PORT:=8080}"
export PORT
as_maus caddy run --config /etc/railway/Caddyfile --adapter caddyfile &

# First start only: a pairing link in the deploy logs, as a second way in next to the email sign-in.
if [ ! -e /data/.railway-paired ]; then
  (
    for _ in $(seq 1 90); do
      curl -sf http://127.0.0.1:8799/api/health | grep -q openmausbot && break
      sleep 2
    done
    if as_maus openmausbot pair --ttl 24h --label "Railway first sign-in" >/tmp/pair.txt 2>&1; then
      as_maus touch /data/.railway-paired
      echo "[railway] One-time sign-in link (valid for 24 hours, works once):"
      grep -Eo 'https://[^ ]*pair[^ ]*' /tmp/pair.txt | head -1
    else
      echo "[railway] could not create a pairing link:"; cat /tmp/pair.txt
    fi
    rm -f /tmp/pair.txt
  ) &
fi

cd /app
exec setpriv --reuid=maus --regid=maus --init-groups node dist-server/server-launcher.js
