import { useId } from "react";
import {
  BYTES_PER_MEGABIT,
  formatByteRate,
  formatSpeed,
} from "@/features/speed-test/domain/speedMetrics";

const CHART_TICK_INTERVALS = 4;
const CHART_TOP = 8;
const CHART_BOTTOM = 112;

export default function SpeedChart({ currentMbps = 0, peakMbps = 0, samples = [], running = false }) {
  const generatedId = useId().replaceAll(":", "");
  const gradientId = `speed-chart-fill-${generatedId}`;
  const chartSamples = samples.slice(-60);
  const chartPeakMbps = Number.isFinite(peakMbps) && peakMbps > 0 ? peakMbps : 0;
  const hasChartData = chartPeakMbps > 0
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
  const chartPoints = hasChartData && chartSamples.length >= 2
    ? chartSamples.map((sample, index) => {
      const mbps = Number.isFinite(sample.mbps) && sample.mbps > 0 ? sample.mbps : 0;
      const ratio = Math.min(1, mbps / chartPeakMbps);
      return {
        x: 8 + (index / (chartSamples.length - 1)) * 624,
        y: CHART_BOTTOM - ratio * (CHART_BOTTOM - CHART_TOP),
      };
    })
    : [];
  const chartLine = chartPoints.map((point, index) => (
    `${index ? "L" : "M"}${point.x.toFixed(1)},${point.y.toFixed(1)}`
  )).join(" ");
  const chartArea = chartPoints.length
    ? `${chartLine} L${chartPoints.at(-1).x.toFixed(1)},${CHART_BOTTOM} L8,${CHART_BOTTOM} Z`
    : "";
  const chartAriaLabel = hasChartData
    ? `最近下载速度 ${formatSpeed(currentMbps)} Mbps，本次峰值 ${formatSpeed(chartPeakMbps)} Mbps，纵轴最高 ${formatByteRate(chartPeakMbps * BYTES_PER_MEGABIT)}`
    : "尚无测速数据；开始测速后显示最近下载速度曲线";

  const gridLines = chartTicks.map((tick) => (
    <span
      key={tick.position}
      className="speed-chart__grid-line"
      style={{ "--tick-position": `${tick.position}%` }}
    />
  ));

  return (
    <div className="speed-chart-wrap">
      <div className="speed-chart-heading mb-2">
        <h2 className="text-sm font-semibold">测速曲线</h2>
      </div>
      <div className="speed-chart" role="img" aria-label={chartAriaLabel}>
        <div className="speed-chart__axis" aria-hidden="true">
          {chartTicks.map((tick) => (
            <span
              key={tick.position}
              className="speed-chart__axis-label"
              style={{ "--tick-position": `${tick.position}%` }}
            >{tick.label}</span>
          ))}
        </div>
        <div className="speed-chart__plot">
          <div className="speed-chart__grid" aria-hidden="true">{gridLines}</div>
          {chartPoints.length > 1 ? (
            <svg className="relative h-full w-full" viewBox="0 0 640 120" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--app-accent-500)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--app-accent-500)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={chartArea} fill={`url(#${gradientId})`} />
              <path
                d={chartLine}
                fill="none"
                stroke="var(--app-accent-500)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          ) : (
            <div className="relative grid h-full place-items-center px-3 text-center text-xs text-zinc-500 dark:text-zinc-400">
              {running ? "正在等待速度样本…" : "开始后显示实时测速曲线"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
