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
# Waits for the server in the background, then prints the first admin's invite link if nobody has claimed
# the instance yet. It starts a little later, so it doesn't slow down the server's own start.
(sleep 10; exec node --import ./server/node_modules/tsx/dist/loader.mjs server/railway-bootstrap.mjs) &
set -- --import ./server/node_modules/tsx/dist/loader.mjs --import ./server/railway-runner.mjs
# Only in the Paperclip + GBrain template: connect the shared memory to every company, from inside the server process.
if [ -n "$GBRAIN_MCP_URL" ] && [ -n "$GBRAIN_AGENT_TOKEN" ]; then set -- "$@" --import ./server/railway-gbrain.mjs; fi
exec node "$@" server/dist/index.js
