import assert from "node:assert/strict";
import test from "node:test";
import {
  CHART_INSET, CHART_WIDTH, formatSampleTime, sampleAtPosition, sampleForKey,
} from "../src/features/speed-test/domain/chart.js";

test("查读位置与绘图范围一致，拖出图表仍停在首末采样点", () => {
  for (const count of [2, 11, 60]) {
    assert.equal(sampleAtPosition(-0.05, count), 0);
    assert.equal(sampleAtPosition(1.1, count), count - 1);
    for (let index = 0; index < count; index++) {
      const x = CHART_INSET + index * (CHART_WIDTH - 2 * CHART_INSET) / (count - 1);
      assert.equal(sampleAtPosition(x / CHART_WIDTH, count), index);
    }
  }
});

test("方向键逐点查读，翻页和首末键不越界，其他按键保留默认行为", () => {
  assert.equal(sampleForKey("Home", 5, 60), 0);
  assert.equal(sampleForKey("End", 0, 60), 59);
  assert.equal(sampleForKey("ArrowLeft", 0, 60), 0);
  assert.equal(sampleForKey("ArrowRight", 59, 60), 59);
  assert.equal(sampleForKey("ArrowUp", 5, 60), 6);
  assert.equal(sampleForKey("ArrowDown", 5, 60), 4);
  assert.equal(sampleForKey("PageUp", 2, 60), 8);
  assert.equal(sampleForKey("PageDown", 1, 60), 0);
  assert.equal(sampleForKey("Tab", 4, 60), null);
});

test("采样读数来自实际经过时间，保留十分之一秒并正确跨分钟", () => {
  assert.equal(formatSampleTime(0), "00:00.0");
  assert.equal(formatSampleTime(499.7), "00:00.5");
  assert.equal(formatSampleTime(59967), "01:00.0");
  assert.equal(formatSampleTime(3721280), "62:01.3");
});
