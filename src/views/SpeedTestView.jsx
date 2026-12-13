import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Settings2, Square } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import NetworkStatusBar from "@/features/speed-test/components/NetworkStatusBar.jsx";
import SpeedChart from "@/features/speed-test/components/SpeedChart.jsx";
import SpeedGauge from "@/features/speed-test/components/SpeedGauge.jsx";
import SpeedSettingsDialog from "@/features/speed-test/components/SpeedSettingsDialog.jsx";
import ThemeSelector from "@/components/appearance/ThemeSelector.jsx";
import { useNetworkStatus } from "@/features/speed-test/hooks/useNetworkStatus";
import { useSpeedTest } from "@/features/speed-test/hooks/useSpeedTest";
import { formatBytes, formatElapsedTime, formatSpeed } from "@/features/speed-test/domain/speedMetrics";

export default function SpeedTestView({
  active = false,
  settingsOpen: controlledSettingsOpen,
  onSettingsOpenChange = () => {},
  themeMode = "system",
  onThemeChange = () => {},
}) {
  const settingsButtonRef = useRef(null);
  const [uncontrolledSettingsOpen, setUncontrolledSettingsOpen] = useState(false);
  const [customError, setCustomError] = useState("");
  const settingsOpen = controlledSettingsOpen ?? uncontrolledSettingsOpen;
  const setSettingsOpen = useCallback((next) => {
    if (controlledSettingsOpen === undefined) setUncontrolledSettingsOpen(next);
    onSettingsOpenChange(next);
  }, [controlledSettingsOpen, onSettingsOpenChange]);

  const network = useNetworkStatus();
  const speedTest = useSpeedTest();

  useEffect(() => {
    if (!active) setSettingsOpen(false);
  }, [active, setSettingsOpen]);

  useEffect(() => {
    if (settingsOpen) setCustomError("");
  }, [settingsOpen]);

  const openSettings = () => {
    setSettingsOpen(true);
    void speedTest.refreshNodeGroups();
  };

  function saveCustomNode(label, url) {
    const result = speedTest.addCustomNode(label, url);
    if (!result.ok) {
      setCustomError(result.error);
      return result;
    }
    setCustomError("");
    return result;
  }

  const phaseLabel = speedTest.phase === "starting"
    ? "正在连接"
    : speedTest.phase === "running"
      ? "持续测速中"
      : speedTest.phase === "stopped"
        ? "已手动停止"
        : speedTest.phase === "error"
          ? "无法开始测速"
          : "准备就绪";
  const actionLabel = speedTest.isRunning
    ? "停止测速"
    : speedTest.phase === "stopped" || speedTest.phase === "error"
      ? "重新开始"
      : "开始测速";

  return (
    <>
      <div
        className="speed-page text-zinc-900 dark:text-zinc-100"
        inert={settingsOpen || undefined}
        aria-hidden={settingsOpen ? "true" : undefined}
      >
        <header className="speed-header">
          <div className="min-w-0">
            <p className="page-heading__eyebrow">Continuous download</p>
            <h1 className="page-heading__title">跑满了吗</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden sm:block"><ThemeSelector compact themeMode={themeMode} onThemeChange={onThemeChange} /></div>
            <GlassButton
              asChild
              className="!size-10 !px-0"
              aria-label="打开测速设置"
              title="测速设置"
              onClick={openSettings}
            >
              <button ref={settingsButtonRef} type="button">
                <Settings2 size={18} aria-hidden="true" />
              </button>
            </GlassButton>
          </div>
        </header>

        <main className="speed-main">
          <section className="speed-core" aria-labelledby="live-speed-title">
            <SpeedGauge
              headingId="live-speed-title"
              speedMbps={speedTest.currentMbps}
              nodeLabel={speedTest.selectedNodeLabel}
              running={speedTest.isRunning}
              active={active}
            />
            <NetworkStatusBar
              className="speed-network-status"
              profile={network.profile}
              latencyMs={network.latencyMs}
              loading={network.loading}
              failed={network.failed}
              offline={network.offline}
              onRetry={network.refresh}
            />
            <SpeedChart
              currentMbps={speedTest.currentMbps}
              peakMbps={speedTest.peakMbps}
              samples={speedTest.samples}
              running={speedTest.isRunning}
            />
            <div className="speed-status">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="inline-flex min-w-0 items-center gap-2 font-medium text-zinc-700 dark:text-zinc-200">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${speedTest.isRunning
                      ? "animate-pulse bg-[#0a6cff]"
                      : "bg-zinc-300 dark:bg-zinc-600"}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{phaseLabel}</span>
                </span>
                <span className="shrink-0 tabular-nums text-zinc-500 dark:text-zinc-400">
                  {formatElapsedTime(speedTest.elapsedMs)}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800" aria-hidden="true">
                <div className={`speed-running-bar h-full rounded-full${speedTest.isRunning ? " is-running" : ""}`} />
              </div>
              {speedTest.connectionError && (
                <p className="mt-2 text-xs text-amber-700 dark:text-amber-300" role="status">{speedTest.connectionError}</p>
              )}
            </div>

            <dl className="speed-summary" aria-label="测速摘要">
              <div><dt>峰值</dt><dd>{formatSpeed(speedTest.peakMbps)} <small>Mbps</small></dd></div>
              <div><dt>已下载</dt><dd>{formatBytes(speedTest.totalBytes)}</dd></div>
              <div><dt>传输 / 配置</dt><dd>{speedTest.connectedThreads}/{speedTest.threadCount}</dd></div>
            </dl>

            <GlassButton
              className="speed-action"
              icon={speedTest.isRunning
                ? <Square size={15} fill="currentColor" aria-hidden="true" />
                : <Play size={17} fill="currentColor" aria-hidden="true" />}
              iconPosition="start"
              onClick={speedTest.isRunning ? speedTest.stop : speedTest.start}
            >{actionLabel}</GlassButton>
          </section>
        </main>
      </div>

      <SpeedSettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        active={active}
        selectedUrl={speedTest.selectedUrl}
        onSelectedUrlChange={speedTest.setSelectedUrl}
        nodeGroups={speedTest.nodeGroups}
        customNodes={speedTest.customNodes}
        nodeListLoading={speedTest.nodeListLoading}
        nodeListError={speedTest.nodeListError}
        onRefreshNodes={speedTest.refreshNodeGroups}
        threadCount={speedTest.threadCount}
        onThreadCountChange={speedTest.setThreadCount}
        customError={customError}
        onSaveCustomNode={saveCustomNode}
        onDeleteCustomNode={speedTest.removeCustomNode}
        returnFocusTarget={settingsButtonRef.current}
      />
    </>
  );
}
