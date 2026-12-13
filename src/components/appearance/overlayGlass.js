import { mergeProps } from "@ui-sdk/react/primitive";
import { COHESION } from "@/components/liquid-glass/engine";
import { MODAL_GLASS_PROPS } from "@/config/appearance";

let mountedOverlays = 0;
let pageCohesion;

// The kit joins buttons by screen position, even across an inert backdrop or
// an invisible toast header. Track mounted overlays through their exit animations.
export function isolateOverlayButtons(element) {
  if (!element) return;
  if (mountedOverlays === 0) {
    pageCohesion = COHESION.on;
    COHESION.on = false;
  }
  mountedOverlays += 1;
  return () => {
    mountedOverlays -= 1;
    if (mountedOverlays === 0) COHESION.on = pageCohesion;
  };
}

export function modalGlassProps(ref) {
  return mergeProps(MODAL_GLASS_PROPS, { ref: isolateOverlayButtons }, { ref });
}
