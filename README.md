# Railway template images

Dockerfiles behind the Railway templates published by Dektion Studio. Railway builds a folder from this repo when someone deploys a template that needs one; the other templates use upstream images directly.

## Deploy

Every template was deployed and tested end to end before it was published; each template's page on Railway says what was tested.

- [Activepieces](https://railway.com/deploy/activepieces-4?referralCode=8ySoaR): automation with Postgres and Redis, owner account set at deploy
- [Archon](https://railway.com/deploy/archon-1?referralCode=8ySoaR): AI coding workflows with Claude Code, Codex and Pi on Postgres, with Archon's web login on and the owner account set at deploy
- [Bifrost](https://railway.com/deploy/bifrost-3?referralCode=8ySoaR): AI gateway for 20+ providers, dashboard login and API keys required from the first start
- [Claude Code UI](https://railway.com/deploy/claude-code-ui?referralCode=8ySoaR): CloudCLI with Claude Code, Codex and OpenCode, account created before the page goes public, home directory on a volume
- [code-server](https://railway.com/deploy/code-server-4?referralCode=8ySoaR): VS Code in the browser with a password, Claude Code and Codex, home directory on a volume
- [DBX](https://railway.com/deploy/dbx?referralCode=8ySoaR): web database client for 100+ databases with an MCP endpoint, password set at deploy
- [EmDash](https://railway.com/deploy/emdash?referralCode=8ySoaR): EmDash CMS (Astro) with the admin and its first-run setup behind a password, data on a volume
- [Doory](https://railway.com/deploy/doory?referralCode=8ySoaR): open-source Canva alternative with its templates, elements and fonts loaded, admin account set at deploy
- [GBrain](https://railway.com/deploy/gbrain?referralCode=8ySoaR): Garry Tan's agent memory on Postgres with pgvector, over MCP with a generated owner credential, and the jobs worker
- [GitLab](https://railway.com/deploy/gitlab-2?referralCode=8ySoaR): GitLab CE with CI/CD, root password set at deploy, secrets kept on the volume, Git over SSH
- [Ghost](https://railway.com/deploy/ghost-1?referralCode=8ySoaR): Ghost 6 with MySQL, owner account set at deploy
- [Grafana](https://railway.com/deploy/grafana-5?referralCode=8ySoaR): Grafana with Loki, Tempo and Prometheus behind a token-protected OpenTelemetry Collector
- [Hermes Agent](https://railway.com/deploy/hermes-agent-official-image?referralCode=8ySoaR): Nous Research's agent on the official image, with an API key and Telegram
- [Hermes Agent with Hindsight Memory](https://railway.com/deploy/hermes-agent-with-hindsight-memory?referralCode=8ySoaR): Hermes with self-hosted Hindsight memory
- [Hindsight Memory Server](https://railway.com/deploy/hindsight-agent-memory-secure-slim?referralCode=8ySoaR): long-term memory for AI agents over MCP and REST
- [Langfuse](https://railway.com/deploy/langfuse-2?referralCode=8ySoaR): Langfuse v4 LLM tracing, evals and prompts on ClickHouse, first user and API keys set at deploy
- [LibreChat](https://railway.com/deploy/librechat-2?referralCode=8ySoaR): pinned release, admin account set at deploy, file search
- [LobeHub](https://railway.com/deploy/lobehub-1?referralCode=8ySoaR): LobeHub with Postgres and private file storage
- [Medusa](https://railway.com/deploy/medusa-1?referralCode=8ySoaR): Medusa 2 commerce with its admin and Next.js storefront, store seeded and admin set at deploy
- [Metabase](https://railway.com/deploy/metabase-4?referralCode=8ySoaR): Metabase BI dashboards on a private Postgres, admin account set at deploy
- [Minecraft](https://railway.com/deploy/minecraft-server-p-1?referralCode=8ySoaR): Paper, Fabric or Forge server, or a Modrinth modpack, with the world on a volume
- [n8n](https://railway.com/deploy/n8n-9?referralCode=8ySoaR): n8n on Postgres, owner account set at deploy
- [NiubiGEO](https://railway.com/deploy/niubigeo?referralCode=8ySoaR): AI brand visibility reports behind a login
- [Open WebUI](https://railway.com/deploy/open-webui-8?referralCode=8ySoaR): Open WebUI on Postgres with pgvector, admin account set at deploy
- [Ollama](https://railway.com/deploy/ollama-1?referralCode=8ySoaR): Ollama with Open WebUI as the chat page, the public API behind a key, models on a volume
- [OpenHands](https://railway.com/deploy/openhands-1?referralCode=8ySoaR): OpenHands Agent Canvas behind a generated key, with Claude Code and Codex, home directory on a volume
- [OpenMuse](https://railway.com/deploy/openmuse-1?referralCode=8ySoaR): CopilotKit's personal agent with a private browser worker, on Postgres
- [Omnigent](https://railway.com/deploy/omnigent-1?referralCode=8ySoaR): Omnigent on Postgres with the admin set at deploy, plus a host on Railway so Claude Code, Codex and Pi sessions run without a laptop
- [OpenMausBot](https://railway.com/deploy/openmausbot-3?referralCode=8ySoaR): an AI bot team on Claude Code, Codex or an OpenRouter key, email sign-in, everything on a volume
- [Vibe-Trading](https://railway.com/deploy/vibe-trading-2?referralCode=8ySoaR): an AI finance research agent that runs backtests, paper trading and scheduled research, locked by a generated key, everything on a volume
- [OpenCode](https://railway.com/deploy/opencode-web?referralCode=8ySoaR): OpenCode's web UI with a password
- [OpenDesign](https://railway.com/deploy/opendesign?referralCode=8ySoaR): OpenDesign with Claude Code, Codex and OpenCode installed
- [Paperclip](https://railway.com/deploy/paperclip-official-image?referralCode=8ySoaR): Paperclip with Postgres, first admin invite in the deploy logs
- [Pterodactyl](https://railway.com/deploy/pterodactyl-1?referralCode=8ySoaR): game server panel on MariaDB, admin account set at deploy, login captcha fixed
- [Rocket.Chat](https://railway.com/deploy/rocketchat-2?referralCode=8ySoaR): team chat on a MongoDB replica set, admin set at deploy, sign-up off
- [SearXNG](https://railway.com/deploy/searxng-4?referralCode=8ySoaR): private SearXNG behind a password, with engines that answer from Railway
- [SearXNG MCP](https://railway.com/deploy/searxng-mcp?referralCode=8ySoaR): web search for AI agents over MCP, with a private SearXNG and no API key
- [Sim](https://railway.com/deploy/sim-1?referralCode=8ySoaR): AI agent workflows with scheduled runs (the Cron service), sign-in limited to your email
- [SillyTavern](https://railway.com/deploy/sillytavern-official-image?referralCode=8ySoaR): official image, password-protected, chats on a volume
- [Strapi](https://railway.com/deploy/strapi-2?referralCode=8ySoaR): Strapi 5 on Postgres, admin account set at deploy, uploads on a volume
- [Terraria](https://railway.com/deploy/terraria?referralCode=8ySoaR): Terraria 1.4.5 server behind a password, the world on a volume and saved whenever the server stops
- [Twenty](https://railway.com/deploy/twenty-2?referralCode=8ySoaR): Twenty CRM with its worker, Postgres, Redis and private file storage, admin account set at deploy
- [Typebot](https://railway.com/deploy/typebot-2?referralCode=8ySoaR): chatbot builder and viewer on Postgres and Redis, with a mailbox so the sign-in code arrives on any Railway plan
- [Ubuntu Desktop](https://railway.com/deploy/ubuntu-desktop-1?referralCode=8ySoaR): Ubuntu XFCE desktop in the browser with Claude Code, Codex, Chrome and VS Code, login required, home directory on a volume
- [Ubuntu + Claude Code](https://railway.com/deploy/claude-code-box?referralCode=8ySoaR): Ubuntu 24.04 with Claude Code, Codex and Gemini CLI, browser terminal and SSH, home directory on a volume
- [WordPress](https://railway.com/deploy/wordpress-mariadb-wp-cli?referralCode=8ySoaR): WordPress on MariaDB with WP-CLI

These links carry my Railway referral code: if you create a Railway account through one, Railway credits me for the referral.

## What each folder adds

- `activepieces`: the official Activepieces image plus a start step that signs the platform owner up from ADMIN_EMAIL / ADMIN_PASSWORD (later sign-ups need an invitation)
- `archon`: the official Archon image on Postgres with its web login (Better Auth) on and every API call gated; the first start creates the owner account while Archon listens on localhost only, and sets the login's public URL because Railway terminates HTTPS in front
- `bifrost`: the official Bifrost image plus a start step that writes a locked-down config.json on every start (dashboard login, a key required on every model call, CORS limited to the public domain, providers from variables)
- `cloudcli`: CloudCLI (Claude Code UI) from npm, pinned, on Node.js 22 with the Claude Code, Codex and OpenCode CLIs; the first start creates the account on localhost before the public port opens, and everything runs as the node user with the home directory on a volume
- `code-server`: the official code-server image plus Node.js 22 and the Claude Code and Codex CLIs; the start step hands the root-owned volume to the coder user and refuses to start without PASSWORD
- `coding-box`: Ubuntu 24.04 with a browser terminal (ttyd), SSH and tmux, with Claude Code, Codex and Gemini CLI preinstalled. The home directory goes on a Railway volume
- `doory`: Doory at a pinned commit in one container (nginx serving the web app and the media on the volume, uvicorn serving the API and the co-editing WebSockets), with the element library, fonts, audio and starter templates loaded on the first start and the admin created from DOORY_ADMIN_EMAIL / DOORY_ADMIN_PASSWORD
- `emdash`: EmDash's Node blog starter at a pinned commit, built where it runs (Astro bakes its session path in), SQLite and uploads on the volume, and Caddy in front so the admin and the setup wizard need a password before EmDash's passkey login
- `gbrain`: GBrain at a release tag on Bun (upstream ships no image), set up on Postgres on the first start with its markdown in a git repo on the volume, migrations on every start, the jobs worker next to `gbrain serve --http`, all as a non-root user
- `gitlab`: the GitLab CE Omnibus image with /etc/gitlab (gitlab-secrets.json) moved onto the one volume, the root password from the deploy, sign-up turned off after the first start, and Git over SSH through the TCP proxy
- `ghost`: the official Ghost image plus a start step that creates the owner account through Ghost's setup API from GHOST_ADMIN_EMAIL / GHOST_ADMIN_PASSWORD
- `lgtm-collector`, `lgtm-grafana`, `lgtm-loki`, `lgtm-prometheus`, `lgtm-tempo`: one small config each for the Grafana stack: the collector requires a bearer token and forwards OTLP to the private Tempo, Loki and Prometheus; Grafana has them provisioned and linked
- `librechat`: a pinned LibreChat release plus a start step that creates the admin account from ADMIN_EMAIL / ADMIN_PASSWORD (registration stays closed), keeps uploads on a volume and adds an OpenRouter endpoint
- `lobehub`: LobeHub's official image plus a start step that creates the file bucket with a CORS rule for browser uploads, and a JWKS_KEY kept in that private bucket
- `medusa`, `medusa-storefront`: Medusa's official dtc-starter at a pinned commit: production config (Redis modules, uploads on a volume), the admin and the publishable key set at start, and a storefront that builds before the backend runs
- `metabase`: the official Metabase image plus a start step that completes the first-run setup from MB_ADMIN_EMAIL / MB_ADMIN_PASSWORD as soon as Metabase answers, with its own data in Postgres
- `n8n`: the official n8n image plus a start step that sets up the owner account from N8N_OWNER_EMAIL / N8N_OWNER_PASSWORD once n8n is ready
- `niubigeo`: NiubiGEO's official image with its workbench and scheduling worker in one container, behind a password
- `odoo`: the official Odoo 20 image plus a start step that writes the config (the image reads PORT as the database port), turns the database manager off with a generated master password, and sets up the database and admin login before the web server starts
- `openmausbot`: the official OpenMausBot server image with Claude Code and Codex installed and Caddy as the way in (the server only listens inside its container), plus a one-time sign-in link in the deploy logs on the first start
- `vibe-trading`: Vibe-Trading built from a pinned release's source with upstream's Dockerfile steps (upstream publishes no versioned images), with the app's data folders moved onto one volume at `/data`
- `ollama`: the official Ollama image with Caddy in front checking OLLAMA_API_KEY (Ollama itself has no authentication), models pulled from OLLAMA_PULL_MODELS; port 11434 is open on the project's private network for Open WebUI, and llama.cpp gets as many threads as the container has CPUs (Railway shows the host's 48 cores)
- `open-design`: OpenDesign's official image plus the Claude Code, Codex and OpenCode CLIs (upstream leaves them out and suggests a separate layer for servers), data and CLI logins on a volume
- `openhands`: the official Agent Canvas image plus the Claude Code and Codex CLIs; the start step hands the volume to the openhands user, keeps /projects on it, refuses to start without LOCAL_BACKEND_API_KEY and passes that key to the agent server
- `openmuse-api`, `openmuse-browser`, `openmuse-web`: OpenMuse built from a pinned commit: the API (on Postgres instead of its embedded store), the Chromium worker listening on Railway's private IPv6 network, and the Expo web app behind Caddy
- `opencode`: OpenCode's web UI (pinned version, basic auth through OPENCODE_SERVER_PASSWORD), home directory on a Railway volume
- `paperclip`: Paperclip's official image plus a start step that prints the first admin's one-time invite link in the deploy logs (a public instance can't be claimed from the browser)
- `pterodactyl`: the official Pterodactyl Panel image plus a start step that creates the first admin from PTERODACTYL_ADMIN_EMAIL / PTERODACTYL_ADMIN_PASSWORD after the migrations
- `searxng`: the official SearXNG image plus settings that turn on the JSON API, keep only search engines that answer from datacenter IPs and turn Google and Bing on
- `searxng-web`: a Caddy password prompt in front of a private SearXNG (only /healthz is open)
- `strapi`: a clean Strapi 5 project (JavaScript, Postgres) that creates the first admin from STRAPI_ADMIN_EMAIL / STRAPI_ADMIN_PASSWORD before the server listens and trusts Railway's proxy; copy it to add your own content types
- `twenty`: the official Twenty image plus a start step (shell, curl and jq) that creates the admin account and workspace from TWENTY_ADMIN_EMAIL / TWENTY_ADMIN_PASSWORD
- `ubuntu-desktop`: linuxserver webtop (Ubuntu XFCE, Selkies over WebSockets) with Node.js 22, Claude Code, Codex, Google Chrome and VS Code; a 4K cap on the virtual screen, Chrome and VS Code wrapped with the flags containers need, a health route that follows the stream server, and a start step that refuses to run without a login
- `wordpress`: the official WordPress image with prefork only, 128 MB uploads, real client IPs behind Railway's proxy and WP-CLI

MIT licensed. Issues and pull requests are welcome.
