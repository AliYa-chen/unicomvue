import ThemeSelector from "@/components/appearance/ThemeSelector.jsx";
import PreferenceSwitch from "@/features/settings/components/PreferenceSwitch.jsx";
import SettingsSection from "@/features/settings/components/SettingsSection.jsx";
import { useAppSettings } from "@/store/AppProviders.jsx";

export default function AppearanceSettingsSection({ themeMode, onThemeChange }) {
  const { reduceMotion, setReduceMotion, systemReducedMotion, isDark } = useAppSettings();
  return (
    <SettingsSection title="外观">
      <p className="mt-3 mb-2 text-xs text-zinc-500 dark:text-zinc-400">显示主题</p>
      <div className="mb-4">
        <ThemeSelector themeMode={themeMode} onThemeChange={onThemeChange} />
      </div>
      <PreferenceSwitch
        label="减少动态效果"
        description={systemReducedMotion
          ? "系统已减少动态效果。开启后将始终停用动画。"
          : "停用动画和缓动。关闭时跟随系统。"}
        checked={reduceMotion}
        onChange={setReduceMotion}
        isDark={isDark}
      />
    </SettingsSection>
  );
}
