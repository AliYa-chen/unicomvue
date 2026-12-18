import assert from "node:assert/strict";
import test from "node:test";
import { waitForUsageLayout } from "../src/features/dashboard/utils/screenshot.js";

function panel(height, closing = false) {
  return { style: { height }, hasAttribute: (name) => name === "data-closed" && closing };
}

test("截图等待分类和分包切换完成，收起后不保留退出中的内容", async (context) => {
  let nextFrame;
  globalThis.requestAnimationFrame = (step) => { nextFrame = step; };
  context.after(() => { delete globalThis.requestAnimationFrame; });

  const sliding = { hasAttribute: (name) => name === "data-glass-moving" };
  for (const frames of [
    [[]],
    [[panel("")]],
    [[panel("252px")], [panel("534px")], [panel("")]],
    [[panel(""), panel("125px")], [panel(""), panel("")]],
    [[panel("235px", true)], [panel("0px", true)], [panel("", true)], []],
    [[panel(""), sliding], [panel(""), sliding], [panel("")]],
  ]) {
    let index = 0;
    const target = { isConnected: true, querySelectorAll: () => frames[index++] };
    nextFrame = null;
    const capture = waitForUsageLayout(target);
    while (nextFrame) {
      assert.ok(index < frames.length);
      const run = nextFrame;
      nextFrame = null;
      run();
      await Promise.resolve();
    }
    await capture;
    assert.equal(index, frames.length);
  }
});
