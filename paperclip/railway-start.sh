#!/bin/sh
# Runs as the node user (the image's entrypoint drops privileges before this).
set -e
cd /app
# Paperclip's runner (the default for new Claude agents) refuses to start Claude in the official image, because the
# image keeps the package outside the folder the check expects: https://github.com/paperclipai/paperclip/issues/18557
# Point the check at the copy the image ships for this. Remove once upstream's fix (#20710) is released.
pack=/opt/paperclip-runner/provider-pack
if [ -z "$PAPERCLIP_ACPX_PROVIDER_PACKAGE_ROOT" ] && [ -f "$pack/package.json" ]; then
  export PAPERCLIP_ACPX_PROVIDER_PACKAGE_ROOT="$pack" PAPERCLIP_ACPX_PROVIDER_PACKAGE_MANIFEST="$pack/package.json"
fi
# Paperclip decides once, while it starts, whether its runner works on this machine: it asks getconf for the C library
# version and gives up after a second. Running it here first means a cold disk doesn't use up that second.
getconf GNU_LIBC_VERSION >/dev/null 2>&1 || true
# Waits for the server in the background, then prints the first admin's invite link if nobody has claimed
# the instance yet. It starts a little later, so it doesn't slow down the server's own start.
(sleep 10; exec node --import ./server/node_modules/tsx/dist/loader.mjs server/railway-bootstrap.mjs) &
# Only in the Paperclip + GBrain template: connect the shared memory to every company.
if [ -n "$GBRAIN_MCP_URL" ] && [ -n "$GBRAIN_AGENT_TOKEN" ]; then set -- --import ./server/railway-gbrain-watch.mjs; else set --; fi
# Upstream's own start command: the bundled server. It idles at about 0.5 GB; the unbundled one used 0.7 to 0.8 GB,
# which left too little of a 1 GB service for an agent.
if [ -f server/dist-runtime/index.mjs ]; then exec node "$@" server/dist-runtime/index.mjs; fi
# Older releases (PAPERCLIP_VERSION) don't have the bundle.
exec node --import ./server/node_modules/tsx/dist/loader.mjs "$@" server/dist/index.js
