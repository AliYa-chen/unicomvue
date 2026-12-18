import { useCallback, useEffect, useRef, useState } from "react";
import {
  createScreenshotFilename,
  getScreenshotPixelRatio,
  waitForUsageLayout,
} from "@/features/dashboard/utils/screenshot";
import {
  createDownloadUrl,
  renderElementToBlob,
  revokeDownloadUrl,
  tryCopyPngBlob,
  tryCopyText,
} from "@/features/dashboard/utils/browserShare";
import { getErrorMessage } from "@/utils/errors";

const SCREENSHOT_TIMEOUT_MS = 20_000;

export function useScreenshotShare({ captureTarget, downloadLink, isDark, notify, updateStatus }) {
  const [isSharing, setIsSharing] = useState(false);
  const disposedRef = useRef(false);
  const pendingCaptureRef = useRef(null);
  const downloadUrlRef = useRef("");
  const downloadCleanupTimerRef = useRef(null);
  const notifyRef = useRef(notify);
  const updateStatusRef = useRef(updateStatus);

  notifyRef.current = notify;
  updateStatusRef.current = updateStatus;

  const releaseDownloadUrl = useCallback(() => {
    if (downloadCleanupTimerRef.current !== null) globalThis.clearTimeout(downloadCleanupTimerRef.current);
    downloadCleanupTimerRef.current = null;
    revokeDownloadUrl(downloadUrlRef.current);
    downloadUrlRef.current = "";
  }, []);

  const captureScreenshot = useCallback(async () => {
    const target = captureTarget.current;
    if (disposedRef.current || !target) return null;
    const summary = target.firstElementChild;
    await waitForUsageLayout(target);
    if (disposedRef.current || !summary?.isConnected || !target.clientWidth) return null;
    const blob = await renderElementToBlob(target, {
      backgroundColor: isDark ? "#18181b" : "#fafafa",
      cacheBust: true,
      // Keep border-radius explicit. WebKit can otherwise serialize it as a
      // "corner" shorthand that its SVG image renderer drops.
      includeStyleProperties: Array.from(getComputedStyle(document.documentElement))
        .filter((name) => !name.startsWith("corner-")),
      pixelRatio: getScreenshotPixelRatio(target),
    });
    // Switching accounts remounts the keyed summary. Don't export the previous account.
    return summary.isConnected ? blob : null;
  }, [captureTarget, isDark]);

  const shareScreenshot = useCallback(async () => {
    if (!captureTarget.current || disposedRef.current) return;
    if (pendingCaptureRef.current || isSharing) {
      notifyRef.current("上一张截图仍在处理中，请稍后重试", "error");
      return;
    }

    setIsSharing(true);
    const capture = captureScreenshot();
    pendingCaptureRef.current = capture;
    capture.then(
      () => { if (pendingCaptureRef.current === capture) pendingCaptureRef.current = null; },
      () => { if (pendingCaptureRef.current === capture) pendingCaptureRef.current = null; },
    );

    let timeoutId;
    try {
      const blob = await Promise.race([
        capture,
        new Promise((_, reject) => {
          timeoutId = globalThis.setTimeout(() => reject(new Error("截图生成超时，请稍后重试")), SCREENSHOT_TIMEOUT_MS);
        }),
      ]);
      if (disposedRef.current) return;
      if (!blob) throw new Error("截图生成失败");

      if (await tryCopyPngBlob(blob)) {
        if (!disposedRef.current) notifyRef.current("截图已复制到剪贴板");
        return;
      }

      releaseDownloadUrl();
      const url = createDownloadUrl(blob);
      downloadUrlRef.current = url;
      const anchor = downloadLink.current;
      if (anchor) {
        anchor.href = url;
        anchor.download = createScreenshotFilename();
        anchor.click();
      }
      downloadCleanupTimerRef.current = globalThis.setTimeout(releaseDownloadUrl, 1000);
      if (!disposedRef.current) notifyRef.current("图片剪贴板不可用，截图已下载", "download");
    } catch (error) {
      if (!disposedRef.current) notifyRef.current(getErrorMessage(error, "截图生成失败"), "error");
    } finally {
      if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
      setIsSharing(false);
    }
  }, [captureTarget, captureScreenshot, downloadLink, isSharing, releaseDownloadUrl]);

  const copyText = useCallback(async (value, label) => {
    if (!value) {
      notifyRef.current(`当前账号没有 ${label}，请先登录`, "error");
      return false;
    }
    if (!(await tryCopyText(value))) {
      if (!disposedRef.current) notifyRef.current(`浏览器未允许复制 ${label}`, "error");
      return false;
    }
    if (disposedRef.current) return false;
    updateStatusRef.current(`${label} 复制成功`, "ok");
    notifyRef.current(`${label} 已复制`);
    return true;
  }, []);

  useEffect(() => {
    disposedRef.current = false;
    return () => {
      disposedRef.current = true;
      if (pendingCaptureRef.current) pendingCaptureRef.current = null;
      releaseDownloadUrl();
    };
  }, [releaseDownloadUrl]);

  return { isSharing, shareScreenshot, copyText };
}
