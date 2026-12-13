import assert from "node:assert/strict";
import test from "node:test";
import { createServer } from "vite";

test("通知、对话框和嵌套对话框全部卸载后才恢复按钮融合", async (context) => {
  const vite = await createServer({
    appType: "custom",
    server: { middlewareMode: true, hmr: false, watch: null },
    logLevel: "error",
  });
  context.after(() => vite.close());
  const { COHESION } = await vite.ssrLoadModule("/src/components/liquid-glass/engine.ts");
  const { isolateOverlayButtons, modalGlassProps } = await vite.ssrLoadModule("/src/components/appearance/overlayGlass.js");
  const previous = COHESION.on;
  context.after(() => { COHESION.on = previous; });

  for (const initial of [true, false]) {
    COHESION.on = initial;
    const pane = {};
    const focusRef = { current: null };
    const closeToast = isolateOverlayButtons({});
    assert.equal(COHESION.on, false);
    const closeLogin = modalGlassProps(focusRef).ref(pane);
    assert.equal(focusRef.current, pane);
    const closePrivacy = modalGlassProps().ref({});
    closeToast();
    closePrivacy();
    assert.equal(COHESION.on, false);
    closeLogin();
    assert.equal(focusRef.current, null);
    assert.equal(COHESION.on, initial);

    const closeSpeed = modalGlassProps().ref({});
    assert.equal(COHESION.on, false);
    closeSpeed();
    assert.equal(COHESION.on, initial);
  }
});
