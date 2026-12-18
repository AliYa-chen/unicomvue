export const THEME_MODES = Object.freeze({
  light: "light",
  system: "system",
  dark: "dark",
});

export const THEME_MODE_VALUES = Object.freeze(Object.values(THEME_MODES));
export const DEFAULT_THEME_MODE = THEME_MODES.system;
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";

export function resolveTheme(mode, systemDark = globalThis.matchMedia?.(SYSTEM_THEME_QUERY)?.matches) {
  if (mode !== THEME_MODES.system) return mode;
  return systemDark ? THEME_MODES.dark : THEME_MODES.light;
}

// Keep the page grid visible through cards, including its fine one-pixel lines.
export const PAGE_GLASS_CARD_PROPS = Object.freeze({ blur: 0, tint: 0.3 });

// Keep form controls and long text legible, including before the first glass frame.
export const MODAL_GLASS_PROPS = Object.freeze({
  tint: 1,
  optics: { dark: { tintColor: "#232326", borderAlpha: 0.32 } },
});

export const APPEARANCE_STORAGE_KEYS = Object.freeze({
  theme: "theme",
  reduceMotion: "unicom.appearance.reduceMotion",
});
