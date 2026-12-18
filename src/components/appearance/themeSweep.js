import { flushSync } from "react-dom";
import { sweepFrom, sweepPage } from "@/components/liquid-glass/glass-sweep";
import { glassMotionQuery } from "@/components/appearance/motion";
import { resolveTheme } from "@/config/appearance";

// Band timing and palettes from the Liquid Glass docs site's src/site/theme.ts.
// Copyright (c) 2026 Bilal Abdullah Gürşen, MIT (public/licenses/liquid-glass.txt).
const THEME_TURN = {
  look: "band",
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
};

const PALETTES = {
  dark: {
    a: [0.6845, 0.4668, 0.5485],
    b: [0.3523, 0.3275, 0.4449],
    c: [0.5, 0.5, 0.5],
    d: [0.8777, 0.2144, 0.525],
  },
  light: {
    a: [0.2145, 0.5587, 0.8347],
    b: [0.258, 0.2285, 0.173],
    c: [0.5, 0.5, 0.5],
    d: [0.3511, 0.9302, 0.6401],
  },
};

export function selectThemeWithSweep(control, mode, onThemeChange) {
  const theme = resolveTheme(mode);
  const commit = () => onThemeChange(mode);
  if (!control || glassMotionQuery.matches || theme === document.documentElement.dataset.theme) {
    commit();
    return;
  }

  // Gather at the selected tab, then reveal the new theme from the top edge.
  const { at, keep, above } = sweepFrom(control, "center");
  const played = sweepPage({
    at, keep, above,
    from: "top",
    colors: null,
    tune: { ...THEME_TURN, palette: PALETTES[theme] },
    work: Promise.resolve(),
    change: () => flushSync(commit),
  });
  if (!played) commit();
}
