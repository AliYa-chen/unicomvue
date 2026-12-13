import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CAPTCHA_APP_ID,
  CAPTCHA_SCRIPT_SRC,
  SMS_COUNTDOWN_SECONDS,
} from "@/config/unicom";
import { isValidPhone, isValidToken } from "@/domain/accounts";
import {
  smsLoginCredentials,
  tokenLoginCredentials,
} from "@/features/auth/domain/loginCredentials";
import {
  loginWithSms,
  sendLoginCode,
  validateCaptcha,
} from "@/api/unicomApi";
import { ensureLoginIdentity } from "@/features/auth/services/loginIdentity";
import { getRecentPhone, saveRecentPhone } from "@/features/auth/services/loginPreferences";
import { createCaptchaScriptLoader } from "@/features/auth/services/captchaScript";
import { createAbortError, getErrorMessage } from "@/utils/errors";

/** React implementation of the existing abortable SMS/token login flow. */
export function useLoginFlow(open, { captchaScriptTimeoutMs } = {}) {
  const [mode, setModeState] = useState("sms");
  const [phone, setPhoneState] = useState("");
  const [code, setCodeState] = useState("");
  const [token, setTokenState] = useState("");
  const [message, setMessageState] = useState("");
  const [messageKind, setMessageKind] = useState("error");
  const [smsLoading, setSmsLoadingState] = useState(false);
  const [loginLoading, setLoginLoadingState] = useState(false);
  const [smsCountdown, setSmsCountdownState] = useState(0);
  const [captchaScriptRequested, setCaptchaScriptRequested] = useState(false);

  const modeRef = useRef(mode);
  const phoneRef = useRef(phone);
  const codeRef = useRef(code);
  const tokenRef = useRef(token);
  const openRef = useRef(open);
  const smsLoadingRef = useRef(smsLoading);
  const loginLoadingRef = useRef(loginLoading);
  const smsCountdownRef = useRef(smsCountdown);
  const disposedRef = useRef(false);
  const generationRef = useRef(0);
  const activeControllerRef = useRef(null);
  const countdownTimerRef = useRef(null);
  const captchaInstanceRef = useRef(null);
  const captchaFlowResolveRef = useRef(null);
  const captchaFlowRejectRef = useRef(null);
  const captchaScriptRef = useRef(null);
  const captchaOverlayRef = useRef(null);
  const captchaContainerRef = useRef(null);

  openRef.current = open;
  smsLoadingRef.current = smsLoading;
  loginLoadingRef.current = loginLoading;
  smsCountdownRef.current = smsCountdown;

  if (!captchaScriptRef.current) {
    captchaScriptRef.current = createCaptchaScriptLoader({
      timeoutMs: captchaScriptTimeoutMs,
      onRequestedChange: setCaptchaScriptRequested,
    });
  }
  const captchaScript = captchaScriptRef.current;

  const updateMode = useCallback((nextMode) => {
    modeRef.current = nextMode;
    setModeState(nextMode);
  }, []);
  const updatePhone = useCallback((value) => {
    const nextValue = String(value || "").trim();
    phoneRef.current = nextValue;
    setPhoneState(nextValue);
  }, []);
  const updateCode = useCallback((value) => {
    const nextValue = String(value || "").trim();
    codeRef.current = nextValue;
    setCodeState(nextValue);
  }, []);
  const updateToken = useCallback((value) => {
    const nextValue = String(value || "").trim();
    tokenRef.current = nextValue;
    setTokenState(nextValue);
  }, []);
  const updateSmsLoading = useCallback((value) => {
    smsLoadingRef.current = Boolean(value);
    setSmsLoadingState(Boolean(value));
  }, []);
  const updateLoginLoading = useCallback((value) => {
    loginLoadingRef.current = Boolean(value);
    setLoginLoadingState(Boolean(value));
  }, []);

  const setMessage = useCallback((nextMessage, kind = "error") => {
    setMessageState(String(nextMessage || ""));
    setMessageKind(kind);
  }, []);

  const phoneIsValid = useMemo(() => isValidPhone(phone), [phone]);
  const tokenIsValid = useMemo(() => isValidToken(token), [token]);

  const stopSmsCountdown = useCallback(() => {
    if (countdownTimerRef.current !== null) clearInterval(countdownTimerRef.current);
    countdownTimerRef.current = null;
    smsCountdownRef.current = 0;
    setSmsCountdownState(0);
  }, []);

  const startSmsCountdown = useCallback(() => {
    stopSmsCountdown();
    smsCountdownRef.current = SMS_COUNTDOWN_SECONDS;
    setSmsCountdownState(SMS_COUNTDOWN_SECONDS);
    countdownTimerRef.current = setInterval(() => {
      const nextValue = Math.max(0, smsCountdownRef.current - 1);
      smsCountdownRef.current = nextValue;
      setSmsCountdownState(nextValue);
      if (nextValue === 0) stopSmsCountdown();
    }, 1_000);
  }, [stopSmsCountdown]);

  const disposeCaptchaInstance = useCallback(() => {
    const instance = captchaInstanceRef.current;
    captchaInstanceRef.current = null;
    const overlay = captchaOverlayRef.current;
    const container = captchaContainerRef.current;
    if (overlay) overlay.hidden = true;
    if (container) container.hidden = true;
    if (!instance) {
      container?.replaceChildren();
      return;
    }

    try {
      if (typeof instance.destroy === "function") instance.destroy();
      else if (typeof instance.close === "function") instance.close();
    } catch {
      // Tencent Captcha versions expose different best-effort cleanup methods.
    } finally {
      // Embed mode renders into our dialog; clear stale iframe nodes before the next challenge.
      container?.replaceChildren();
    }
  }, []);

  const settleCaptchaFlow = useCallback((error, resultToken = "") => {
    const resolve = captchaFlowResolveRef.current;
    const reject = captchaFlowRejectRef.current;
    captchaFlowResolveRef.current = null;
    captchaFlowRejectRef.current = null;
    disposeCaptchaInstance();

    if (error) reject?.(error);
    else resolve?.(resultToken);
  }, [disposeCaptchaInstance]);

  const cancelPendingWork = useCallback(() => {
    generationRef.current += 1;
    activeControllerRef.current?.abort();
    activeControllerRef.current = null;
    settleCaptchaFlow(createAbortError("登录流程已取消"));
    captchaScript.cancel();
    updateSmsLoading(false);
    updateLoginLoading(false);
  }, [captchaScript, settleCaptchaFlow, updateLoginLoading, updateSmsLoading]);

  const beginRequest = useCallback(() => {
    cancelPendingWork();
    const controller = new AbortController();
    activeControllerRef.current = controller;
    return { controller, generation: generationRef.current };
  }, [cancelPendingWork]);

  const isCurrent = useCallback((context) => (
    !disposedRef.current
    && openRef.current
    && activeControllerRef.current === context.controller
    && generationRef.current === context.generation
    && !context.controller.signal.aborted
  ), []);

  const identitySnapshot = useCallback(() => {
    const { appId, deviceId } = ensureLoginIdentity();
    return Object.freeze({
      phone: String(phoneRef.current || "").trim(),
      appId,
      deviceId,
    });
  }, []);

  const snapshotIsCurrent = useCallback((snapshot, context) => (
    isCurrent(context) && snapshot.phone === String(phoneRef.current || "").trim()
  ), [isCurrent]);

  const runCaptcha = useCallback(async (mobile, initialSnapshot, context) => {
    await captchaScript.load();
    if (!snapshotIsCurrent(initialSnapshot, context)) {
      throw createAbortError("登录流程已取消");
    }
    if (typeof globalThis.TencentCaptcha !== "function") {
      throw new Error("验证码组件加载失败");
    }

    return new Promise((resolve, reject) => {
      captchaFlowResolveRef.current = resolve;
      captchaFlowRejectRef.current = reject;

      try {
        const overlay = captchaOverlayRef.current;
        const container = captchaContainerRef.current;
        if (!overlay || !container) throw new Error("安全验证容器尚未就绪，请重试");
        container.replaceChildren();
        overlay.hidden = false;
        container.hidden = false;
        captchaInstanceRef.current = new globalThis.TencentCaptcha(container, CAPTCHA_APP_ID, async (result) => {
          if (!snapshotIsCurrent(initialSnapshot, context)) {
            settleCaptchaFlow(createAbortError("登录流程已取消"));
            return;
          }

          if (result?.ret !== 0) {
            setMessage("已取消安全验证");
            settleCaptchaFlow(null, "");
            return;
          }

          setMessage("正在进行安全验证...", "ok");
          const snapshot = identitySnapshot();
          if (snapshot.phone !== initialSnapshot.phone) {
            settleCaptchaFlow(createAbortError("登录流程已取消"));
            return;
          }

          try {
            const validation = await validateCaptcha({
              ticket: result.ticket,
              randstr: result.randstr,
              mobile,
              phone: snapshot.phone,
              appId: snapshot.appId,
              deviceId: snapshot.deviceId,
            }, context.controller.signal);

            if (!snapshotIsCurrent(snapshot, context)) {
              settleCaptchaFlow(createAbortError("登录流程已取消"));
              return;
            }

            if (validation?.status === "success" && validation?.resultToken) {
              setMessage("安全验证通过，正在发送短信...", "ok");
              settleCaptchaFlow(null, String(validation.resultToken));
            } else {
              setMessage(validation?.msg || "安全验证未通过");
              settleCaptchaFlow(null, "");
            }
          } catch (error) {
            settleCaptchaFlow(error);
          }
        }, { type: "embed", userLanguage: "zh-cn" });
        captchaInstanceRef.current.show();
      } catch (error) {
        settleCaptchaFlow(error);
      }
    });
  }, [captchaScript, identitySnapshot, setMessage, settleCaptchaFlow, snapshotIsCurrent]);

  const sendCode = useCallback(async () => {
    if (
      !isValidPhone(phoneRef.current)
      || smsLoadingRef.current
      || loginLoadingRef.current
      || smsCountdownRef.current > 0
    ) {
      return false;
    }

    const context = beginRequest();
    updateSmsLoading(true);
    setMessage("");

    try {
      let resultToken = "";

      for (let attempt = 0; attempt < 2; attempt += 1) {
        const snapshot = identitySnapshot();
        saveRecentPhone(snapshot.phone);
        const result = await sendLoginCode({
          phone: snapshot.phone,
          appId: snapshot.appId,
          deviceId: snapshot.deviceId,
          resultToken,
        }, context.controller.signal);

        if (!snapshotIsCurrent(snapshot, context)) return false;
        if (result?.status === "success") {
          setMessage(result.msg || "验证码已发送，请查收", "ok");
          startSmsCountdown();
          return true;
        }

        if (result?.status !== "need_captcha" || resultToken) {
          setMessage(result?.msg || "发送失败");
          return false;
        }

        setMessage(result.msg || "需要安全验证");
        resultToken = await runCaptcha(result.mobile || "", snapshot, context);
        if (!resultToken || !isCurrent(context)) return false;
      }

      setMessage("发送失败");
      return false;
    } catch (error) {
      if (error?.name !== "AbortError" && isCurrent(context)) {
        setMessage(`请求发送出错: ${getErrorMessage(error, "发送失败")}`);
      }
      return false;
    } finally {
      if (isCurrent(context)) {
        activeControllerRef.current = null;
        updateSmsLoading(false);
      }
    }
  }, [beginRequest, identitySnapshot, isCurrent, runCaptcha, setMessage, snapshotIsCurrent, startSmsCountdown, updateSmsLoading]);

  const submitSmsLogin = useCallback(async () => {
    if (
      !isValidPhone(phoneRef.current)
      || !String(codeRef.current || "").trim()
      || loginLoadingRef.current
      || smsLoadingRef.current
    ) {
      return null;
    }

    const context = beginRequest();
    updateLoginLoading(true);

    try {
      const snapshot = identitySnapshot();
      saveRecentPhone(snapshot.phone);
      const result = await loginWithSms({
        phone: snapshot.phone,
        code: String(codeRef.current || "").trim(),
        appId: snapshot.appId,
        deviceId: snapshot.deviceId,
      }, context.controller.signal);

      if (!snapshotIsCurrent(snapshot, context)) return null;
      return smsLoginCredentials(result, snapshot.phone);
    } catch (error) {
      if (error?.name !== "AbortError" && isCurrent(context)) {
        setMessage(getErrorMessage(error, "登录失败"));
      }
      return null;
    } finally {
      if (isCurrent(context)) {
        activeControllerRef.current = null;
        updateLoginLoading(false);
      }
    }
  }, [beginRequest, identitySnapshot, isCurrent, setMessage, snapshotIsCurrent, updateLoginLoading]);

  const submitTokenLogin = useCallback(() => {
    const credentials = tokenLoginCredentials(tokenRef.current);
    if (!credentials) {
      setMessage("请输入有效的 ecs_token");
      return null;
    }
    return credentials;
  }, [setMessage]);

  const selectMode = useCallback((nextMode) => {
    const normalizedMode = nextMode === "token" ? "token" : "sms";
    if (normalizedMode === modeRef.current) return;
    cancelPendingWork();
    updateMode(normalizedMode);
    setMessage("");
  }, [cancelPendingWork, setMessage, updateMode]);

  const resetForOpen = useCallback(() => {
    cancelPendingWork();
    stopSmsCountdown();
    updateMode("sms");
    updatePhone(getRecentPhone());
    updateCode("");
    updateToken("");
    setMessage("");
    ensureLoginIdentity();
  }, [cancelPendingWork, setMessage, stopSmsCountdown, updateCode, updateMode, updatePhone, updateToken]);

  const deactivate = useCallback(() => {
    cancelPendingWork();
    stopSmsCountdown();
  }, [cancelPendingWork, stopSmsCountdown]);

  const onCaptchaScriptLoad = useCallback(() => captchaScript.onLoad(), [captchaScript]);
  const onCaptchaScriptError = useCallback(() => captchaScript.onError(), [captchaScript]);

  useEffect(() => {
    if (open) resetForOpen();
    else deactivate();
  }, [deactivate, open, resetForOpen]);

  useEffect(() => {
    disposedRef.current = false;
    return () => {
      disposedRef.current = true;
      deactivate();
    };
  }, [deactivate]);

  return {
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
    captchaScriptSrc: CAPTCHA_SCRIPT_SRC,
    phoneIsValid,
    tokenIsValid,
    setPhone: updatePhone,
    setCode: updateCode,
    setToken: updateToken,
    setMessage,
    selectMode,
    sendCode,
    submitSmsLogin,
    submitTokenLogin,
    onCaptchaScriptLoad,
    onCaptchaScriptError,
  };
}
