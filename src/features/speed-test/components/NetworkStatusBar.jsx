import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LoaderCircle, RefreshCw, WifiOff } from "lucide-react";

const MOBILE_MEDIA_QUERY = "(max-width: 480px)";
const BASE_FONT_SIZE_PX = 12;

export default function NetworkStatusBar({
  profile = {},
  latencyMs = null,
  loading = false,
  failed = false,
  offline = false,
  onRetry = () => {},
  className = "",
}) {
  const id = useId().replaceAll(":", "");
  const tooltipId = `network-ip-${id}`;
  const barRef = useRef(null);
  const contentRef = useRef(null);
  const fitFrame = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const latencyLabel = Number.isFinite(latencyMs) ? `${latencyMs}ms` : "— ms";
  const publicIpAvailable = !offline && Boolean(profile.publicIp);
  const publicIpLabel = offline
    ? "当前网络已断开"
    : profile.publicIp || (loading ? "正在获取…" : "暂未获取");
  const tooltipVisible = !dismissed && (hovered || focused || pinned);
  const latencyTone = offline || !Number.isFinite(latencyMs)
    ? "is-neutral"
    : latencyMs <= 50
      ? "is-good"
      : latencyMs <= 120
        ? "is-fair"
        : "is-poor";
  const primaryLabel = offline
    ? "当前网络已断开"
    : profile.locationLabel || (loading ? "正在识别当前网络…" : "网络信息暂不可用");
  const accessibleLabel = [
    offline ? "网络离线" : `网络延迟 ${latencyLabel}`,
    profile.locationLabel,
    profile.carrierLabel,
    profile.networkTypeLabel,
    profile.routeLabel,
  ].filter(Boolean).join("，");

  const closeTooltip = useCallback(() => {
    setPinned(false);
    setDismissed(true);
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    const content = contentRef.current;
    if (!bar || !content) return undefined;
    const fitMobileContent = () => {
      fitFrame.current = 0;
      if (!window.matchMedia(MOBILE_MEDIA_QUERY).matches) {
        content.style.removeProperty("--network-status-font-size");
        return;
      }
      content.style.setProperty("--network-status-font-size", `${BASE_FONT_SIZE_PX}px`);
      const styles = getComputedStyle(bar);
      const horizontalPadding = Number.parseFloat(styles.paddingLeft)
        + Number.parseFloat(styles.paddingRight);
      const availableWidth = Math.max(1, bar.clientWidth - horizontalPadding - 2);
      const naturalWidth = Math.max(1, content.scrollWidth);
      let fontSize = BASE_FONT_SIZE_PX * Math.min(1, availableWidth / naturalWidth);
      content.style.setProperty("--network-status-font-size", `${fontSize.toFixed(2)}px`);
      if (content.scrollWidth > availableWidth) {
        fontSize *= (availableWidth / content.scrollWidth) * 0.99;
        content.style.setProperty("--network-status-font-size", `${fontSize.toFixed(2)}px`);
      }
    };
    const scheduleFit = () => {
      if (fitFrame.current) cancelAnimationFrame(fitFrame.current);
      fitFrame.current = requestAnimationFrame(fitMobileContent);
    };
    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(scheduleFit)
      : null;
    resizeObserver?.observe(bar);
    const contentObserver = typeof MutationObserver !== "undefined"
      ? new MutationObserver(scheduleFit)
      : null;
    contentObserver?.observe(content, { childList: true, characterData: true, subtree: true });
    scheduleFit();
    return () => {
      resizeObserver?.disconnect();
      contentObserver?.disconnect();
      if (fitFrame.current) cancelAnimationFrame(fitFrame.current);
    };
  }, [profile, latencyMs, loading, offline, failed]);

  useEffect(() => {
    const isInsideBar = (target) => target instanceof Node && Boolean(barRef.current?.contains(target));
    const handlePointerDown = (event) => { if (!isInsideBar(event.target)) closeTooltip(); };
    const handleFocusIn = (event) => { if (!isInsideBar(event.target)) closeTooltip(); };
    const handleKeyDown = (event) => { if (event.key === "Escape" && tooltipVisible) closeTooltip(); };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeTooltip, tooltipVisible]);

  return (
    <div
      ref={barRef}
      className={`network-status-bar ${className}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "touch") return;
        setHovered(true);
        setDismissed(false);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "touch") return;
        setHovered(false);
        if (!focused && !pinned) setDismissed(false);
      }}
    >
      <div ref={contentRef} className="network-status-bar__content">
        <button
          type="button"
          className="network-status-bar__trigger"
          aria-label={`${accessibleLabel}，查看公网 IP`}
          aria-describedby={tooltipVisible ? tooltipId : undefined}
          aria-expanded={tooltipVisible}
          onClick={() => {
            if (pinned) {
              setPinned(false);
              setDismissed(true);
            } else {
              setPinned(true);
              setDismissed(false);
            }
          }}
          onFocus={() => { setFocused(true); setDismissed(false); }}
          onBlur={() => {
            setFocused(false);
            if (!hovered && !pinned) setDismissed(false);
          }}
        >
          <span className={`network-status-bar__latency ${latencyTone}`}>
            {loading ? <LoaderCircle size={13} className="animate-spin" aria-hidden="true" />
              : offline ? <WifiOff size={13} aria-hidden="true" />
                : <span className="tabular-nums">{latencyLabel}</span>}
          </span>
          <span className="network-status-bar__details">
            <span className="network-status-bar__location">{primaryLabel}</span>
            {profile.routeLabel && <span className="network-status-bar__route">{profile.routeLabel}</span>}
            {profile.carrierLabel && <span className="network-status-bar__meta">{profile.carrierLabel}</span>}
            {profile.networkTypeLabel && <span className="network-status-bar__meta">{profile.networkTypeLabel}</span>}
          </span>
        </button>
        {failed && (
          <button
            type="button"
            className="network-status-bar__retry"
            aria-label="重新获取网络状态"
            title="重新获取网络状态"
            onClick={onRetry}
          ><RefreshCw size={14} aria-hidden="true" /></button>
        )}
      </div>
      {tooltipVisible && (
        <div id={tooltipId} className="network-status-bar__tooltip" role="tooltip">
          <code
            className={`network-status-bar__tooltip-value${publicIpAvailable ? "" : " is-placeholder"}`}
            dir="ltr"
          >{publicIpLabel}</code>
        </div>
      )}
    </div>
  );
}
