import { useEffect, useMemo, useRef } from "react";
import {
  formatSpeed,
  mapSpeedToGaugeProgress,
  SPEED_GAUGE_SCALE,
} from "@/features/speed-test/domain/speedMetrics";

const GAUGE_CENTER = 100;
const GAUGE_RADIUS = 91;
const GAUGE_START_ANGLE = 135;
const GAUGE_SWEEP_ANGLE = 270;

function polarPoint(radius, angle) {
  const radians = angle * (Math.PI / 180);
  return {
    x: Number((GAUGE_CENTER + radius * Math.cos(radians)).toFixed(3)),
    y: Number((GAUGE_CENTER + radius * Math.sin(radians)).toFixed(3)),
  };
}

function createArcPath(sweepAngle) {
  const start = polarPoint(GAUGE_RADIUS, GAUGE_START_ANGLE);
  const end = polarPoint(GAUGE_RADIUS, GAUGE_START_ANGLE + sweepAngle);
  const largeArcFlag = sweepAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${GAUGE_RADIUS} ${GAUGE_RADIUS} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}

function uprightTangentRotation(angle) {
  let rotation = angle + 90;
  while (rotation > 90) rotation -= 180;
  while (rotation < -90) rotation += 180;
  return rotation;
}

const GAUGE_ARC_PATH = createArcPath(GAUGE_SWEEP_ANGLE);
const GAUGE_SCALE_TICKS = SPEED_GAUGE_SCALE.map((item, index) => {
  const ratio = index / (SPEED_GAUGE_SCALE.length - 1);
  const angle = GAUGE_START_ANGLE + ratio * GAUGE_SWEEP_ANGLE;
  return {
    ...item,
    markerStart: polarPoint(78, angle),
    markerEnd: polarPoint(84, angle),
    labelPoint: polarPoint(68, angle),
    rotation: uprightTangentRotation(angle),
  };
});

export default function SpeedGauge({
  speedMbps = 0,
  nodeLabel = "",
  running = false,
  headingId,
  active = true,
}) {
  const speedValueRef = useRef(null);
  const formattedSpeed = formatSpeed(speedMbps);
  const gaugeProgress = mapSpeedToGaugeProgress(speedMbps);
  const gaugeProgressPath = gaugeProgress > 0
    ? createArcPath(GAUGE_SWEEP_ANGLE * (gaugeProgress / 100))
    : "";
  const formattedLength = formattedSpeed.length;

  useEffect(() => {
    const element = speedValueRef.current;
    const container = element?.parentElement;
    if (!element || !container) return undefined;
    let frame = 0;
    const fit = () => {
      frame = 0;
      element.style.removeProperty("--speed-value-size");
      if (!container.clientWidth) return;
      const styles = getComputedStyle(element);
      const baseSize = Number.parseFloat(styles.fontSize);
      const horizontalPadding = Number.parseFloat(styles.paddingLeft)
        + Number.parseFloat(styles.paddingRight);
      const availableWidth = Math.max(1, container.clientWidth - horizontalPadding - 8);
      const naturalWidth = Math.max(1, element.getBoundingClientRect().width - horizontalPadding);
      if (naturalWidth <= availableWidth || !Number.isFinite(baseSize)) return;
      const fittedSize = baseSize * (availableWidth / naturalWidth) * 0.98;
      element.style.setProperty("--speed-value-size", `${Math.max(1, fittedSize)}px`);
    };
    const schedule = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(schedule)
      : null;
    observer?.observe(container);
    schedule();
    return () => {
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [formattedLength, active]);

  const tickNodes = useMemo(() => GAUGE_SCALE_TICKS.map((tick) => (
    <g key={tick.value}>
      <line
        className="speed-gauge__marker"
        x1={tick.markerStart.x}
        y1={tick.markerStart.y}
        x2={tick.markerEnd.x}
        y2={tick.markerEnd.y}
      />
      <text
        className="speed-gauge__label"
        x={tick.labelPoint.x}
        y={tick.labelPoint.y}
        transform={`rotate(${tick.rotation} ${tick.labelPoint.x} ${tick.labelPoint.y})`}
      >{tick.label}</text>
    </g>
  )), []);

  return (
    <div className={`speed-gauge${running ? " is-running" : ""}`}>
      <svg className="speed-gauge__scale" viewBox="0 0 200 200" aria-hidden="true">
        <path className="speed-gauge__track" d={GAUGE_ARC_PATH} />
        {gaugeProgressPath && <path className="speed-gauge__progress" d={gaugeProgressPath} />}
        {tickNodes}
      </svg>
      <span id={headingId} className="speed-gauge__caption" role="status" aria-live="polite">
        {nodeLabel}
      </span>
      <div className="speed-gauge__inner">
        <span ref={speedValueRef} className="speed-gauge__value px-3 tabular-nums font-semibold leading-none tracking-tight">
          {formattedSpeed}
        </span>
        <span className="mt-2 text-base font-semibold text-zinc-500 dark:text-zinc-400">Mbps</span>
      </div>
    </div>
  );
}
