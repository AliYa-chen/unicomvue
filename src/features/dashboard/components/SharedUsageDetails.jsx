import { useState } from "react";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { USAGE_KINDS } from "@/features/dashboard/config/usageKinds";
import { formatSharedAmount } from "@/features/dashboard/domain/sharedUsage";

const PACKAGE_OPTICS = { borderAlpha: 0.09, refraction: 0.15, dark: { borderAlpha: 0.14 } };

function MemberNumber({ member }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap tabular-nums">
      <span>{member.number}</span>
      {(member.primary || member.current) && (
        <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
          {member.primary ? "主卡" : "当前"}
        </span>
      )}
    </span>
  );
}

function MemberUsage({ kind, member, totalUsed, largest }) {
  const share = totalUsed === null || member.used === null ? null : totalUsed ? member.used / totalUsed : 0;
  // Compare bar lengths to the highest usage. Percentages use the shared total.
  const width = largest && member.used ? (member.used / largest) * 100 : 0;
  return (
    <li>
      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
        <MemberNumber member={member} />
        <span className="min-w-0 text-right tabular-nums [overflow-wrap:anywhere]">
          <span className="font-semibold">{member.used === null ? "未提供" : formatSharedAmount(kind, member.used)}</span>
          {share !== null && (
            <span className="ml-1.5 inline-block min-w-[5.5ch] text-right text-zinc-500 dark:text-zinc-400">
              {share > 0 && share < 0.001 ? "<0.1%" : `${(share * 100).toFixed(1)}%`}
            </span>
          )}
        </span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/10" aria-hidden="true">
        <div
          className={`h-full rounded-full ${member.primary ? "bg-[var(--app-accent-600)] dark:bg-[var(--app-accent-400)]" : "bg-zinc-400 dark:bg-zinc-500"}`}
          style={{ width: `${width}%`, minWidth: width ? 1 : 0 }}
        />
      </div>
    </li>
  );
}

function PackageUsage({ kind, pack }) {
  const label = (
    <>
      <span className="min-w-0 [overflow-wrap:anywhere]">{pack.name}</span>
      <span className="shrink-0 tabular-nums text-zinc-600 dark:text-zinc-300">
        {formatSharedAmount(kind, pack.used)} / {pack.unlimited ? "∞" : formatSharedAmount(kind, pack.total)}
      </span>
    </>
  );
  const row = "flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs";
  if (!pack.members.length) return <div className={`${row} px-3 py-2.5`}>{label}</div>;
  return (
    <GlassAccordionItem value={pack.id} className="shared-usage-tile grid grid-cols-1 !px-3">
      <GlassAccordionTrigger className="!min-w-0 !items-center !gap-2 !font-medium hover:!no-underline [&>svg]:!mt-0">
        <span className={`${row} min-w-0 flex-1`}>{label}</span>
      </GlassAccordionTrigger>
      <GlassAccordionContent className="!text-zinc-900 dark:!text-zinc-100">
        <dl className="space-y-2 border-t border-zinc-200 pt-2.5 text-xs dark:border-white/10">
          {pack.members.map((member) => (
            <div key={member.id} className="flex items-center justify-between gap-2">
              <dt><MemberNumber member={member} /></dt>
              <dd className="shrink-0 font-medium tabular-nums">{formatSharedAmount(kind, member.used)}</dd>
            </div>
          ))}
        </dl>
      </GlassAccordionContent>
    </GlassAccordionItem>
  );
}

const OPTIONS = Object.entries(USAGE_KINDS).map(([value, { label, icon: Icon }]) => ({
  value, label, icon: <Icon aria-hidden="true" />,
}));

function PlanUsage({ kind, label, plan }) {
  return (
    <div className="mt-3 rounded-2xl bg-zinc-100/80 p-4 text-sm dark:bg-white/5">
      {plan && (
        <dl className="mb-3 grid grid-cols-2 gap-3">
          <div>
            <dt className="text-xs text-zinc-600 dark:text-zinc-300">套餐已用</dt>
            <dd className="mt-1 text-base font-semibold tabular-nums">{formatSharedAmount(kind, plan.used)}</dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-600 dark:text-zinc-300">套餐剩余</dt>
            <dd className="mt-1 text-base font-semibold tabular-nums">{formatSharedAmount(kind, plan.remain)}</dd>
          </div>
        </dl>
      )}
      <p className="text-xs leading-5 text-zinc-600 dark:text-zinc-300">本次查询未提供各号码的{label}用量。</p>
    </div>
  );
}

export default function SharedUsageDetails({ usage, onPackageChange }) {
  const [kind, setKind] = useState(() => OPTIONS.find(({ value }) => usage.groups[value].breakdown).value);
  const { label } = USAGE_KINDS[kind];
  const { breakdown, plan } = usage.groups[kind];
  const { members = [], totalUsed, packages = [] } = breakdown ?? {};
  return (
    <section aria-label="共享用量" className="mt-4 border-t border-zinc-200 pt-4 sm:mt-5 sm:pt-5 dark:border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <GlassTabs
          aria-label="共享用量类型"
          options={OPTIONS}
          value={kind}
          className="w-full sm:w-auto [&_[role=radio]]:min-w-0 [&_[role=radio]]:flex-1 [&_[role=radio]]:px-1 sm:[&_[role=radio]]:px-4"
          onValueChange={(value) => {
            setKind(value);
            onPackageChange();
          }}
        />
        {breakdown && (
          <div className="flex w-full flex-wrap items-baseline justify-between gap-2 sm:w-auto sm:gap-4">
            <h2 className="text-sm font-semibold sm:text-base">{label}分摊</h2>
            {totalUsed != null && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                合计已用 <strong className="ml-1 text-sm font-semibold tabular-nums text-zinc-900 sm:text-base dark:text-zinc-100">{formatSharedAmount(kind, totalUsed)}</strong>
              </p>
            )}
          </div>
        )}
      </div>
      {!breakdown && <PlanUsage kind={kind} label={label} plan={plan} />}
      {members.length > 0 && (
        <ul className="mt-4 space-y-3 sm:space-y-4">
          {members.map((member) => (
            <MemberUsage key={member.id} kind={kind} member={member} totalUsed={totalUsed} largest={members[0].used} />
          ))}
        </ul>
      )}
      {totalUsed != null && members.length < usage.cardCount && (
        <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-300">合计和占比仅统计已返回的 {members.length} 张卡。</p>
      )}
      {breakdown && totalUsed == null && (
        <p className="mt-3 text-xs leading-5 text-zinc-600 dark:text-zinc-300">
          {members.length ? "部分号码未提供用量，暂不计算合计和占比。" : "无法确认分卡合计，请展开各包查看。"}
        </p>
      )}
      {packages.length > 0 && (
        <div className="mt-5 border-t border-zinc-200 pt-3 dark:border-white/10">
          <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
            <h3 className="font-medium">共享{label}包</h3>
            <span>已用 / 总量</span>
          </div>
          <GlassAccordion
            key={kind}
            variant="tiles"
            tempo="quick"
            multiple
            blur={0}
            tint={0.16}
            optics={PACKAGE_OPTICS}
            className="mt-2"
            onValueChange={onPackageChange}
          >
            {packages.map((pack) => <PackageUsage key={pack.id} kind={kind} pack={pack} />)}
          </GlassAccordion>
        </div>
      )}
    </section>
  );
}
