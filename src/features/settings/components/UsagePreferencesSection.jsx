import { Switch } from "@/components/liquid-glass/controls/Switch";
import SettingsSection from "@/features/settings/components/SettingsSection.jsx";

function PreferenceSwitch({ label, description, checked, onChange, isDark }) {
  return (
    <div className="settings-preference-row border-t border-zinc-200/70 pt-3 first:border-0 first:pt-0 dark:border-white/10">
      <Switch
        checked={checked}
        onChange={onChange}
        label={label}
        description={description}
        labelSide="left"
        size="md"
        theme={isDark ? "dark" : "light"}
      />
    </div>
  );
}

export default function UsagePreferencesSection({
  saveAccountsInBrowser,
  onSaveAccountsChange,
  autoRefresh,
  onAutoRefreshChange,
  isDark = false,
}) {
  return (
    <SettingsSection title="偏好">
      <div className="mt-3 space-y-3">
        <PreferenceSwitch
          checked={saveAccountsInBrowser}
          onChange={onSaveAccountsChange}
          isDark={isDark}
          label="在当前浏览器保存账号"
          description="关闭后清除已保存的 Token 和最近手机号；当前页面仍可继续使用。"
        />
        <PreferenceSwitch
          checked={autoRefresh}
          onChange={onAutoRefreshChange}
          isDark={isDark}
          label="每 30 秒自动刷新"
          description="关闭后仍可在余量页面手动刷新。"
        />
      </div>
    </SettingsSection>
  );
}
