// GBRAIN_AGENT_TOKEN: register a key that another service in the project already knows (the Paperclip + GBrain
// template), so nobody has to copy one over. `gbrain auth create` only makes random keys; this inserts the row
// the same way it does. The key reads and writes pages through GBrain's core memory tools and has no admin access.
import { loadConfig, toEngineConfig } from "./src/core/config.ts";
import { createEngine } from "./src/core/engine-factory.ts";
import { insertUnifiedToken } from "./src/core/token-mint.ts";
import { hashToken } from "./src/core/utils.ts";
import { CORE_OPS } from "./src/mcp/surface.ts";

const token = process.env.GBRAIN_AGENT_TOKEN!;
const name = process.env.GBRAIN_AGENT_NAME || "railway-agents";
if (token.length < 32) {
  console.error("[railway] GBRAIN_AGENT_TOKEN must be 32+ characters; the agents' key was not registered");
  process.exit(1);
}
const config = toEngineConfig(loadConfig()!);
const engine = await createEngine(config);
await engine.connect(config);
const hash = hashToken(token);
// A key you revoked in the dashboard stays revoked: any row with this hash counts.
const known = await engine.executeRaw("SELECT 1 FROM access_tokens WHERE token_hash = $1", [hash]);
if (!known.length) {
  await insertUnifiedToken(engine, {
    name,
    tokenHash: hash,
    scopes: ["read", "write"],
    grant: { sources: { kind: "default" }, takesHolders: ["world"], allowedOperations: [...CORE_OPS] },
  });
  // The variable was changed: the previous key stops working.
  await engine.executeRaw("UPDATE access_tokens SET revoked_at = now() WHERE name = $1 AND token_hash <> $2 AND revoked_at IS NULL", [name, hash]);
  console.log(`[railway] registered the agents' key "${name}" (${CORE_OPS.size} memory tools, read and write)`);
}
await engine.disconnect();
process.exit(0);
