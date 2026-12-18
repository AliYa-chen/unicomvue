import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, LoaderCircle, LogIn, RefreshCw, UserRound, UsersRound } from "lucide-react";
import LoginDialog from "@/features/auth/components/LoginDialog.jsx";
import ThemeSelector from "@/components/appearance/ThemeSelector.jsx";
import { isolateOverlayButtons } from "@/components/appearance/overlayGlass";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@/components/liquid-glass/glass-button-group";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { createToaster, GlassToaster } from "@/components/liquid-glass/glass-toast";
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuTrigger,
} from "@/components/liquid-glass/glass-menu";
import { PAGE_GLASS_CARD_PROPS } from "@/config/appearance";
import AccountMenu from "@/features/dashboard/components/AccountMenu.jsx";
import PackageSummaryCard from "@/features/dashboard/components/PackageSummaryCard.jsx";
import UsageGrid from "@/features/dashboard/components/UsageGrid.jsx";
import { useScreenshotShare } from "@/features/dashboard/hooks/useScreenshotShare";
import { useUsageDashboard } from "@/features/dashboard/hooks/useUsageDashboard";
import { useAccountStore, useAppSettings } from "@/store/AppProviders.jsx";

export default function DashboardView({
  active = true,
  loginOpen = false,
  onLoginOpenChange = () => {},
  onOpenPrivacy = () => {},
}) {
  const accountStore = useAccountStore();
  const { isDark, autoRefresh, themeMode, setTheme } = useAppSettings();
  const [loginNotice, setLoginNotice] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [toastQueue] = useState(() => createToaster({ duration: 2800 }));
  const captureTargetRef = useRef(null);
  const downloadLinkRef = useRef(null);
  const accountMenuButtonRef = useRef(null);
  const loggedOutLoginButtonRef = useRef(null);
  const loginReturnFocusTargetRef = useRef(null);
  const tokenSingleClickTimerRef = useRef(null);

  const showToast = useCallback((message, kind = "ok", duration = 2800) => {
    if (!message) return;
    const options = { duration: duration > 0 ? duration : 2800 };
    const text = String(message);
    if (kind === "error") toastQueue.error(text, options);
    else if (kind === "download") toastQueue.info(text, options);
    else toastQueue.success(text, options);
  }, [toastQueue]);

  const requireLogin = useCallback((message = "") => {
    if (message) showToast(message, "error");
  }, [showToast]);

  const dashboard = useUsageDashboard({
    accountStore,
    autoRefresh,
    notify: showToast,
    onRequireLogin: requireLogin,
  });
  const { isSharing, shareScreenshot, copyText } = useScreenshotShare({
    captureTarget: captureTargetRef,
    downloadLink: downloadLinkRef,
    isDark,
    notify: showToast,
    updateStatus: dashboard.setStatus,
  });

  const {
    accounts,
    activeAccountId,
    currentAccountLabel,
    ecsToken,
    onlinToken,
    hasAccounts,
    saveAccountsInBrowser,
  } = accountStore;

  useEffect(() => {
    if (!active) return undefined;
    dashboard.startAutoRefresh();
    return () => dashboard.stopAutoRefresh();
  }, [active, dashboard.startAutoRefresh, dashboard.stopAutoRefresh]);

  useEffect(() => {
    if (!active) {
      setAccountMenuOpen(false);
    }
  }, [active]);

  useEffect(() => () => {
    if (tokenSingleClickTimerRef.current !== null) globalThis.clearTimeout(tokenSingleClickTimerRef.current);
  }, []);

  const tokenButtonTitle = dashboard.packageName
    ? `套餐：${dashboard.packageName}（单击复制 onlin_token，双击复制 ecs_token）`
    : "单击复制 onlin_token，双击复制 ecs_token";

  const showLogin = (returnFocusTarget) => {
    loginReturnFocusTargetRef.current = returnFocusTarget || null;
    setLoginNotice("");
    onLoginOpenChange(true);
  };

  const showAddAccount = () => {
    loginReturnFocusTargetRef.current = accountMenuButtonRef.current;
    setLoginNotice("");
    setAccountMenuOpen(false);
    onLoginOpenChange(true);
  };

  const handleAuthenticated = (payload, { initialUsage } = {}) => {
    const account = accountStore.upsertAccount(payload);
    if (!account) {
      showToast("账号保存失败，请重试", "error");
      return;
    }
    setLoginNotice("");
    dashboard.resetDashboard();
    dashboard.setStatus("登录成功，正在查询…", "ok");
    void dashboard.refresh(initialUsage ? { initialUsage } : undefined);
    requestAnimationFrame(() => accountMenuButtonRef.current?.focus({ preventScroll: true }));
  };

  const selectAccount = (accountId) => {
    dashboard.selectAccount(accountId);
  };

  const removeAccount = () => {
    dashboard.removeCurrentAccount();
  };

  const copyOnlinToken = () => {
    if (!onlinToken) {
      showToast("当前账号没有 onlin_token，请使用短信验证码登录", "error");
      return;
    }
    void copyText(onlinToken, "onlin_token");
  };

  const copyDoubleClickToken = () => {
    if (tokenSingleClickTimerRef.current !== null) {
      globalThis.clearTimeout(tokenSingleClickTimerRef.current);
      tokenSingleClickTimerRef.current = null;
    }
    if (!ecsToken) {
      showToast("当前账号没有 ecs_token", "error");
      return;
    }
    void copyText(ecsToken, "ecs_token");
  };

  const copyClickToken = (event) => {
    if (event.detail === 0) {
      if (tokenSingleClickTimerRef.current !== null) {
        globalThis.clearTimeout(tokenSingleClickTimerRef.current);
        tokenSingleClickTimerRef.current = null;
      }
      copyOnlinToken();
      return;
    }
    if (tokenSingleClickTimerRef.current !== null) {
      globalThis.clearTimeout(tokenSingleClickTimerRef.current);
      tokenSingleClickTimerRef.current = null;
      copyDoubleClickToken();
      return;
    }
    tokenSingleClickTimerRef.current = globalThis.setTimeout(() => {
      tokenSingleClickTimerRef.current = null;
      copyOnlinToken();
    }, 320);
  };

  return (
    <div
      className="flex flex-1 flex-col text-zinc-900 dark:text-zinc-100"
      inert={loginOpen || undefined}
      aria-hidden={loginOpen ? "true" : undefined}
    >
      <header className="mx-auto flex w-[min(calc(100%-2rem),56rem)] items-center justify-between gap-4 pt-[clamp(1rem,3dvh,2rem)] max-[359px]:gap-2">
        <div className="min-w-0">
          <p className="m-0 text-[0.6875rem] font-semibold uppercase leading-4 tracking-[0.18em] text-[var(--app-accent-600)] dark:text-[var(--app-accent-300)]">Usage overview</p>
          <h1 className="m-0 mt-0.5 text-xl font-semibold leading-7 tracking-tight sm:text-2xl sm:leading-8">套餐余量</h1>
        </div>
        <nav className="flex min-w-0 shrink-0 items-center justify-end gap-2" aria-label="余量页面操作">
          <div className="hidden sm:block"><ThemeSelector compact themeMode={themeMode} onThemeChange={setTheme} /></div>
          {hasAccounts && (
            <GlassButtonGroup aria-label="套餐操作" className="bg-[var(--app-accent-700)] text-white">
              <GlassButtonGroupItem
                disabled={dashboard.isLoading}
                aria-label="刷新套餐余量"
                onClick={() => void dashboard.refresh()}
              >
                <RefreshCw className={dashboard.isLoading ? "animate-spin" : ""} aria-hidden="true" />
                <span className="hidden sm:inline">刷新</span>
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem
                disabled={isSharing || !ecsToken}
                aria-label="截图分享"
                onClick={() => void shareScreenshot()}
              >
                {isSharing ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Camera aria-hidden="true" />}
                <span className="hidden sm:inline">截图分享</span>
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          )}
          <div className="relative shrink-0">
            <GlassMenu open={accountMenuOpen} onOpenChange={setAccountMenuOpen}>
              <GlassMenuTrigger ref={accountMenuButtonRef} aria-label="账号管理" className="!h-10 !w-10 !px-0 rounded-xl">
                <UsersRound aria-hidden="true" />
              </GlassMenuTrigger>
              <GlassMenuContent
                align="end"
                className="max-h-[min(70dvh,34rem)] w-72 max-w-[calc(100vw-1.5rem)] overflow-y-auto"
                aria-label="账号管理"
              >
                <AccountMenu accounts={accounts} currentId={activeAccountId} onSelect={selectAccount} onAdd={showAddAccount} onRemove={removeAccount} />
              </GlassMenuContent>
            </GlassMenu>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full min-w-0 max-w-4xl px-3 py-4 min-[360px]:px-4 min-[360px]:py-6 sm:py-8">
        {/* Glass may cache its backdrop across layout changes. Never refract old
            account labels or usage figures into another card or a shared image. */}
        <div ref={captureTargetRef} data-glass-skip="" className="relative w-full min-w-0 space-y-6">
          {hasAccounts ? (
            <>
              <PackageSummaryCard
                key={activeAccountId}
                packageName={dashboard.packageName}
                sharedUsage={dashboard.sharedUsage}
                tokenButtonTitle={tokenButtonTitle}
                currentAccountLabel={currentAccountLabel}
                statusText={dashboard.statusText}
                statusKind={dashboard.statusKind}
                lastUpdatedAt={dashboard.lastUpdatedAt}
                signedRate={dashboard.signedRate}
                qciLevel={dashboard.qciLevel}
                hasLimitService={dashboard.hasLimitService}
                onCopyToken={copyClickToken}
              />
              <UsageGrid cards={dashboard.usageCards} loaded={dashboard.hasLoaded} />
            </>
          ) : (
            <section className="relative isolate w-full min-w-0" aria-labelledby="logged-out-title">
              <GlassCard {...PAGE_GLASS_CARD_PROPS} className="flex flex-col gap-7 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10">
                <div className="max-w-xl">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300"><UserRound size={21} aria-hidden="true" /></span>
                  <h1 id="logged-out-title" className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">登录后查看套餐余量</h1>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    查询流量、语音、短信、签约速率和 QCI。{saveAccountsInBrowser ? "账号可保存在当前浏览器" : "账号只在当前页面会话中使用"}；网络测速无需登录。
                  </p>
                </div>
                <GlassButton
                  ref={loggedOutLoginButtonRef}
                  size="lg"
                  material="tinted"
                  className="rounded-full bg-[#0a6cff] text-white"
                  icon={<LogIn size={18} aria-hidden="true" />}
                  iconPosition="start"
                  onClick={() => showLogin(loggedOutLoginButtonRef.current)}
                >登录联通账号</GlassButton>
              </GlassCard>
            </section>
          )}
        </div>
        <a ref={downloadLinkRef} className="hidden" href="" download="" tabIndex={-1} aria-hidden="true" />
      </main>

      <LoginDialog
        open={loginOpen}
        onOpenChange={onLoginOpenChange}
        canClose
        isAddingAccount={hasAccounts}
        saveAccountsInBrowser={saveAccountsInBrowser}
        notice={loginNotice}
        returnFocusTarget={loginReturnFocusTargetRef.current}
        onAuthenticated={handleAuthenticated}
        onOpenPrivacy={onOpenPrivacy}
      />
      <GlassToaster
        toaster={toastQueue}
        title={<span ref={isolateOverlayButtons}>通知</span>}
        aria-label="通知"
        side="top"
        align="center"
        tint={0.9}
        labels={{ less: "收起", clear: "清除" }}
      />
    </div>
  );
}
