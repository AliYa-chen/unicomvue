import { execFileSync } from "node:child_process";
import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

function readGitValue(args) {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

const BRANCH = readGitValue(["rev-parse", "--abbrev-ref", "HEAD"]);
const COMMIT = readGitValue(["rev-parse", "--short", "HEAD"]);

// The kit only exposes the OS motion query. Scope the app's equivalent to those
// reads in dev and production, leaving window.matchMedia and the registry intact.
const glassMotionPreference = {
  name: "glass-motion-preference",
  enforce: "pre",
  transform(source, id) {
    if (!id.includes("/src/components/liquid-glass/")) return;
    const code = source.replace(
      /(?:window\.)?\bmatchMedia\(['"]\(prefers-reduced-motion:\s*reduce\)['"]\)/g,
      "glassMotionQuery",
    );
    if (code === source) return;
    return `${code}\nimport { glassMotionQuery } from "@/components/appearance/motion.js";`;
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [glassMotionPreference, tailwindcss()],
  optimizeDeps: { include: ["html-to-image"] },
  esbuild: {
    jsx: "automatic",
  },
  define: {
    __APP_BRANCH__: JSON.stringify(BRANCH),
    __APP_COMMIT__: JSON.stringify(COMMIT),
  },
  resolve: {
    alias: {
      "@docs": fileURLToPath(new URL("./docs", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: "0.0.0.0",
  },
});
