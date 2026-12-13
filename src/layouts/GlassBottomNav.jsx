import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { APP_TABS } from "@/config/appNavigation";

const options = APP_TABS.map(({ value, label, icon }) => ({
  value,
  label,
  icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={icon} />
    </svg>
  ),
}));

export default function GlassBottomNav({ activeTab, onChange }) {
  return (
    <nav
      className="glass-bottom-nav"
      aria-label="主导航"
      data-glass-skip=""
    >
      <GlassTabs
        value={activeTab}
        options={options}
        aria-label="主导航"
        size="lg"
        className="w-full justify-between"
        onValueChange={onChange}
      />
    </nav>
  );
}
