import { ListFilter, MessageSquareText, PhoneCall } from "lucide-react";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { PAGE_GLASS_CARD_PROPS } from "@/config/appearance";

const BADGE_CLASS_BY_TONE = Object.freeze({
  neutral: "border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  positive: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  unlimited: "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-200",
});

export default function UsageCard({ card }) {
  const progressValue = card.unlimited
    ? 100
    : typeof card.percent === "number" && Number.isFinite(card.percent)
      ? Math.max(0, Math.min(100, card.percent))
      : null;
  const progressText = card.unlimited
    ? "无限量"
    : progressValue === null ? "—" : `${progressValue.toFixed(2)}%`;
  const Icon = card.kind === "voice" ? PhoneCall : card.kind === "sms" ? MessageSquareText : ListFilter;

  return (
    <article className="h-full min-w-0">
      <GlassCard {...PAGE_GLASS_CARD_PROPS} className="flex h-full min-w-0 flex-col p-4 min-[360px]:p-5">
        <div className="flex min-w-0 items-start justify-between gap-3 min-[360px]:gap-4">
          <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            <div className="min-w-0 truncate whitespace-nowrap text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {card.title} {card.subtitle || ""}
            </div>
            <div className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {card.mainValue}
            </div>
            <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{card.smallTotal || ""}</div>
            <div className={`mt-1 text-xs text-zinc-500 dark:text-zinc-400 ${card.hideCanUseLine ? "hidden min-[360px]:block min-[360px]:invisible" : ""}`}>
              {card.canUseText || ""}
            </div>
            {card.kind === "flow" && card.badges?.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {card.badges.map((badge) => (
                  <span
                    key={badge.key}
                    className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] whitespace-nowrap [overflow-wrap:normal] ${BADGE_CLASS_BY_TONE[badge.tone] || BADGE_CLASS_BY_TONE.neutral}`}
                  >
                    {badge.text}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="relative shrink-0">
            <div className="rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800">
              <Icon size={28} strokeWidth={1.5} className="text-zinc-600 dark:text-zinc-400" aria-hidden="true" />
            </div>
            {card.unlimited && (
              <div className="absolute -top-2 -right-2 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-zinc-900 px-2 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900" aria-label="无限量">
                ∞
              </div>
            )}
          </div>
        </div>
        <div className="mt-auto pt-5">
          <div className="mb-2 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>总量</span><span>{progressText}</span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
            role="progressbar"
            aria-label={`${card.title}用量`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressValue ?? undefined}
            aria-valuetext={progressText}
          >
            <div
              className={`h-full rounded-full ${card.unlimited ? "rainbow-bar" : "bg-zinc-900 dark:bg-zinc-100"}`}
              style={{ width: `${progressValue ?? 0}%` }}
            />
          </div>
        </div>
      </GlassCard>
    </article>
  );
}
