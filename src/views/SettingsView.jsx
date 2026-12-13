import AppearanceSettingsSection from "@/features/settings/components/AppearanceSettingsSection.jsx";
import SettingsAboutSection from "@/features/settings/components/SettingsAboutSection.jsx";
import UsagePreferencesSection from "@/features/settings/components/UsagePreferencesSection.jsx";
import { THEME_MODES } from "@/config/appearance";

export default function SettingsView({
  themeMode = THEME_MODES.system,
  onThemeChange = () => {},
  saveAccountsInBrowser = true,
  onSaveAccountsChange = () => {},
  autoRefresh = true,
  onAutoRefreshChange = () => {},
  isDark = false,
  onOpenPrivacy = () => {},
}) {
  return (
    <div className="settings-page text-zinc-900 dark:text-zinc-100">
      <header className="settings-header">
        <div className="min-w-0">
          <p className="m-0 text-[0.6875rem] font-semibold uppercase leading-4 tracking-[0.18em] text-[var(--app-accent-600)] dark:text-[var(--app-accent-300)]">
            Preferences
          </p>
          <h1 className="m-0 mt-0.5 text-xl font-semibold leading-7 tracking-tight sm:text-2xl sm:leading-8">设置</h1>
        </div>
      </header>

      <main className="settings-main">
        <UsagePreferencesSection
          saveAccountsInBrowser={saveAccountsInBrowser}
          onSaveAccountsChange={onSaveAccountsChange}
          autoRefresh={autoRefresh}
          onAutoRefreshChange={onAutoRefreshChange}
          isDark={isDark}
        />
        <AppearanceSettingsSection
          themeMode={themeMode}
          onThemeChange={onThemeChange}
        />
        <SettingsAboutSection onOpenPrivacy={onOpenPrivacy} />
      </main>
    </div>
  );
}
