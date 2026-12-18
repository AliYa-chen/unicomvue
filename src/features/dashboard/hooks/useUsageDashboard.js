import { useCallback, useEffect, useRef, useState } from "react";
import { UNICOM_REFRESH_INTERVAL_MS } from "@/config/unicom";
import { accountDisplayName } from "@/domain/accounts";
import { buildSharedOverview } from "@/features/dashboard/domain/sharedUsage";
import {
  buildCardsFromOcs,
  assertSuccessfulUsage,
  extractPackageName,
  formatQciNum,
  formatRateMbps,
} from "@/features/dashboard/domain/usage";
import { fetchBasicData, fetchQciData, fetchUsage } from "@/api/unicomApi";
import { getErrorMessage } from "@/utils/errors";

function getAccountFailure(data, status = 0) {
  if (data?.code === "BLACKLIST" || String(data?.raw ?? "") === "999997") {
    return {
      status: "账号被限制(黑名单)，请稍后重试",
      loginMessage: "您的账号被联通限制 (999997)",
      removeAccount: false,
    };
  }

  const upstreamTokenFailure = data?.code === "UPSTREAM_NON_JSON"
    && /99999[89]/.test(String(data?.raw || ""));
  if (data?.code === "TOKEN_EXPIRED" || status === 401 || upstreamTokenFailure) {
    return {
      status: "Token 已失效，请重新登录",
      loginMessage: "Token 已失效，账号已从本机移除",
      removeAccount: true,
    };
  }
  return null;
}

function nowLabel() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

const EMPTY_USAGE = Object.freeze({
  lastUpdatedAt: "—",
  signedRate: "—",
  qciLevel: "—",
  usageCards: [],
  sharedUsage: null,
  loadedAccountId: null,
  packageName: "",
  hasLimitService: false,
  hasLoaded: false,
});

const INITIAL = Object.freeze({
  ...EMPTY_USAGE,
  statusText: "准备中…",
  statusKind: "info",
  isLoading: false,
});

export function useUsageDashboard({ accountStore, autoRefresh, notify, onRequireLogin }) {
  const [state, setState] = useState(INITIAL);
  const stateRef = useRef(state);
  const accountStoreRef = useRef(accountStore);
  const activeRef = useRef(false);
  const autoRefreshRef = useRef(autoRefresh);
  const refreshTimerRef = useRef(null);
  const activeControllerRef = useRef(null);
  const generationRef = useRef(0);
  const refreshRef = useRef(() => {});
  const notifyRef = useRef(notify);
  const requireLoginRef = useRef(onRequireLogin);

  stateRef.current = state;
  accountStoreRef.current = accountStore;
  autoRefreshRef.current = autoRefresh;
  notifyRef.current = notify;
  requireLoginRef.current = onRequireLogin;

  const setStatus = useCallback((message, kind = "info") => {
    setState((current) => ({
      ...current,
      statusText: String(message || ""),
      statusKind: kind,
    }));
  }, []);

  const clearRefreshTimer = useCallback(() => {
    if (refreshTimerRef.current !== null) globalThis.clearTimeout(refreshTimerRef.current);
    refreshTimerRef.current = null;
  }, []);

  const resetDashboard = useCallback(() => {
    setState((current) => ({ ...current, ...EMPTY_USAGE }));
  }, []);

  const abortRefresh = useCallback(() => {
    generationRef.current += 1;
    activeControllerRef.current?.abort();
    activeControllerRef.current = null;
    setState((current) => ({ ...current, isLoading: false }));
  }, []);

  const scheduleRefresh = useCallback(() => {
    clearRefreshTimer();
    if (!activeRef.current || !autoRefreshRef.current) return;
    refreshTimerRef.current = globalThis.setTimeout(() => {
      refreshTimerRef.current = null;
      void refreshRef.current();
    }, UNICOM_REFRESH_INTERVAL_MS);
  }, [clearRefreshTimer]);

  const removeInvalidAccount = useCallback((failure) => {
    if (failure.removeAccount === false) {
      setStatus(failure.status, "error");
      notifyRef.current(failure.loginMessage || failure.status, "error");
      return false;
    }

    const removed = accountStoreRef.current.removeActiveAccount();
    resetDashboard();
    setStatus(failure.status, "error");
    const snapshot = accountStoreRef.current.getSnapshot();
    if (snapshot.hasAccounts) {
      if (removed) notifyRef.current(`${accountDisplayName(removed)} 已移除，正在切换账号`);
      return true;
    }

    requireLoginRef.current(failure.loginMessage || failure.status);
    return false;
  }, [resetDashboard, setStatus]);

  const refresh = useCallback(async ({ initialUsage = null } = {}) => {
    clearRefreshTimer();
    const { ecsToken: token, activeAccountId } = accountStoreRef.current.getSnapshot();
    if (!token) {
      setStatus("未登录", "info");
      return;
    }

    activeControllerRef.current?.abort();
    const controller = new AbortController();
    activeControllerRef.current = controller;
    const generation = ++generationRef.current;
    let refreshNextAccount = false;

    setState((current) => ({ ...current, isLoading: true }));
    setStatus("请求中…", "info");

    const isCurrentRequest = () => (
      !controller.signal.aborted
      && generation === generationRef.current
      && token === accountStoreRef.current.getSnapshot().ecsToken
    );

    try {
      const usage = initialUsage || await fetchUsage(token, controller.signal);
      if (!isCurrentRequest()) return;

      const usageFailure = getAccountFailure(usage);
      if (usageFailure) {
        refreshNextAccount = removeInvalidAccount(usageFailure);
        return;
      }
      assertSuccessfulUsage(usage);
      const nextPackageName = extractPackageName(usage);
      const usageCards = buildCardsFromOcs(usage);
      const sharedUsage = buildSharedOverview(usage, usageCards);
      setState((current) => ({
        ...current,
        packageName: nextPackageName,
        usageCards,
        sharedUsage,
        loadedAccountId: activeAccountId,
        hasLoaded: true,
        signedRate: "—",
        qciLevel: "—",
        hasLimitService: false,
      }));
      accountStoreRef.current.updateAccountPackageName(token, nextPackageName);

      const [basicResult, qciResult] = await Promise.allSettled([
        fetchBasicData(token, controller.signal),
        fetchQciData(token, controller.signal),
      ]);
      if (!isCurrentRequest()) return;

      for (const result of [basicResult, qciResult]) {
        const data = result.status === "fulfilled" ? result.value : result.reason?.data;
        const status = result.status === "rejected" ? result.reason?.status : 0;
        const failure = getAccountFailure(data, status);
        if (!failure) continue;
        refreshNextAccount = removeInvalidAccount(failure);
        return;
      }

      const basicData = basicResult.status === "fulfilled" ? basicResult.value : null;
      const qciData = qciResult.status === "fulfilled" ? qciResult.value : null;
      const basicAvailable = String(basicData?.code || "") === "0000";
      const qciAvailable = String(qciData?.code || "") === "0000";
      let basicIsLte = false;
      if (basicAvailable) {
        accountStoreRef.current.updateActiveAccountMobile(basicData?.mobile);
        if (typeof basicData.rate_mbps === "number" && basicData.rate_mbps > 0) {
          setState((current) => ({ ...current, signedRate: formatRateMbps(basicData.rate_mbps) }));
        } else if (basicData.rate_is_lte === true) {
          setState((current) => ({ ...current, signedRate: "LTE" }));
        } else {
          setState((current) => ({ ...current, signedRate: "—" }));
        }
        basicIsLte = basicData.rate_is_lte === true;
      }
      if (qciAvailable) {
        const nextRate = basicIsLte && typeof qciData.max_net_mbps === "number" && qciData.max_net_mbps > 0
          ? formatRateMbps(qciData.max_net_mbps)
          : undefined;
        setState((current) => ({
          ...current,
          qciLevel: formatQciNum(qciData.qci_num),
          hasLimitService: qciData.has_limit_service === true,
          ...(nextRate ? { signedRate: nextRate } : {}),
        }));
      }

      setState((current) => ({ ...current, lastUpdatedAt: nowLabel() }));
      if (basicAvailable && qciAvailable) setStatus("已刷新", "ok");
      else setStatus("余量已刷新，网络信息不完整", "info");
    } catch (error) {
      if (error?.name === "AbortError" || !isCurrentRequest()) return;
      const failure = getAccountFailure(error?.data, error?.status);
      if (failure) refreshNextAccount = removeInvalidAccount(failure);
      else setStatus(getErrorMessage(error, "查询失败"), "error");
    } finally {
      if (generation === generationRef.current) {
        activeControllerRef.current = null;
        setState((current) => ({ ...current, isLoading: false }));
        if (refreshNextAccount && activeRef.current) void refreshRef.current();
        else scheduleRefresh();
      }
    }
  }, [clearRefreshTimer, removeInvalidAccount, scheduleRefresh, setStatus]);

  refreshRef.current = refresh;

  const selectAccount = useCallback((accountId) => {
    if (accountId === accountStoreRef.current.getSnapshot().activeAccountId) return false;
    if (!accountStoreRef.current.selectAccount(accountId)) return false;
    abortRefresh();
    resetDashboard();
    setStatus("正在切换账号…", "info");
    void refreshRef.current();
    return true;
  }, [abortRefresh, resetDashboard, setStatus]);

  const removeCurrentAccount = useCallback(() => {
    const removed = accountStoreRef.current.removeActiveAccount();
    if (!removed) return null;
    abortRefresh();
    resetDashboard();
    if (accountStoreRef.current.getSnapshot().hasAccounts) {
      setStatus("已切换账号", "info");
      notifyRef.current(`${accountDisplayName(removed)} 已从本机移除`);
      void refreshRef.current();
    } else {
      setStatus("未登录", "info");
      notifyRef.current("账号已从本机移除");
      requireLoginRef.current("");
    }
    return removed;
  }, [abortRefresh, resetDashboard, setStatus]);

  const startAutoRefresh = useCallback(() => {
    activeRef.current = true;
    const account = accountStoreRef.current.getSnapshot();
    if (!account.ecsToken) {
      setStatus("未登录", "info");
      return;
    }
    if (!autoRefreshRef.current && stateRef.current.loadedAccountId === account.activeAccountId) return;
    void refreshRef.current();
  }, [setStatus]);

  const stopAutoRefresh = useCallback(() => {
    activeRef.current = false;
    clearRefreshTimer();
    abortRefresh();
  }, [abortRefresh, clearRefreshTimer]);

  useEffect(() => {
    if (autoRefreshRef.current) setStatus("自动刷新已开启", "info");
    else setStatus("自动刷新已关闭", "info");
    scheduleRefresh();
  }, [autoRefresh, scheduleRefresh, setStatus]);

  useEffect(() => {
    if (activeRef.current) startAutoRefresh();
  }, [accountStoreRef.current.getSnapshot().ecsToken, startAutoRefresh]);

  useEffect(() => () => {
    activeRef.current = false;
    clearRefreshTimer();
    generationRef.current += 1;
    activeControllerRef.current?.abort();
    activeControllerRef.current = null;
  }, [clearRefreshTimer]);

  // A different tab may change the account before its refresh has completed.
  const accountChanged = state.loadedAccountId && state.loadedAccountId !== accountStore.activeAccountId;
  return {
    ...state,
    ...(accountChanged ? EMPTY_USAGE : null),
    setStatus,
    resetDashboard,
    refresh,
    selectAccount,
    removeCurrentAccount,
    startAutoRefresh,
    stopAutoRefresh,
  };
}
