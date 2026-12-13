import { useEffect, useId, useState } from "react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { PAGE_GLASS_CARD_PROPS } from "@/config/appearance";
import UsageCard from "@/features/dashboard/components/UsageCard.jsx";

export default function UsageGrid({ cards, loaded }) {
  const [limitedFlowExpanded, setLimitedFlowExpanded] = useState(false);
  const headingId = useId();
  const cardsId = useId();
  const primaryUsageCards = [
    ...cards.filter((card) => card.kind !== "flow"),
    ...cards.filter((card) => card.kind === "flow" && card.unlimited),
  ];
  const limitedFlowCards = cards.filter((card) => card.kind === "flow" && !card.unlimited);
  const limitedFlowKey = limitedFlowCards.map((card) => card.id).join("|");

  useEffect(() => setLimitedFlowExpanded(false), [limitedFlowKey]);

  if (cards.length > 0) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {primaryUsageCards.map((card) => <UsageCard key={card.id} card={card} />)}
        {limitedFlowCards.length === 1 && <UsageCard card={limitedFlowCards[0]} />}
        {limitedFlowCards.length > 1 && (
          <section className="col-span-full" aria-labelledby={headingId}>
            <div className="mb-3 flex items-center justify-between">
              <h2 id={headingId} className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                其他流量包 ({limitedFlowCards.length})
              </h2>
              <GlassButton
                size="sm"
                className="rounded-full"
                aria-expanded={limitedFlowExpanded}
                aria-controls={cardsId}
                onClick={() => setLimitedFlowExpanded((expanded) => !expanded)}
              >
                {limitedFlowExpanded ? "收起" : "展开"}
              </GlassButton>
            </div>
            <div id={cardsId} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {(limitedFlowExpanded ? limitedFlowCards : limitedFlowCards.slice(0, 1)).map((card) => (
                <UsageCard key={card.id} card={card} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (loaded) {
    return (
      <GlassCard {...PAGE_GLASS_CARD_PROPS} className="p-8 text-center text-sm text-zinc-600 dark:text-zinc-400">
        暂无可展示的数据
      </GlassCard>
    );
  }
  return null;
}
