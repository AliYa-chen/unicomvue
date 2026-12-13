import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LockKeyhole, X } from "lucide-react";
import ExternalScript from "@/features/auth/components/ExternalScript.jsx";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassActionButton } from "@/components/liquid-glass/glass-action-button";
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogIcon, GlassDialogTitle } from "@/components/liquid-glass/glass-dialog";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { modalGlassProps } from "@/components/appearance/overlayGlass";
import { createInputController } from "@ui-sdk/react/input";
import { fetchUsage } from "@/api/unicomApi";
import { useLoginFlow } from "@/features/auth/hooks/useLoginFlow";
import { assertSuccessfulUsage } from "@/features/dashboard/domain/usage";
import { getErrorMessage } from "@/utils/errors";

const DEFAULT_VIEWPORT = Object.freeze({ height: "100dvh" });
const LOGIN_ACTION_REJECTED = Symbol("login-action-rejected");
const LOGIN_SUCCESS_COLORS = ["#009646", "#35ba00", "#8ceb5a", "#c4ff78"];

export default function LoginDialog({
  open = false,
  onOpenChange,
  onOpenPrivacy,
  saveAccountsInBrowser = true,
  notice = "",
  canClose = false,
  isAddingAccount = false,
  returnFocusTarget = null,
  onAuthenticated,
  onLoginComplete,
}) {
  const titleId = useId();
  const phoneInputId = useId();
  const codeInputId = useId();
  const tokenInputId = useId();
  const closeButtonRef = useRef(null);
  const loginActionButtonRef = useRef(null);
  const dialogContentRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [phoneInputController] = useState(createInputController);
  const [codeInputController] = useState(createInputController);
  const [tokenInputController] = useState(createInputController);
  const privacyButtonRef = useRef(null);
  const previouslyFocusedElement = useRef(null);
  const wasOpen = useRef(false);
  const pendingCredentialsRef = useRef(null);
  const tokenValidationControllerRef = useRef(null);
  const focusInitialControlRef = useRef(null);
  const returnFocusTargetRef = useRef(returnFocusTarget);
  const [viewport, setViewport] = useState(DEFAULT_VIEWPORT);
  const [contentScrollable, setContentScrollable] = useState(false);

  const {
    mode,
    phone,
    code,
    token,
    message,
    messageKind,
    smsLoading,
    loginLoading,
    smsCountdown,
    captchaScriptRequested,
    captchaOverlayRef,
    captchaContainerRef,
    captchaScriptSrc,
    phoneIsValid,
    tokenIsValid,
    setPhone,
    setCode,
    setToken,
    setMessage,
    selectMode,
    sendCode,
    submitSmsLogin,
    submitTokenLogin,
    onCaptchaScriptLoad,
    onCaptchaScriptError,
  } = useLoginFlow(open);

  const focusFirstControl = useCallback(() => {
    if (canClose) closeButtonRef.current?.focus();
    else {
      const tabOption = dialogContentRef.current?.querySelector('[role="radiogroup"] [role="radio"]');
      if (tabOption instanceof HTMLElement) tabOption.focus();
      else dialogContentRef.current?.focus();
    }
  }, [canClose]);

  const focusInitialControl = useCallback(() => {
    const shouldFocusInput = typeof window !== "undefined"
      && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    if (shouldFocusInput) {
      const inputController = mode === "token" ? tokenInputController : phoneInputController;
      if (inputController) {
        inputController.focus();
        return;
      }
    }
    focusFirstControl();
  }, [focusFirstControl, mode, phoneInputController, tokenInputController]);
  focusInitialControlRef.current = focusInitialControl;
  returnFocusTargetRef.current = returnFocusTarget;

  const updateVisualViewport = useCallback(() => {
    if (typeof window === "undefined" || !window.visualViewport) {
      setViewport(DEFAULT_VIEWPORT);
      return;
    }
    const visualViewport = window.visualViewport;
    setViewport({
      height: `${Math.round(visualViewport.height)}px`,
    });
  }, []);

  useEffect(() => {
    if (!open) {
      setViewport(DEFAULT_VIEWPORT);
      return undefined;
    }

    const visualViewport = typeof window !== "undefined" ? window.visualViewport : null;
    if (!visualViewport) {
      updateVisualViewport();
      return undefined;
    }

    updateVisualViewport();
    visualViewport.addEventListener("resize", updateVisualViewport);
    visualViewport.addEventListener("scroll", updateVisualViewport);
    return () => {
      visualViewport.removeEventListener("resize", updateVisualViewport);
      visualViewport.removeEventListener("scroll", updateVisualViewport);
    };
  }, [open, updateVisualViewport]);

  useLayoutEffect(() => {
    if (!open) {
      setContentScrollable(false);
      return undefined;
    }

    const container = scrollContainerRef.current;
    if (!container) return undefined;

    let animationFrame = 0;
    const measure = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const current = scrollContainerRef.current;
        if (!current) return;
        setContentScrollable(current.scrollHeight > current.clientHeight + 1);
      });
    };

    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(container);
    if (container.firstElementChild) observer?.observe(container.firstElementChild);
    window.addEventListener("resize", measure);
    measure();

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [captchaScriptRequested, mode, message, open, viewport.height]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      previouslyFocusedElement.current = typeof HTMLElement !== "undefined"
        && document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      focusInitialControlRef.current?.();
      return;
    }

    if (!wasOpen.current) return;
    wasOpen.current = false;
    const preferredTarget = returnFocusTargetRef.current;
    const focusTarget = preferredTarget?.isConnected
      ? preferredTarget
      : previouslyFocusedElement.current;
    previouslyFocusedElement.current = null;
    if (focusTarget?.isConnected) focusTarget.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (open) setMessage(notice);
  }, [notice, open, setMessage]);

  const close = useCallback(() => {
    if (canClose) onOpenChange?.(false);
  }, [canClose, onOpenChange]);

  const handleDialogOpenChange = useCallback((nextOpen) => {
    if (nextOpen || canClose) onOpenChange?.(nextOpen);
  }, [canClose, onOpenChange]);

  const handleSelectMode = useCallback(async (nextMode) => {
    selectMode(nextMode);
    await Promise.resolve();
    if (!open) return;
    if (nextMode === "token") tokenInputController.focus();
    else phoneInputController.focus();
  }, [open, phoneInputController, selectMode, tokenInputController]);

  const handleRequestCode = useCallback(async () => {
    if (await sendCode() && open) codeInputController.focus();
  }, [codeInputController, open, sendCode]);

  const handleLoginAction = useCallback(async () => {
    pendingCredentialsRef.current = null;
    const credentials = mode === "token" ? submitTokenLogin() : await submitSmsLogin();
    if (!credentials) throw LOGIN_ACTION_REJECTED;

    let initialUsage = null;
    if (mode === "token") {
      const controller = new AbortController();
      tokenValidationControllerRef.current = controller;
      try {
        initialUsage = assertSuccessfulUsage(await fetchUsage(credentials.token, controller.signal));
      } catch (error) {
        if (error?.name !== "AbortError" && open) {
          setMessage(getErrorMessage(error, "Token 验证失败"));
        }
        throw LOGIN_ACTION_REJECTED;
      } finally {
        if (tokenValidationControllerRef.current === controller) tokenValidationControllerRef.current = null;
      }
    }

    if (!open) throw LOGIN_ACTION_REJECTED;
    pendingCredentialsRef.current = { credentials, initialUsage };
  }, [mode, open, setMessage, submitSmsLogin, submitTokenLogin]);

  const handleLoginActionError = useCallback((error) => {
    // The login hook already sets the specific reason in the dialog. Null means an aborted or
    // rejected login result, not a successful action for GlassActionButton to animate.
    if (error !== LOGIN_ACTION_REJECTED) setMessage(String(error?.message || "登录失败，请重试"));
  }, [setMessage]);

  const handleLoginSuccess = useCallback(() => {
    const result = pendingCredentialsRef.current;
    pendingCredentialsRef.current = null;
    if (!result?.credentials) return;
    const options = result.initialUsage ? { initialUsage: result.initialUsage } : undefined;
    (onAuthenticated || onLoginComplete)?.(result.credentials, options);
    onOpenChange?.(false);
  }, [onAuthenticated, onLoginComplete, onOpenChange]);

  useEffect(() => () => {
    tokenValidationControllerRef.current?.abort();
    tokenValidationControllerRef.current = null;
  }, [mode, open]);

  const smsButtonLabel = smsLoading
    ? "发送中..."
    : smsCountdown > 0
      ? `${smsCountdown}s`
      : "获取验证码";

  return createPortal((
    <GlassDialog
      open={open}
      onOpenChange={handleDialogOpenChange}
      dismissible={canClose}
      closeOnOutsidePress={false}
      modal
    >
      <GlassDialogContent
        {...modalGlassProps(dialogContentRef)}
        initialFocus="content"
        finalFocus="none"
        className="!w-[min(28rem,calc(100%-2rem))] !max-h-[calc(100dvh-2rem)] !gap-4"
        tabIndex={-1}
        style={{ maxHeight: `calc(${viewport.height} - 2rem)` }}
      >
        <div
          ref={scrollContainerRef}
          className={`max-h-[calc(100dvh-6rem)] min-h-0 min-w-0 overscroll-contain ${contentScrollable ? "overflow-x-hidden overflow-y-auto" : "overflow-visible"}`}
          style={{ maxHeight: `calc(${viewport.height} - 6rem)` }}
        >
          <div className="flex min-w-0 items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <GlassDialogIcon className="size-10 rounded-full">
                <LockKeyhole aria-hidden="true" />
              </GlassDialogIcon>
              <div className="min-w-0">
                <GlassDialogTitle id={titleId} className="text-lg tracking-tight">
                  {isAddingAccount ? "添加账号" : "登录联通账号"}
                </GlassDialogTitle>
                <GlassDialogDescription className="mt-1 text-xs">
                  {saveAccountsInBrowser ? "账号保存在当前浏览器" : "账号仅在本次页面会话中使用"}
                </GlassDialogDescription>
              </div>
            </div>
            {canClose ? (
              <button
                ref={closeButtonRef}
                type="button"
                className="relative z-[70] inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200/70 bg-white/70 text-neutral-600 shadow-sm transition-colors hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] dark:border-white/15 dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/15 dark:hover:text-white"
                aria-label="关闭登录窗口"
                title="关闭"
                onClick={close}
              >
                <X size={18} aria-hidden="true" />
              </button>
            ) : (
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-current/10">
                <LockKeyhole size={18} aria-hidden="true" />
              </span>
            )}
          </div>

          <div className="mt-4 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3">
            <GlassTabs
              value={mode}
              onValueChange={(nextMode) => void handleSelectMode(nextMode)}
              aria-label="登录方式"
              size="md"
              className="w-full"
              options={[
                { value: "sms", label: "手机验证" },
                { value: "token", label: "Token" },
              ]}
            />

            {mode === "sms" ? (
              <>
                <div className="min-w-0 space-y-1">
                  <label htmlFor={phoneInputId} className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">手机号</label>
                  <GlassInput
                    id={phoneInputId}
                    controller={phoneInputController}
                    value={phone}
                    onValueChange={setPhone}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={11}
                    size="md"
                    optics={{ shadow: 0 }}
                    className="w-full min-w-0 max-w-full"
                    inputClassName="text-base"
                    placeholder="11位手机号"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <label htmlFor={codeInputId} className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">短信验证码</label>
                  <div className="grid min-w-0 grid-cols-1 gap-2 min-[360px]:grid-cols-[minmax(0,1fr)_auto]">
                    <GlassInput
                      id={codeInputId}
                      controller={codeInputController}
                      value={code}
                      onValueChange={setCode}
                      onKeyDown={(event) => { if (event.key === "Enter") loginActionButtonRef.current?.click(); }}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      size="md"
                      optics={{ shadow: 0 }}
                      className="w-full min-w-0 max-w-full"
                      inputClassName="text-base"
                      placeholder="6位验证码"
                    />
                    <GlassButton
                      className="w-full min-[360px]:w-[116px]"
                      disabled={smsLoading || loginLoading || smsCountdown > 0 || !phoneIsValid}
                      onClick={() => void handleRequestCode()}
                    >
                      {smsButtonLabel}
                    </GlassButton>
                  </div>
                </div>

                <GlassActionButton
                  ref={loginActionButtonRef}
                  size="lg"
                  resetKey={`${open}:${mode}`}
                  material="tinted"
                  pendingLabel="正在登录"
                  successLabel="登录成功"
                  errorLabel="登录失败，点击重试"
                  onAction={handleLoginAction}
                  onActionError={handleLoginActionError}
                  sweep={{ from: "center", colors: LOGIN_SUCCESS_COLORS, change: handleLoginSuccess }}
                  className="mt-1 w-full bg-[#0a6cff] text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
                  disabled={smsLoading || !phoneIsValid || !code}
                >
                  立即登录
                </GlassActionButton>
              </>
            ) : (
              <>
                <div className="min-w-0 space-y-1">
                  <label htmlFor={tokenInputId} className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">ecs_token</label>
                  <GlassInput
                    id={tokenInputId}
                    controller={tokenInputController}
                    value={token}
                    onValueChange={setToken}
                    type="text"
                    size="md"
                    optics={{ shadow: 0 }}
                    className="w-full min-w-0 max-w-full"
                    inputClassName="text-base"
                    placeholder={saveAccountsInBrowser ? "粘贴你的 ecs_token（会保存在当前浏览器）" : "粘贴你的 ecs_token（本次会话使用）"}
                  />
                </div>
                <GlassActionButton
                  size="lg"
                  resetKey={`${open}:${mode}`}
                  material="tinted"
                  pendingLabel="正在登录"
                  successLabel="登录成功"
                  errorLabel="登录失败，点击重试"
                  onAction={handleLoginAction}
                  onActionError={handleLoginActionError}
                  sweep={{ from: "center", colors: LOGIN_SUCCESS_COLORS, change: handleLoginSuccess }}
                  className="mt-1 w-full bg-[#0a6cff] text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
                  disabled={smsLoading || !tokenIsValid}
                >
                  使用该 ecs_token 登录
                </GlassActionButton>
              </>
            )}

            {message && (
              <div
                className={`min-w-0 rounded-xl border px-3 py-2 text-xs break-words ${messageKind === "ok" ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400" : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-400"}`}
                role="status"
              >
                {message}
              </div>
            )}

            <div className="min-w-0 text-[11px] leading-relaxed text-neutral-500 [overflow-wrap:anywhere]">
              点击登录即表示您同意本工具获取您的 <span className="font-mono font-medium text-neutral-700 dark:text-neutral-200">ecs_token</span>，仅用于查询您本人联通账号信息。
              <button
                ref={privacyButtonRef}
                type="button"
                className="ml-1 font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white"
                onClick={() => onOpenPrivacy?.(privacyButtonRef.current)}
              >
                详细请看隐私协议
              </button>
            </div>
          </div>

          {captchaScriptRequested && (
            <ExternalScript
              src={captchaScriptSrc}
              onLoad={onCaptchaScriptLoad}
              onError={onCaptchaScriptError}
            />
          )}
        </div>
        <div
          ref={captchaOverlayRef}
          hidden
          role="dialog"
          aria-label="安全验证"
          className="absolute inset-0 z-[60] flex items-center justify-center rounded-[inherit] bg-black/35 p-3"
        >
          <div ref={captchaContainerRef} className="h-[230px] shrink-0" />
        </div>
      </GlassDialogContent>
    </GlassDialog>
  ), document.body);
}
