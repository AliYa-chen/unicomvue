import { clamp } from "../../../utils/number.js";

export const CHART_WIDTH = 640;
export const CHART_INSET = 32;

export function sampleAtPosition(relativeX, count) {
  const fraction = (relativeX * CHART_WIDTH - CHART_INSET) / (CHART_WIDTH - 2 * CHART_INSET);
  return clamp(Math.round(fraction * (count - 1)), 0, count - 1);
}

export function sampleForKey(key, current, count) {
  const page = Math.max(1, Math.floor(count / 10));
  switch (key) {
    case "Home": return 0;
    case "End": return count - 1;
    case "ArrowLeft":
    case "ArrowDown": return Math.max(0, current - 1);
    case "ArrowRight":
    case "ArrowUp": return Math.min(count - 1, current + 1);
    case "PageDown": return Math.max(0, current - page);
    case "PageUp": return Math.min(count - 1, current + page);
    default: return null;
  }
}

export function formatSampleTime(time) {
  const tenths = Number.isFinite(time) ? Math.max(0, Math.round(time / 100)) : 0;
  const minutes = String(Math.floor(tenths / 600)).padStart(2, "0");
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, "0");
  return `${minutes}:${seconds}.${tenths % 10}`;
}
