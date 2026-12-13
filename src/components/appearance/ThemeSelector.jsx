import { useMemo, useRef } from "react";
import { selectThemeWithSweep } from "@/components/appearance/themeSweep";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { THEME_MODES } from "@/config/appearance";

function icon(children) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const THEME_OPTIONS = [
  {
    value: THEME_MODES.light,
    label: "浅色",
    aria: "浅色主题",
    icon: icon([
      <circle key="sun" cx="12" cy="12" r="4" />,
      <path key="rays" d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.07 7.07-1.42-1.42M6.35 6.35 4.93 4.93m14.14 0-1.42 1.42M6.35 17.65l-1.42 1.42" />,
    ]),
  },
  {
    value: THEME_MODES.system,
    label: "系统",
    aria: "跟随系统主题",
    icon: icon([
      <rect key="screen" x="3" y="3" width="18" height="14" rx="2" />,
      <path key="stand" d="M8 21h8m-4-4v4" />,
    ]),
  },
  {
    value: THEME_MODES.dark,
    label: "深色",
    aria: "深色主题",
    icon: icon([
      <path key="moon" d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />,
    ]),
  },
];

export default function ThemeSelector({ themeMode, onThemeChange, compact = false }) {
  const groupRef = useRef(null);
  const options = useMemo(() => THEME_OPTIONS.map((option) => ({
    value: option.value,
    label: compact ? "" : option.label,
    icon: option.icon,
    "aria-label": option.aria,
  })), [compact]);

  function selectTheme(mode) {
    const index = options.findIndex((option) => option.value === mode);
    const control = groupRef.current?.querySelectorAll('[role="radio"]')[index];
    selectThemeWithSweep(control, mode, onThemeChange);
  }

  return (
    <div ref={groupRef} data-sweep-keep="" className={compact ? "w-fit" : "w-full"}>
      <GlassTabs
        aria-label="外观主题"
        size="md"
        value={themeMode}
        onValueChange={selectTheme}
        options={options}
        className={`rounded-full ${compact ? "" : "w-full justify-between"}`}
      />
    </div>
  );
}
