// The Paperclip + GBrain template: notice companies that don't have GBrain yet and connect them.
// Loaded into the server process with --import, so there's no second process to pay memory for. It only asks the
// database; railway-gbrain.mjs does the connecting in a process of its own that ends after a few seconds.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { isMainThread } from "node:worker_threads";

const { DATABASE_URL, PORT = "3100" } = process.env;
const log = (msg) => console.log(`[railway-gbrain] ${msg}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms).unref());

const connectAll = () => new Promise((resolve) => {
  const child = spawn(process.execPath, ["--import", "./server/node_modules/tsx/dist/loader.mjs", "server/railway-gbrain.mjs"], { cwd: "/app", stdio: "inherit" });
  child.on("exit", (code) => resolve(code === 0));
  child.on("error", () => resolve(false));
});

async function main() {
  // The server applies migrations before it answers, so the tables exist once /api/health is up.
  while (!(await fetch(`http://127.0.0.1:${PORT}/api/health`).then((r) => r.ok).catch(() => false))) await sleep(2000);
  const postgres = createRequire("/app/packages/db/package.json")("postgres");
  const sql = postgres(DATABASE_URL, { max: 1, onnotice: () => {} });
  log("ready: new companies get GBrain as their shared memory");
  let failures = 0;
  for (;;) {
    let wait = 5000;
    try {
      // A draft is a connection that was started but not finished. Any other state, removed included, is left alone.
      const [{ n }] = await sql`select count(*)::int as n from companies c where not exists (
        select 1 from tool_connections t where t.company_id = c.id and t.name = 'GBrain' and t.status <> 'draft')`;
      if (n > 0) {
        failures = (await connectAll()) ? 0 : failures + 1;
        // GBrain may still be starting. Wait longer after each failure, up to 5 minutes.
        if (failures) wait = Math.min(300_000, 5000 * 2 ** failures);
      }
    } catch (err) {
      log(`could not check the companies: ${err instanceof Error ? err.message : String(err)}`);
      wait = 30_000;
    }
    await sleep(wait);
  }
}

// Only in the server itself, not in processes or threads it starts with the same flags. Never in the server's way.
if (isMainThread && DATABASE_URL && /server[\\/]dist(-runtime)?[\\/]index\.m?js$/.test(process.argv[1] || "")) {
  main().catch((err) => log(`stopped: ${err instanceof Error ? err.message : String(err)}`));
}
