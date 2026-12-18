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
  REDUCED_MOTION_QUERY,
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

function useMediaQuery(query) {
  const [media] = useState(() => globalThis.matchMedia?.(query));
  const [matches, setMatches] = useState(() => media?.matches ?? false);
  useEffect(() => {
    if (!media) return;
    const onChange = () => setMatches(media.matches);
    onChange();
    if (media.addEventListener) {
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    }
    media.addListener?.(onChange);
    return () => media.removeListener?.(onChange);
  }, [media]);
  return matches;
}

export function AppProviders({ children }) {
  const [accountStore] = useState(() => createAccountStore());
  const [themeMode, setThemeMode] = useState(readThemeMode);
  const systemDark = useMediaQuery(SYSTEM_THEME_QUERY);
  const systemReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const [reduceMotion, setReduceMotionState] = useState(
    () => getStorageItem(APPEARANCE_STORAGE_KEYS.reduceMotion) === "true",
  );
  const motionDisabled = reduceMotion || systemReducedMotion;
  const [autoRefresh, setAutoRefreshState] = useState(readAutoRefresh);

  useEffect(() => {
    accountStore.initializeAccounts();
    return () => accountStore.destroy();
  }, [accountStore]);

  useEffect(() => {
    removeStorageItem("unicom.appearance.accent");
  }, []);

  useEffect(() => {
    const syncStorage = (event) => {
      if (event.key === APPEARANCE_STORAGE_KEYS.theme) {
        setThemeMode(THEME_MODE_VALUES.includes(event.newValue) ? event.newValue : DEFAULT_THEME_MODE);
      } else if (event.key === APPEARANCE_STORAGE_KEYS.reduceMotion || event.key === null) {
        setReduceMotionState(event.newValue === "true");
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

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-reduced-motion", motionDisabled);
    if (motionDisabled) document.activeViewTransition?.skipTransition();
  }, [motionDisabled]);

  const setReduceMotion = useCallback((enabled) => {
    setReduceMotionState(enabled);
    setStorageItem(APPEARANCE_STORAGE_KEYS.reduceMotion, String(enabled));
  }, []);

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
    reduceMotion,
    setReduceMotion,
    motionDisabled,
    systemReducedMotion,
    autoRefresh,
    setAutoRefresh,
  }), [
    themeMode, isDark, setTheme, reduceMotion, setReduceMotion, motionDisabled,
    systemReducedMotion, autoRefresh, setAutoRefresh,
  ]);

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
