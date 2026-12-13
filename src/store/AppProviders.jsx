import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_THEME_MODE,
  APPEARANCE_STORAGE_KEYS,
  resolveTheme,
  SYSTEM_THEME_QUERY,
  THEME_MODES,
  THEME_MODE_VALUES,
} from "@/config/appearance";
import { UNICOM_STORAGE_KEYS } from "@/config/unicom";
import { createAccountStore, useAccountStore as useStoreSnapshot } from "@/store/accountStore";
import { getStorageItem, removeStorageItem, setStorageItem } from "@/utils/storage";

const AccountStoreContext = createContext(null);
const AppSettingsContext = createContext(null);

function readThemeMode() {
  const mode = getStorageItem(APPEARANCE_STORAGE_KEYS.theme, DEFAULT_THEME_MODE);
  return THEME_MODE_VALUES.includes(mode) ? mode : DEFAULT_THEME_MODE;
}

function readAutoRefresh() {
  return getStorageItem(UNICOM_STORAGE_KEYS.autoRefreshPreference, "true") !== "false";
}

export function AppProviders({ children }) {
  const [accountStore] = useState(() => createAccountStore());
  const [themeMode, setThemeMode] = useState(readThemeMode);
  const [systemDark, setSystemDark] = useState(() => globalThis.matchMedia?.(SYSTEM_THEME_QUERY)?.matches ?? false);
  const [autoRefresh, setAutoRefreshState] = useState(readAutoRefresh);

  useEffect(() => {
    accountStore.initializeAccounts();
    return () => accountStore.destroy();
  }, [accountStore]);

  useEffect(() => {
    removeStorageItem("unicom.appearance.accent");
  }, []);

  useEffect(() => {
    const query = globalThis.matchMedia?.(SYSTEM_THEME_QUERY);
    if (!query) return undefined;
    const handleChange = (event) => setSystemDark(event.matches);
    if (query.addEventListener) {
      query.addEventListener("change", handleChange);
      return () => query.removeEventListener("change", handleChange);
    }
    query.addListener?.(handleChange);
    return () => query.removeListener?.(handleChange);
  }, []);

  useEffect(() => {
    const syncStorage = (event) => {
      if (event.key === APPEARANCE_STORAGE_KEYS.theme) {
        setThemeMode(THEME_MODE_VALUES.includes(event.newValue) ? event.newValue : DEFAULT_THEME_MODE);
      } else if (event.key === UNICOM_STORAGE_KEYS.autoRefreshPreference) {
        setAutoRefreshState(event.newValue !== "false");
      }
    };
    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, []);

  const theme = resolveTheme(themeMode, systemDark);
  const isDark = theme === THEME_MODES.dark;

  // Commit the final backdrop before the glass and the view transition take their snapshots.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  }, [isDark, theme]);

  const setTheme = useCallback((mode) => {
    if (!THEME_MODE_VALUES.includes(mode)) return;
    setThemeMode(mode);
    setStorageItem(APPEARANCE_STORAGE_KEYS.theme, mode);
  }, []);

  const setAutoRefresh = useCallback((enabled) => {
    const value = Boolean(enabled);
    setAutoRefreshState(value);
    setStorageItem(UNICOM_STORAGE_KEYS.autoRefreshPreference, value ? "true" : "false");
    return value;
  }, []);

  const settings = useMemo(() => ({
    themeMode,
    isDark,
    setTheme,
    autoRefresh,
    setAutoRefresh,
  }), [themeMode, isDark, setTheme, autoRefresh, setAutoRefresh]);

  return (
    <AccountStoreContext.Provider value={accountStore}>
      <AppSettingsContext.Provider value={settings}>{children}</AppSettingsContext.Provider>
    </AccountStoreContext.Provider>
  );
}

export function useAccountStore() {
  const store = useContext(AccountStoreContext);
  if (!store) throw new Error("Account store provider is not available");
  return useStoreSnapshot(store);
}

export function useAppSettings() {
  const settings = useContext(AppSettingsContext);
  if (!settings) throw new Error("App settings provider is not available");
  return settings;
}
