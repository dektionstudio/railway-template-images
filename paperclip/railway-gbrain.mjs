// GBRAIN_MCP_URL + GBRAIN_AGENT_TOKEN (the Paperclip + GBrain template): add GBrain as an MCP server to the agent
// CLIs' own settings in the home directory, which Paperclip's Claude Code, Codex and OpenCode agents read.
// Runs on every start and only touches the "gbrain" entry.
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const { GBRAIN_MCP_URL: url, GBRAIN_AGENT_TOKEN: token, HOME: home } = process.env;
const log = (msg) => console.log(`[railway-gbrain] ${msg}`);
const headers = { Authorization: `Bearer ${token}` };

function save(file, text) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text, { mode: 0o600 });
  chmodSync(file, 0o600);
}

function editJson(file, change) {
  const data = existsSync(file) ? JSON.parse(readFileSync(file, "utf8") || "{}") : {};
  change(data);
  save(file, JSON.stringify(data, null, 2) + "\n");
}

const clis = {
  "Claude Code": () => editJson(join(home, ".claude.json"), (c) => {
    c.mcpServers = { ...c.mcpServers, gbrain: { type: "http", url, headers } };
  }),
  Codex: () => {
    const file = join(home, ".codex", "config.toml");
    const start = "# BEGIN RAILWAY GBRAIN", end = "# END RAILWAY GBRAIN";
    const old = existsSync(file) ? readFileSync(file, "utf8") : "";
    const rest = old.replace(new RegExp(`\\n*${start}[\\s\\S]*?${end}\\n?`), "\n").trimEnd();
    if (/^\s*\[mcp_servers\.gbrain\]/m.test(rest)) return; // set up by hand: leave it
    const block = `${start}\n[mcp_servers.gbrain]\nurl = ${JSON.stringify(url)}\nhttp_headers = { Authorization = ${JSON.stringify(headers.Authorization)} }\n${end}\n`;
    save(file, (rest ? rest + "\n\n" : "") + block);
  },
  OpenCode: () => editJson(join(home, ".config", "opencode", "opencode.json"), (c) => {
    c.$schema ??= "https://opencode.ai/config.json";
    c.mcp = { ...c.mcp, gbrain: { type: "remote", url, headers, enabled: true } };
  }),
};

const done = [];
for (const [name, write] of Object.entries(clis)) {
  try { write(); done.push(name); } catch (e) { log(`${name}: settings left as they are (${e.message})`); }
}
log(`shared memory at ${url} added for ${done.join(", ")}`);
