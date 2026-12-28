# Paperclip (https://github.com/paperclipai/paperclip, MIT) for Railway: the official image (pinned to a release
# that passed our end-to-end test; bumped after each new release is tested), unchanged,
# plus one start step. Paperclip's docs say an internet-facing (authenticated + public) instance can't be
# claimed from the browser; the first admin needs a one-time invite from `paperclipai auth bootstrap-ceo`,
# which the production image can't run as shipped. railway-bootstrap.mjs creates that invite the same way
# and prints the link in the deploy logs, which only members of the Railway project can read. The start step also
# works around two problems with Paperclip's runner in this image (railway-start.sh, railway-runner.mjs).
ARG PAPERCLIP_VERSION=2026.1221.0
FROM ghcr.io/paperclipai/paperclip:${PAPERCLIP_VERSION}
COPY --chown=node:node railway-bootstrap.mjs railway-runner.mjs railway-gbrain.mjs railway-gbrain-watch.mjs /app/server/
COPY railway-start.sh /usr/local/bin/railway-start.sh
RUN chmod 755 /usr/local/bin/railway-start.sh
# The image's entrypoint (tini + docker-entrypoint.sh) stays: it fixes volume ownership and drops to the node user.
CMD ["railway-start.sh"]
