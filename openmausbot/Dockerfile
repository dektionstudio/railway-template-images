# OpenMausBot (https://github.com/milind-soni/OpenMausBot) for Railway: the official server image, plus
# - Caddy on $PORT as the way in. The server only listens on 127.0.0.1 and on a unix socket
#   (OMB_TUNNEL_SOCKET), so Railway's proxy can't reach it directly; Caddy forwards to the socket, as the
#   upstream Compose setup does, with the client's real address (Railway's X-Real-IP) and https as the scheme.
# - Claude Code and Codex installed, so bots can use them right away. Updates from Settings go to
#   /data/tools/npm, which comes first on the engines' PATH.
# - railway-start.sh: hands the volume to the image's user and prints a one-time pairing link on first start.
ARG OMB_VERSION=v0.1.204
FROM caddy:2.11.4 AS caddy

FROM ghcr.io/milind-soni/openmausbot:${OMB_VERSION}
USER root
RUN npm install -g --no-audit --no-fund @anthropic-ai/claude-code @openai/codex \
  && rm -rf /root/.npm /tmp/* \
  && claude --version && codex --version && command -v setpriv
COPY --from=caddy /usr/bin/caddy /usr/local/bin/caddy
COPY Caddyfile /etc/railway/Caddyfile
COPY railway-start.sh /usr/local/bin/railway-start.sh
RUN chmod 0755 /usr/local/bin/railway-start.sh \
  && PORT=8080 caddy validate --config /etc/railway/Caddyfile --adapter caddyfile
ENV OMB_TUNNEL_SOCKET=/run/openmausbot/http.sock \
    OMB_WEBHOOK_SOCKET=/run/openmausbot/hooks.sock
# The image's tini stays process 1 and collects what bots' engines and browsers leave behind.
ENTRYPOINT ["/usr/bin/tini", "-s", "--"]
CMD ["/usr/local/bin/railway-start.sh"]
