import SettingsSection from "@/features/settings/components/SettingsSection.jsx";
import ThemeSelector from "@/components/appearance/ThemeSelector.jsx";

export default function AppearanceSettingsSection({
  themeMode,
  onThemeChange,
}) {
  return (
    <SettingsSection title="外观">
      <p className="mt-3 mb-2 text-xs text-zinc-500 dark:text-zinc-400">显示主题</p>
      <ThemeSelector themeMode={themeMode} onThemeChange={onThemeChange} />
    </SettingsSection>
  );
}
