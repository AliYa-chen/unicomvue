import { useState } from "react";
import { X } from "lucide-react";
import { GlassCounter } from "@/components/liquid-glass/glass-counter";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@/components/liquid-glass/glass-popover";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { USAGE_KINDS } from "@/features/dashboard/config/usageKinds";
import { useAppSettings } from "@/store/AppProviders.jsx";

const PRECISION = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

function Amount({ amount, unit }) {
  if (amount === null) return "—";
  if (unit === "时分") {
    const minutes = Math.round(amount);
    return `${Math.floor(minutes / 60)} 小时 ${minutes % 60} 分`;
  }
  if (unit === "分钟" || unit === "条") return `${Math.round(amount)} ${unit}`;
  const value = unit === "GB" ? amount / 1024 : amount;
  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      {value > 0 && value < 0.01 ? "<0.01" : (
        <GlassCounter value={value} format={PRECISION} locales="zh-CN" follow />
      )}
      <span className="text-xs font-medium">{unit}</span>
    </span>
  );
}

export default function UsageDetails({ card }) {
  const { motionDisabled } = useAppSettings();
  const { icon: Icon, label, units } = USAGE_KINDS[card.kind];
  const title = card.kind === "flow" ? "流量包" : label;
  const { used, total, remain } = card.amounts;
  const [unit, setUnit] = useState(() =>
    card.kind === "flow" && Math.max(used, total, remain) < 1024 ? "MB" : units[0],
  );
  const description = card.kind === "flow"
    ? card.badges.map(({ text }) => text).join(" · ")
    : card.percent === null ? "暂无用量占比" : `剩余 ${(100 - card.percent).toFixed(2)}%`;

  return (
    <GlassPopover tempo="quick">
      <GlassPopoverTrigger
        aria-label={`查看${title}详情${card.kind === "flow" ? `：${card.title}` : ""}`}
        title={`查看${title}详情`}
        className="w-12 !px-0"
      >
        <Icon aria-hidden="true" />
      </GlassPopoverTrigger>
      <GlassPopoverContent over="edge" align="end" className="usage-details">
        <div className="usage-details__body">
          <div className="flex items-start justify-between gap-2">
            <GlassPopoverTitle className="min-w-0 self-center [overflow-wrap:anywhere]">
              {card.kind === "flow" ? card.title : `${label}详情`}
            </GlassPopoverTitle>
            <GlassPopoverClose aria-label={`关闭${title}详情`} className="w-10 !px-0">
              <X aria-hidden="true" />
            </GlassPopoverClose>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1">
            <GlassPopoverDescription className="!mt-0 !text-xs">
              {description}
            </GlassPopoverDescription>
            {units.length > 1 && (
              <GlassTabs
                aria-label={card.kind === "flow" ? "流量单位" : "通话时长单位"}
                options={units.map((value) => ({ value, label: value }))}
                size="sm"
                value={unit}
                onValueChange={setUnit}
              />
            )}
          </div>
          {/* Stop an in-flight digit roll if the system or a second tab disables motion. */}
          <dl key={String(motionDisabled)} className="grid gap-2 rounded-2xl bg-zinc-100/90 p-3 text-sm dark:bg-zinc-800/90">
            <div className="flex items-center justify-between gap-2 font-semibold">
              <dt>已用</dt>
              <dd><Amount amount={used} unit={unit} /></dd>
            </div>
            {!card.unlimited && (
              <div className="flex items-center justify-between gap-2">
                <dt>剩余</dt>
                <dd><Amount amount={remain} unit={unit} /></dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <dt>总量</dt>
              <dd>{card.unlimited ? "无限量" : <Amount amount={total} unit={unit} />}</dd>
            </div>
          </dl>
        </div>
      </GlassPopoverContent>
    </GlassPopover>
  );
}
