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

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss()],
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
