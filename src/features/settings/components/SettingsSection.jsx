import { useId } from "react";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { PAGE_GLASS_CARD_PROPS } from "@/config/appearance";

export default function SettingsSection({ title, aside, children }) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId}>
      <GlassCard {...PAGE_GLASS_CARD_PROPS} className="p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 id={headingId} className="text-sm font-semibold">{title}</h3>
          {aside}
        </div>
        {children}
      </GlassCard>
    </section>
  );
}
