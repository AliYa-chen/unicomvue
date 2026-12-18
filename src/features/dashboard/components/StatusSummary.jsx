import { useRef } from "react";
import { UserRound } from "lucide-react";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { followGlass } from "@/components/liquid-glass/glass-layer";
import SharedUsageDetails from "@/features/dashboard/components/SharedUsageDetails.jsx";

const PILL = "inline-flex shrink-0 items-center rounded-full bg-zinc-100 px-2.5 py-1 whitespace-nowrap text-zinc-600 sm:px-3 dark:bg-zinc-800 dark:text-zinc-300";
const SHARED_OPTICS = { borderAlpha: 0, refraction: 0, saturation: 1 };

export default function StatusSummary({
  currentAccountLabel,
  sharedUsage,
  statusText,
  statusKind,
  lastUpdatedAt,
  signedRate,
  qciLevel,
  hasLimitService,
}) {
  const rowRef = useRef(null);
  const dotClass = statusKind === "ok"
    ? "bg-emerald-500 shadow-emerald-500/50"
    : statusKind === "error" ? "bg-rose-500 shadow-rose-500/50" : "bg-zinc-400";
  const number = (
    <>
      <UserRound size={13} className="shrink-0" aria-hidden="true" />
      <span className="min-w-0 truncate">{currentAccountLabel}</span>
    </>
  );

  const row = (
    <div ref={rowRef} className="flex flex-wrap items-center gap-1.5 text-[11px] sm:gap-2 sm:text-xs">
      {sharedUsage ? (
        <GlassButton
          asChild
          size="sm"
          className="!items-center !gap-1 !rounded-full !px-2.5 !py-0 !text-xs hover:!no-underline [&>svg]:!mt-0 [&>svg]:text-blue-700 dark:[&>svg]:text-blue-300"
        >
          <GlassAccordionTrigger>
            <span className="inline-flex min-w-0 items-center gap-1.5 font-medium">
              {number}
              <span className="ml-0.5 shrink-0 border-l border-zinc-300 pl-2 text-blue-700 dark:border-white/20 dark:text-blue-300">
                {sharedUsage.cardCount} 张卡共享
              </span>
            </span>
          </GlassAccordionTrigger>
        </GlassButton>
      ) : currentAccountLabel && (
        <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-700 sm:px-3 lg:hidden dark:bg-blue-950/50 dark:text-blue-300">
          {number}
        </span>
      )}
      <span className={`${PILL} min-w-0 max-w-full gap-1.5 sm:gap-2`} role="status">
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`} aria-hidden="true" />
        <span className="truncate" title={statusText}>{statusText}</span>
      </span>
      <span className={`${PILL} !hidden sm:!inline-flex`}>
        上次刷新：<span className="font-medium text-zinc-800 dark:text-zinc-200">{lastUpdatedAt}</span>
      </span>
      <span className={PILL}>
        速率：<span className="font-medium text-zinc-800 dark:text-zinc-200">{signedRate}</span>
      </span>
      <span className={PILL}>
        QCI：<span className="font-medium text-zinc-800 dark:text-zinc-200">{qciLevel}</span>
      </span>
      {hasLimitService && (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 font-semibold whitespace-nowrap text-rose-700 sm:px-3 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300" title="检测到限速服务(50027)" aria-label="检测到限速服务(50027)">
          <span className="hidden h-1.5 w-1.5 rounded-full bg-rose-500 sm:block dark:bg-rose-400" />
          限速服务
        </span>
      )}
    </div>
  );

  if (!sharedUsage) return <div className="mt-2 sm:mt-3">{row}</div>;

  // Keep the page's other glass surfaces aligned as the spring pushes them down.
  const followUsageCards = () => {
    const dashboard = rowRef.current?.closest("main");
    if (dashboard) followGlass(dashboard);
  };

  return (
    <GlassAccordion
      variant="tiles"
      bounce
      blur={0}
      tint={0}
      optics={SHARED_OPTICS}
      className="mt-2 sm:mt-3"
      onValueChange={followUsageCards}
    >
      {/* Separate grid rows keep the trigger in its own space during closing overshoot. */}
      <GlassAccordionItem value="shared-usage" className="shared-usage-tile grid grid-cols-1 !px-0">
        {row}
        <GlassAccordionContent className="flow-root !pb-0 !text-zinc-900 dark:!text-zinc-100">
          <SharedUsageDetails usage={sharedUsage} onPackageChange={followUsageCards} />
        </GlassAccordionContent>
      </GlassAccordionItem>
    </GlassAccordion>
  );
}
