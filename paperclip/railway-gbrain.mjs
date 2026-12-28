// The Paperclip + GBrain template (GBRAIN_MCP_URL + GBRAIN_AGENT_TOKEN): connect GBrain to every company that doesn't
// have it, so all of its agents share one memory. Started by railway-gbrain-watch.mjs when there is such a company.
//
// It does what an admin does under Apps, with the server's own code: connect a remote MCP server, turn on its tools,
// install it for the whole company. Paperclip then passes the tools to agents on every engine and keeps the token in
// its encrypted secrets. Each company is connected once: a connection you disable, change or remove stays that way.
import { and, eq } from "drizzle-orm";
import { companies, createDb, toolConnections } from "@paperclipai/db";
import { toolAccessService } from "/app/server/dist/services/tool-access.js";

const { GBRAIN_MCP_URL: link, GBRAIN_AGENT_TOKEN: token, DATABASE_URL } = process.env;
const NAME = "GBrain";
const log = (msg) => console.log(`[railway-gbrain] ${msg}`);
const actor = { actorType: "system", actorId: "railway-gbrain" };
const INSTRUCTIONS =
  "GBrain is the long-term memory shared by every agent in this company. Before you start a task, search it for what " +
  "is already known about the people, projects and systems involved. When you learn a lasting fact or make a decision " +
  "others will need, save it there with its source. Never save passwords, keys or tokens.";

const db = createDb(DATABASE_URL);
const svc = toolAccessService(db, {
  deploymentMode: process.env.PAPERCLIP_DEPLOYMENT_MODE,
  deploymentExposure: process.env.PAPERCLIP_DEPLOYMENT_EXPOSURE,
});

async function connect(company) {
  const [existing] = await db.select().from(toolConnections)
    .where(and(eq(toolConnections.companyId, company.id), eq(toolConnections.name, NAME)));
  if (existing && existing.status !== "draft") return;
  const result = await svc.connectGalleryApp(company.id, {
    ...(existing ? { resumeConnectionId: existing.id } : {}),
    link, name: NAME, authMode: "bearer", credentialValues: { "credentials.authorization": token },
    agentInstructions: { enabled: true, text: INSTRUCTIONS },
  }, actor);
  const ids = result.catalog.map((entry) => entry.id);
  if (!ids.length) throw new Error("GBrain listed no tools");
  // Install before finishing: finishing makes it active, and an active connection is never touched again.
  await svc.putConnectionInstalls(result.connectionId, { installs: [{ targetType: "company", targetId: company.id }] }, actor);
  await svc.finishGalleryAppConnection(company.id, result.connectionId, {
    enabledCatalogEntryIds: ids, askFirstCatalogEntryIds: [], access: "all_agents",
  }, actor);
  log(`connected GBrain to "${company.name}": ${ids.length} tools for all its agents`);
}

let failed = 0;
for (const company of await db.select({ id: companies.id, name: companies.name }).from(companies)) {
  try {
    await connect(company);
  } catch (err) {
    failed += 1;
    log(`could not connect GBrain to "${company.name}", trying again later: ${err instanceof Error ? err.message : String(err)}`);
  }
}
process.exit(failed ? 1 : 0);
