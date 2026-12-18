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
        className="main-tabs w-full [&_[role=radio]]:min-w-0 [&_[role=radio]]:flex-1 [&_[role=radio]]:px-0"
        highlightClassName="bg-white shadow-sm ring-1 ring-black/5 dark:bg-[#3a4351] dark:ring-white/10"
        onValueChange={onChange}
      />
    </nav>
  );
}
