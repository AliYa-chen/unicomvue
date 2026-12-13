import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { formatSharedFlow } from "@/features/dashboard/domain/sharedUsage";

const PACKAGE_OPTICS = { borderAlpha: 0.09, refraction: 0.15, dark: { borderAlpha: 0.14 } };

function MemberNumber({ member }) {
  return (
    <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5 tabular-nums">
      <span>{member.number}</span>
      {(member.primary || member.current) && (
        <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
          {member.primary ? "主卡" : "当前"}
        </span>
      )}
    </span>
  );
}

function MemberUsage({ member, totalUsed, largest }) {
  const share = totalUsed === null || member.used === null ? null : totalUsed ? member.used / totalUsed : 0;
  // Compare bar lengths to the highest usage. Percentages use the shared total.
  const width = largest && member.used ? (member.used / largest) * 100 : 0;
  return (
    <li>
      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
        <MemberNumber member={member} />
        <span className="shrink-0 tabular-nums">
          <span className="font-semibold">{formatSharedFlow(member.used)}</span>
          <span className="ml-1.5 inline-block min-w-[5.5ch] text-right text-zinc-500 dark:text-zinc-400">
            {share === null ? "—" : `${(share * 100).toFixed(1)}%`}
          </span>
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

function PackageUsage({ pack }) {
  const label = (
    <>
      <span className="min-w-0 [overflow-wrap:anywhere]">{pack.name}</span>
      <span className="shrink-0 tabular-nums text-zinc-600 dark:text-zinc-300">
        {formatSharedFlow(pack.used)} / {pack.unlimited ? "∞" : formatSharedFlow(pack.total)}
      </span>
    </>
  );
  const row = "flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs";
  if (!pack.members.length) return <div className={`${row} px-3 py-2.5`}>{label}</div>;
  return (
    <GlassAccordionItem value={pack.id} className="grid grid-cols-1 !px-3">
      <GlassAccordionTrigger className="!min-w-0 !items-center !gap-2 !font-medium hover:!no-underline [&>svg]:!mt-0">
        <span className={`${row} min-w-0 flex-1`}>{label}</span>
      </GlassAccordionTrigger>
      <GlassAccordionContent className="!text-zinc-900 dark:!text-zinc-100">
        <dl className="space-y-2 border-t border-zinc-200 pt-2.5 text-xs dark:border-white/10">
          {pack.members.map((member) => (
            <div key={member.id} className="flex items-center justify-between gap-2">
              <dt><MemberNumber member={member} /></dt>
              <dd className="shrink-0 font-medium tabular-nums">{formatSharedFlow(member.used)}</dd>
            </div>
          ))}
        </dl>
      </GlassAccordionContent>
    </GlassAccordionItem>
  );
}

export default function SharedUsageDetails({ usage, onPackageChange }) {
  const { members, totalUsed, packages } = usage;
  return (
    <section aria-label="流量分摊" className="mt-4 border-t border-zinc-200 pt-4 sm:mt-5 sm:pt-5 dark:border-white/10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold sm:text-base">流量分摊</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          合计已用 <strong className="ml-1 text-sm font-semibold tabular-nums text-zinc-900 sm:text-base dark:text-zinc-100">{formatSharedFlow(totalUsed)}</strong>
        </p>
      </div>
      <ul className="mt-4 space-y-3 sm:space-y-4">
        {members.map((member) => (
          <MemberUsage key={member.id} member={member} totalUsed={totalUsed} largest={members[0].used} />
        ))}
      </ul>
      {packages.length > 0 && (
        <div className="mt-5 border-t border-zinc-200 pt-3 dark:border-white/10">
          <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
            <h3 className="font-medium">共享流量包</h3>
            <span>已用 / 总量</span>
          </div>
          <GlassAccordion
            variant="tiles"
            tempo="quick"
            multiple
            blur={0}
            tint={0.16}
            optics={PACKAGE_OPTICS}
            className="mt-2"
            onValueChange={onPackageChange}
          >
            {packages.map((pack) => <PackageUsage key={pack.id} pack={pack} />)}
          </GlassAccordion>
        </div>
      )}
    </section>
  );
}
