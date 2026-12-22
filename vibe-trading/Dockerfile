# Vibe-Trading (https://github.com/HKUDS/Vibe-Trading, MIT) for Railway. Upstream publishes images only by hand
# (one rolling "edge" tag), so this builds a pinned release from source with upstream's own Dockerfile steps
# (v0.1.21), then adds one start step: all app data on one Railway volume at /data, and the server on $PORT.
# The release moves forward after each new one passes our end-to-end test.
ARG VIBE_TRADING_VERSION=v0.1.21

FROM python:3.11-slim@sha256:e031123e3d85762b141ad1cbc56452ba69c6e722ebf2f042cc0dc86c47c0d8b3 AS src
ARG VIBE_TRADING_VERSION
ADD https://github.com/HKUDS/Vibe-Trading/archive/refs/tags/${VIBE_TRADING_VERSION}.tar.gz /tmp/src.tgz
RUN mkdir /src && tar -xzf /tmp/src.tgz -C /src --strip-components=1 && rm /tmp/src.tgz

FROM node:22-slim@sha256:6c74791e557ce11fc957704f6d4fe134a7bc8d6f5ca4403205b2966bd488f6b3 AS frontend-build
WORKDIR /app/frontend
COPY --from=src /src/frontend/package.json /src/frontend/package-lock.json ./
RUN npm ci --ignore-scripts
COPY --from=src /src/frontend/ ./
RUN npm run build

FROM python:3.11-slim@sha256:e031123e3d85762b141ad1cbc56452ba69c6e722ebf2f042cc0dc86c47c0d8b3 AS builder
RUN apt-get update && apt-get install -y --no-install-recommends build-essential && rm -rf /var/lib/apt/lists/*
ENV VIRTUAL_ENV=/opt/venv
RUN python -m venv "$VIRTUAL_ENV"
ENV PATH="$VIRTUAL_ENV/bin:$PATH"
WORKDIR /app
COPY --from=src /src/agent/requirements.txt agent/requirements.txt
COPY --from=src /src/requirements-lock.txt /src/requirements-channels-lock.txt ./
RUN pip install --no-cache-dir --require-hashes -r requirements-lock.txt \
    && pip install --no-cache-dir --require-hashes -r requirements-channels-lock.txt
COPY --from=src /src/pyproject.toml /src/LICENSE /src/README.md ./
COPY --from=src /src/agent/ agent/
RUN pip install --no-cache-dir --no-deps -e .

FROM python:3.11-slim@sha256:e031123e3d85762b141ad1cbc56452ba69c6e722ebf2f042cc0dc86c47c0d8b3
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
RUN apt-get update && apt-get install -y --no-install-recommends \
      libpango-1.0-0 libpangoft2-1.0-0 libharfbuzz0b libfontconfig1 libgdk-pixbuf-2.0-0 libcairo2 \
      fonts-dejavu-core fonts-noto-core fonts-noto-cjk \
    && rm -rf /var/lib/apt/lists/* && command -v setpriv
ENV VIRTUAL_ENV=/opt/venv
ENV PATH="$VIRTUAL_ENV/bin:$PATH"
COPY --from=builder /opt/venv /opt/venv
COPY --from=src /src/pyproject.toml /src/LICENSE /src/README.md ./
COPY --from=src /src/agent/ agent/
COPY --from=frontend-build /app/frontend/dist frontend/dist
# Same users as upstream (vibe runs the server; vibe-sandbox is the account generated backtest code drops to when
# the process may switch users). The app's writable folders point into the volume; the start step creates them.
RUN useradd --create-home --shell /usr/sbin/nologin vibe \
    && useradd --system --no-create-home --shell /usr/sbin/nologin --uid 10001 vibe-sandbox \
    && mkdir -p agent/.swarm \
    && ln -s /data/runs agent/runs && ln -s /data/sessions agent/sessions && ln -s /data/uploads agent/uploads \
    && ln -s /data/swarm-runs agent/.swarm/runs && ln -s /data/home /home/vibe/.vibe-trading \
    && chown -R vibe:vibe /app /home/vibe
COPY railway-start.sh /usr/local/bin/railway-start.sh
RUN chmod 0755 /usr/local/bin/railway-start.sh && vibe-trading --help >/dev/null
CMD ["/usr/local/bin/railway-start.sh"]
