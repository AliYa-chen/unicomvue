import assert from "node:assert/strict";
import test from "node:test";
import { createTestServer } from "../scripts/viteTestServer.mjs";
import { glassMotionQuery } from "../src/components/appearance/motion.js";

test("已创建的玻璃组件能立即读取新的动态效果偏好", (t) => {
  const root = new Set();
  t.after(() => { delete globalThis.document; });
  globalThis.document = { documentElement: { hasAttribute: (key) => root.has(key) } };
  assert.equal(glassMotionQuery.matches, false);
  root.add("data-reduced-motion");
  assert.equal(glassMotionQuery.matches, true);
  root.clear();
  assert.equal(glassMotionQuery.matches, false);
});

test("仅玻璃库的动态效果查询接入站内偏好，主题和系统查询保留原行为", async (t) => {
  const vite = await createTestServer(t);
  const modules = [
    "engine.ts", "controls/glass/runtime.ts", "glass-lens.tsx", "glass-counter.tsx", "glass-accordion.tsx",
    "glass-input.tsx", "glass-sweep.ts", "glass-gather.ts",
  ];
  for (const name of modules) {
    const { code } = await vite.environments.ssr.transformRequest(`/src/components/liquid-glass/${name}`);
    assert.match(code, /glassMotionQuery/, name);
    assert.doesNotMatch(code, /matchMedia\(["']\(prefers-reduced-motion/, name);
    if (name === "engine.ts") assert.match(code, /window\.matchMedia\(["']\(prefers-color-scheme: dark\)/);
  }
  const { code } = await vite.environments.ssr.transformRequest("/src/store/AppProviders.jsx");
  assert.doesNotMatch(code, /glassMotionQuery/);
  assert.match(code, /globalThis\.matchMedia/);
});
