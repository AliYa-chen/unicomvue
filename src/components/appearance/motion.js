// The kit retains MediaQueryList objects for the lifetime of its WebGL engines.
// Read the effective preference on each check so changing it needs no remount.
export const glassMotionQuery = {
  get matches() {
    return globalThis.document?.documentElement.hasAttribute("data-reduced-motion") ?? false;
  },
};
