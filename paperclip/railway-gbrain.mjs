// The Paperclip + GBrain template (GBRAIN_MCP_URL + GBRAIN_AGENT_TOKEN): connect GBrain to every company, so all of
// its agents share one memory. Loaded into the server process with --import, so it uses the server's own modules and
// needs no second process.
//
// It does what an admin does under Apps: connect a remote MCP server, turn on its tools, install it for the whole
// company. Paperclip then passes the tools to agents on every engine and keeps the token in its encrypted secrets.
// Each company is connected once: a connection you disable, change or remove stays that way.
import { and, eq } from "drizzle-orm";
import { companies, createDb, toolConnections } from "@paperclipai/db";

const { GBRAIN_MCP_URL: link, GBRAIN_AGENT_TOKEN: token, DATABASE_URL, PORT = "3100" } = process.env;
const NAME = "GBrain";
const EVERY_MS = 5000;
const log = (msg) => console.log(`[railway-gbrain] ${msg}`);
const INSTRUCTIONS =
  "GBrain is the long-term memory shared by every agent in this company. Before you start a task, search it for what " +
  "is already known about the people, projects and systems involved. When you learn a lasting fact or make a decision " +
  "others will need, save it there with its source. Never save passwords, keys or tokens.";

const failures = new Map(); // company id -> failed attempts
const done = new Set();

async function connect(db, svc, company) {
  const actor = { actorType: "system", actorId: "railway-gbrain" };
  const [existing] = await db.select().from(toolConnections)
    .where(and(eq(toolConnections.companyId, company.id), eq(toolConnections.name, NAME)));
  // A draft is a connection this step started but didn't finish.
  if (existing && existing.status !== "draft") return;
  const result = await svc.connectGalleryApp(company.id, {
    ...(existing ? { resumeConnectionId: existing.id } : {}),
    link, name: NAME, authMode: "bearer", credentialValues: { "credentials.authorization": token },
    agentInstructions: { enabled: true, text: INSTRUCTIONS },
  }, actor);
  const ids = result.catalog.map((entry) => entry.id);
  if (!ids.length) throw new Error("GBrain listed no tools");
  await svc.finishGalleryAppConnection(company.id, result.connectionId, {
    enabledCatalogEntryIds: ids, askFirstCatalogEntryIds: [], access: "all_agents",
  }, actor);
  await svc.putConnectionInstalls(result.connectionId, { installs: [{ targetType: "company", targetId: company.id }] }, actor);
  log(`connected GBrain to "${company.name}": ${ids.length} tools for all its agents`);
}

async function main() {
  // The server applies migrations before it answers, so the tables exist once /api/health is up.
  while (!(await fetch(`http://127.0.0.1:${PORT}/api/health`).then((r) => r.ok).catch(() => false))) {
    await new Promise((r) => setTimeout(r, 2000));
  }
  const { toolAccessService } = await import("/app/server/dist/services/tool-access.js");
  const db = createDb(DATABASE_URL);
  const svc = toolAccessService(db, {
    deploymentMode: process.env.PAPERCLIP_DEPLOYMENT_MODE,
    deploymentExposure: process.env.PAPERCLIP_DEPLOYMENT_EXPOSURE,
  });
  log("ready: new companies get GBrain as their shared memory");
  for (;;) {
    try {
      for (const company of await db.select({ id: companies.id, name: companies.name }).from(companies)) {
        if (done.has(company.id)) continue;
        const failed = failures.get(company.id) || { count: 0, next: 0 };
        if (Date.now() < failed.next) continue;
        try {
          await connect(db, svc, company);
          done.add(company.id);
        } catch (err) {
          // GBrain may still be starting. Wait longer after each failure, up to 5 minutes.
          failed.count += 1;
          failed.next = Date.now() + Math.min(300_000, 5000 * 2 ** failed.count);
          failures.set(company.id, failed);
          log(`could not connect GBrain to "${company.name}" (attempt ${failed.count}): ${err instanceof Error ? err.message : String(err)}`);
        }
      }
    } catch (err) {
      log(`could not list companies: ${err instanceof Error ? err.message : String(err)}`);
    }
    await new Promise((r) => setTimeout(r, EVERY_MS).unref());
  }
}

// Never in the way of the server: errors are logged, not thrown.
if (link && token && DATABASE_URL) main().catch((err) => log(`stopped: ${err instanceof Error ? err.message : String(err)}`));
