# Liquid Glass adoption

The app uses React 19 and Tailwind CSS v4 with [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs/introduction.md). The 31 source files in `src/components/liquid-glass/` match the [official registry](https://liquidglass.onemorethink.dev/r/liquid-glass.json) at [revision eb79ea7](https://github.com/bilalgursen/liquid-glass/tree/eb79ea775ff7f099145a2731c4468dc756337fbf/src/components/liquid-glass). The [MIT notice](../public/licenses/liquid-glass.txt) ships with the site.

Import each component from its source file. Keep upstream files unmodified and apply app-specific settings through props and wrapper classes. Runtime dependencies `@ui-sdk/core` and `@ui-sdk/react` are pinned to `0.1.0-beta.13` and licensed under Apache-2.0.

## Component coverage

| Interaction | Official components |
| --- | --- |
| Navigation, theme, login method, shared categories, units and thread presets | `GlassTabs` |
| Usage summary, balances and preferences | `GlassCard`, `Switch` |
| Shared usage per phone number and per package | [`GlassAccordion`](https://liquidglass.onemorethink.dev/docs/accordion.md) |
| Refresh and screenshot toolbar | [`GlassButtonGroup`](https://liquidglass.onemorethink.dev/docs/button-group.md) |
| Card details and data unit conversion | [`GlassPopover`](https://liquidglass.onemorethink.dev/docs/popover.md), `GlassCounter` |
| Account actions, top-centred notifications and buttons | `GlassMenu`, [`GlassToaster`](https://liquidglass.onemorethink.dev/docs/toast.md), `GlassButton` |
| Login, privacy and speed settings | `GlassDialog`, `GlassInput`, `GlassActionButton` |
| Speed node and concurrent downloads | `GlassSelect`, `RangeSlider` |
| Manual theme changes | `sweepPage` |

## Backdrops and dialogs

The dashboard and settings pages use the upstream `GlassCard` directly over the responsive grid. They share `PAGE_GLASS_CARD_PROPS` from `src/config/appearance.js`. Zero blur and a 30% tint keep the grid visible through the glass. The cards use the library’s default rendering mode because the grid is static. The library handles the WebGL renderer and its fallback. The fixed navigation uses an opaque track in each theme, with a moving `GlassTabs` selection. It uses `data-glass-skip` to keep its labels out of the cards beneath it and out of exported images.

The dashboard keeps the refresh and screenshot group outside the exported area. The toaster uses `side="top"` and `align="center"`, including the toolkit’s safe-area offset. Card buttons and shared tabs get their icons from `usageKinds.js`. Detail panels fit the available viewport, with a scrollable inner surface for long names and short landscape screens. The popover measures the content against its rounded corners during the opening animation. Keeping 12 px of padding on the popover itself lets the content reach full size before the animation ends.

The account button uses `GlassButton asChild` with `GlassAccordionTrigger`. The `tiles` variant owns the height spring and respects reduced motion. Separate grid rows let the panel bounce closed without pushing the trigger into the card below. Card popovers and package accordions use the kit’s default tempo. Multiple packages can stay open at once. `followGlass` keeps the surrounding cards aligned while they move.

The usage area sets `data-glass-skip` so the backdrop cache cannot reflect earlier numbers into a moving panel. Screenshot capture waits for the selected tab to settle, expanded panels to release their inline height and closing panels to unmount. Export preserves explicit border radii for WebKit’s SVG renderer.

Each `GlassDialog` sets `closeOnOutsidePress={false}` and keeps its explicit close actions. A menu or select can dismiss independently. The pane uses `MODAL_GLASS_PROPS` with a solid tint. Controls inside the pane take their own snapshots, so `AppLayout` also marks the inactive page with `data-glass-skip` while any dialog is open. This keeps the gauge, page text and grid out of the fields. Speed settings use sections with dividers and a vertically scrolling body inside the pane.

The kit decides which buttons to join from their screen positions. Buttons on different layers can therefore cut into each other, even when the lower layer is inert. `src/components/appearance/overlayGlass.js` temporarily turns off the kit's `COHESION.on` setting while a dialog or stacked notification header is mounted. Use `modalGlassProps(ref)` on dialog content and `isolateOverlayButtons` as a ref on the mounted content of other floating layers with glass buttons. React removes the ref after the exit animation. The last overlay restores the original setting.

## Theme and sign-in transitions

`src/components/appearance/themeSweep.js` uses the [docs site's timing and palettes](https://github.com/bilalgursen/liquid-glass/blob/ce60ac1563d41a28db965233eeb793e6608b7774/src/site/theme.ts) with [`sweepPage`](https://liquidglass.onemorethink.dev/docs/sweep.md). A manual change gathers at the selected tab for 620 ms and reveals the new theme from the top. The library can decline the animation, including for reduced motion. The selected mode then applies immediately. System updates, cross-tab updates and changes between modes with the same resolved theme also apply directly. The app uses the kit's `glass-measure` event to refresh stationary controls after the backdrop changes.

The sign-in action uses the upstream `GlassActionButton` and `sweep` implementation. Its page turn runs only after the SMS login API returns credentials or Token mode's usage request succeeds. Rejected or cancelled login stays in the dialog. Token mode reuses the verified usage response for the dashboard's first render.

## Motion preferences

Settings → Appearance stores the site switch as `unicom.appearance.reduceMotion`. The switch and the operating system can each disable motion. The effective preference is reflected in `data-reduced-motion` on the document root so that portalled controls follow it too. The app stops the background renderers and removes transitions and CSS animations. Live measurements, progress values and keyboard controls continue to work.

The glass components keep JavaScript media queries for their springs, page turns, controls and number reels. A scoped Vite transform supplies the effective motion preference to those reads in development and production. The browser’s `matchMedia`, other queries and the checked-in upstream sources are unchanged. Run `pnpm test` when updating the kit to verify this integration.

## React Bits interactions

[Cursor Grid](https://reactbits.dev/animations/cursor-grid) inspired the local pointer glow and tap wave. The overlay draws just the nearby 11 × 11 cells on a 2D canvas, follows the existing grid spacing and stops after fading. It is skipped by glass snapshots and paused while a modal is open.

The speed chart adapts [Activity Ribbon](https://reactbits.dev/micro/activity-ribbon) to the existing SVG trace. It tracks the selected sample as new measurements arrive. Users can touch, drag, hover or use arrow keys, Home, End and Page Up/Down. Escape clears the selection. The [React Bits license](../public/licenses/react-bits.txt) ships with the site.

## Legacy renderer removal record

The supplied React library and its `RangeSlider` and `Switch` components replaced the app's original WebGL implementation. The five original files are available in [commit b6bb044](https://github.com/AliYa-chen/unicomvue/tree/b6bb04480d21edfc169fd71b0786137e069733f5/src). Their SHA-256 hashes match the values below.

| Removed legacy file | Original SHA-256 |
| --- | --- |
| `src/vendor/liquid-glass/liquid-glass.js` | `2405ee20ad8c89150d7053fed6b63fe63dc1b23c2f2b95af7b784a8a7b12737f` |
| `src/vendor/liquid-glass/loadLiquidGlass.js` | `ff0778e098576faa01b95702d961288745db92c450d2ee939f0e4d1b04dfa3f1` |
| `src/components/speed/LiquidGlassThreadSlider` (legacy) | `36eb1f3fd6502704d3bf8d6bef2ead2aacfe1572d8ed1dab99ac2f7ff1f91530` |
| `src/components/app/LiquidGlassToggle` (legacy) | `8438bf12b9ed11e084917692c464fdf2466ab158d7a410ee585d94b353c676bc` |
| `src/utils/liquidGlassWallpaper.js` | `b3f135f9542be82616002cc53f54fb055a13a53cb91a60c500e8145bd1279f4b` |
