// Paperclip decides once, while it starts, whether its runner (the default for new agents) works on this machine: it
// asks `getconf` for the C library version and gives up after one second. On a slow cold start the rest of the server
// loading at the same time uses up that second, and new agents quietly get the older engine until the next restart.
// Loading that one module first, before the server, gives the question the time it needs.
try {
  const { localPaperclipRunnerSupported, localAgentRunnerTarget } = await import("/app/server/dist/lib/agent-runner-platform.js");
  const t = localAgentRunnerTarget();
  console.log(`[railway-runner] Paperclip Runner ${localPaperclipRunnerSupported() ? "available" : "NOT available"} (${t.platform} ${t.architecture}, ${t.libc} ${t.glibcVersion || ""})`);
} catch (err) {
  console.log(`[railway-runner] skipped: ${err instanceof Error ? err.message : String(err)}`);
}
