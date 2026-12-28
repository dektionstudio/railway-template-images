// Paperclip decides once, while it starts, whether its runner (the default for new agents) works on this machine. It
// asks `getconf GNU_LIBC_VERSION` and gives up after one second. While the server loads, that second often passes
// before the answer is read, and new agents then quietly get the older engine until the next restart.
// This is loaded before the server (--import): it reads the answer first and hands it over when Paperclip asks.
// Only that one question is answered here, once; every other command runs as usual.
import cp from "node:child_process";
import { syncBuiltinESMExports } from "node:module";
import { isMainThread } from "node:worker_threads";

const log = (msg) => console.log(`[railway-runner] ${msg}`);
if (isMainThread && process.platform === "linux" && /server[\\/]dist(-runtime)?[\\/]index\.m?js$/.test(process.argv[1] || "")) {
  try {
    const answer = cp.execFileSync("getconf", ["GNU_LIBC_VERSION"], { encoding: "utf8", timeout: 15_000 });
    const real = cp.execFile;
    const patched = function execFile(file, args, options, callback) {
      if (file !== "getconf" || args?.[0] !== "GNU_LIBC_VERSION" || typeof callback !== "function") return real.apply(this, arguments);
      cp.execFile = real;
      syncBuiltinESMExports();
      log(`Paperclip's platform check: ${answer.trim()}`);
      process.nextTick(callback, null, answer, "");
      return undefined;
    };
    // Keeps util.promisify(execFile) working.
    Object.defineProperties(patched, Object.getOwnPropertyDescriptors(real));
    cp.execFile = patched;
    syncBuiltinESMExports();
  } catch (err) {
    log(`skipped: ${err instanceof Error ? err.message : String(err)}`);
  }
}
