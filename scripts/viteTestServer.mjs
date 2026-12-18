import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "vite";

// A test server must not replace the dependency cache of a running dev server.
export async function createTestServer(context) {
  const cacheDir = await mkdtemp(join(tmpdir(), "unicom-vite-test-"));
  let server;
  context.after(async () => {
    await server?.close();
    await rm(cacheDir, { recursive: true, force: true });
  });
  server = await createServer({
    appType: "custom",
    cacheDir,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    logLevel: "error",
  });
  return server;
}
