import { Camera, LoaderCircle, RefreshCw } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { PAGE_GLASS_CARD_PROPS } from "@/config/appearance";
import StatusSummary from "@/features/dashboard/components/StatusSummary.jsx";

export default function PackageSummaryCard({
  packageName,
  tokenButtonTitle,
  currentAccountLabel,
  sharedUsage,
  statusText,
  statusKind,
  lastUpdatedAt,
  signedRate,
  qciLevel,
  hasLimitService,
  isLoading,
  isSharing,
  canShare,
  onCopyToken,
  onRefresh,
  onShare,
}) {
  return (
    <section className="w-full min-w-0" aria-label="套餐概览">
      <GlassCard {...PAGE_GLASS_CARD_PROPS} className="w-full min-w-0 p-3 min-[360px]:p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="min-w-0 text-[clamp(0.75rem,4.2vw,1.125rem)] leading-tight font-semibold tracking-tight min-[400px]:text-xl sm:text-2xl">
              <button
                type="button"
                className="block max-w-full cursor-pointer touch-manipulation select-none text-left text-zinc-900 [overflow-wrap:anywhere] transition-opacity active:opacity-60 dark:text-zinc-100"
                title={tokenButtonTitle}
                aria-label="单击复制 onlin_token，双击复制 ecs_token"
                onClick={onCopyToken}
                onContextMenu={(event) => event.preventDefault()}
                onDragStart={(event) => event.preventDefault()}
              >
                {packageName || "余量 / 用量展示"}
              </button>
            </h1>
            <div className="mt-1 hidden text-xs text-zinc-500 min-[400px]:block dark:text-zinc-400">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">余量 / 用量</span>
              <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
              <span>单击复制 onlin_token · 双击复制 ecs_token</span>
            </div>
          </div>
          <div className="hidden shrink-0 flex-wrap items-center justify-end gap-2 sm:flex">
            <GlassButton
              size="md"
              className="!h-10 rounded-full !px-3"
              icon={<RefreshCw size={17} className={`shrink-0 ${isLoading ? "animate-spin" : ""}`} aria-hidden="true" />}
              iconPosition="start"
              disabled={isLoading}
              aria-label="刷新套餐余量"
              onClick={onRefresh}
            >
              <span className="hidden whitespace-nowrap sm:inline">刷新</span>
            </GlassButton>
            <GlassButton
              size="md"
              material="tinted"
              className="!h-10 rounded-full bg-[#0a6cff] !px-3 text-white sm:!px-4"
              icon={isSharing
                ? <LoaderCircle size={17} className="shrink-0 animate-spin" aria-hidden="true" />
                : <Camera size={17} className="shrink-0" aria-hidden="true" />}
              iconPosition="start"
              disabled={isSharing || !canShare}
              title="截图分享"
              aria-label="截图分享"
              onClick={onShare}
            >
              <span className="hidden whitespace-nowrap sm:inline">截图分享</span>
            </GlassButton>
          </div>
        </div>
        <StatusSummary
          currentAccountLabel={currentAccountLabel}
          sharedUsage={sharedUsage}
          statusText={statusText}
          statusKind={statusKind}
          lastUpdatedAt={lastUpdatedAt}
          signedRate={signedRate}
          qciLevel={qciLevel}
          hasLimitService={hasLimitService}
        />
      </GlassCard>
    </section>
  );
}
