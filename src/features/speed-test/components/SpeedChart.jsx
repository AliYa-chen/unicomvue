import { useId, useState } from "react";
import {
  BYTES_PER_MEGABIT,
  formatByteRate,
  formatSpeed,
} from "@/features/speed-test/domain/speedMetrics";
import {
  CHART_INSET,
  CHART_WIDTH,
  formatSampleTime,
  sampleAtPosition,
  sampleForKey,
} from "@/features/speed-test/domain/chart";

const CHART_TICK_INTERVALS = 4;
const CHART_TOP = 12;
const CHART_BOTTOM = 108;

// React Bits Activity Ribbon interaction adapted to the live speed samples.
// See public/licenses/react-bits.txt. Keep the sample itself selected as the
// rolling window advances, so its reading cannot silently change to another.
function useChartSelection(samples) {
  const [selected, setSelected] = useState(null);
  const index = samples.indexOf(selected);
  const current = index === -1 ? samples.length - 1 : index;
  const sample = samples[current];
  const point = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    setSelected(samples[sampleAtPosition((event.clientX - rect.left) / rect.width, samples.length)]);
  };
  const reset = () => setSelected(null);
  const reading = sample && {
    time: formatSampleTime(sample.time),
    rate: `${formatSpeed(sample.mbps)} Mbps`,
    bytes: formatByteRate(sample.mbps * BYTES_PER_MEGABIT),
  };
  return {
    index,
    reading: index === -1 ? null : reading,
    sliderProps: {
      role: "slider",
      tabIndex: 0,
      "aria-label": "测速曲线采样点",
      "aria-valuenow": current + 1,
      "aria-valuemin": 1,
      "aria-valuemax": samples.length,
      "aria-valuetext": reading && `${reading.time}，${reading.rate}，${reading.bytes}`,
      onKeyDown(event) {
        if (event.key === "Escape") return reset();
        const next = sampleForKey(event.key, current, samples.length);
        if (next === null) return;
        event.preventDefault();
        setSelected(samples[next]);
      },
      onPointerDown(event) {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.focus({ preventScroll: true });
        point(event);
      },
      onPointerMove(event) {
        if (event.pointerType === "mouse" || event.currentTarget.hasPointerCapture(event.pointerId)) point(event);
      },
      onPointerLeave(event) {
        if (event.pointerType === "mouse" && !event.currentTarget.hasPointerCapture(event.pointerId)) reset();
      },
      onLostPointerCapture(event) {
        if (event.pointerType === "mouse" && !event.currentTarget.matches(":hover")) reset();
      },
      onPointerCancel: reset,
      onFocus(event) {
        if (event.currentTarget.matches(":focus-visible")) setSelected(samples[current]);
      },
      onBlur: reset,
    },
  };
}

export default function SpeedChart({ currentMbps = 0, peakMbps = 0, samples = [], running = false }) {
  const id = useId().replaceAll(":", "");
  const gradientId = `speed-chart-fill-${id}`;
  const clipId = `speed-chart-selection-${id}`;
  const chartSamples = samples.slice(-60);
  const chartPeakMbps = Number.isFinite(peakMbps) && peakMbps > 0 ? peakMbps : 0;
  const hasChartData = chartPeakMbps > 0 && chartSamples.length > 1
    && chartSamples.some((sample) => Number.isFinite(sample.mbps) && sample.mbps > 0);
  const chartTicks = hasChartData
    ? Array.from({ length: CHART_TICK_INTERVALS + 1 }, (_, index) => {
      const ratio = index / CHART_TICK_INTERVALS;
      return {
        label: formatByteRate(chartPeakMbps * BYTES_PER_MEGABIT * (1 - ratio)),
        position: ((CHART_TOP + ratio * (CHART_BOTTOM - CHART_TOP)) / 120) * 100,
      };
    })
    : [{ label: "0 B/s", position: (CHART_BOTTOM / 120) * 100 }];
  const chartPoints = hasChartData
    ? chartSamples.map((sample, index) => {
      const mbps = Number.isFinite(sample.mbps) && sample.mbps > 0 ? sample.mbps : 0;
      const ratio = Math.min(1, mbps / chartPeakMbps);
      return {
        x: CHART_INSET + (index / (chartSamples.length - 1)) * (CHART_WIDTH - 2 * CHART_INSET),
        y: CHART_BOTTOM - ratio * (CHART_BOTTOM - CHART_TOP),
      };
    })
    : [];
  const chartLine = chartPoints.map((point, index) => (
    `${index ? "L" : "M"}${point.x.toFixed(1)},${point.y.toFixed(1)}`
  )).join(" ");
  const chartArea = chartPoints.length
    ? `${chartLine} L${chartPoints.at(-1).x.toFixed(1)},${CHART_BOTTOM} L${CHART_INSET},${CHART_BOTTOM} Z`
    : "";
  const chartAriaLabel = hasChartData
    ? `最近下载速度 ${formatSpeed(currentMbps)} Mbps，本次峰值 ${formatSpeed(chartPeakMbps)} Mbps`
    : "尚无测速数据，开始测速后显示最近下载速度曲线";
  const { index, reading, sliderProps } = useChartSelection(hasChartData ? chartSamples : []);
  const selected = chartPoints[index];

  return (
    <div className="speed-chart-wrap" data-reading={reading ? "" : undefined}>
      <div className="speed-chart-heading mb-2 flex items-center justify-between gap-2">
        <h2 className="shrink-0 text-sm font-semibold">测速曲线</h2>
        {reading ? (
          <div aria-hidden="true" className="flex items-baseline gap-2 text-xs whitespace-nowrap tabular-nums">
            <span className="text-zinc-600 dark:text-zinc-400">{reading.time}</span>
            <strong className="text-[var(--app-accent-700)] dark:text-[var(--app-accent-300)]">{reading.rate}</strong>
            <span className="speed-chart-bytes text-zinc-600 dark:text-zinc-400">{reading.bytes}</span>
          </div>
        ) : hasChartData && (
          <span className="speed-chart-hint text-xs text-zinc-500 dark:text-zinc-400">拖动查看速度</span>
        )}
      </div>
      <div className="speed-chart" role={hasChartData ? "group" : "img"} aria-label={chartAriaLabel}>
        <div className="speed-chart__axis" aria-hidden="true">
          {chartTicks.map((tick) => (
            <span key={tick.position} className="speed-chart__axis-label" style={{ "--tick-position": `${tick.position}%` }}>
              {tick.label}
            </span>
          ))}
        </div>
        <div className="speed-chart__plot" {...(hasChartData && sliderProps)}>
          <div className="speed-chart__grid" aria-hidden="true">
            {chartTicks.map((tick) => (
              <span key={tick.position} className="speed-chart__grid-line" style={{ "--tick-position": `${tick.position}%` }} />
            ))}
          </div>
          {hasChartData ? (
            <svg className="relative block h-full w-full" viewBox={`0 0 ${CHART_WIDTH} 120`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--app-accent-500)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--app-accent-500)" stopOpacity="0" />
                </linearGradient>
                {selected && <clipPath id={clipId}><rect width={selected.x} height="120" /></clipPath>}
              </defs>
              <g stroke="var(--app-accent-500)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
                {selected && <path d={chartLine} opacity="0.28" vectorEffect="non-scaling-stroke" />}
                <g clipPath={selected ? `url(#${clipId})` : undefined}>
                  <path d={chartArea} stroke="none" fill={`url(#${gradientId})`} />
                  <path d={chartLine} vectorEffect="non-scaling-stroke" />
                </g>
              </g>
            </svg>
          ) : (
            <div className="relative grid h-full place-items-center px-3 text-center text-xs text-zinc-500 dark:text-zinc-400">
              {running ? "正在等待速度样本…" : "开始后显示实时测速曲线"}
            </div>
          )}
          {selected && (
            <span
              aria-hidden="true"
              className="speed-chart__cursor"
              style={{ left: `${(selected.x / CHART_WIDTH) * 100}%`, "--sample-y": `${(selected.y / 120) * 100}%` }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
