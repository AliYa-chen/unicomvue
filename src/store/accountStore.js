import { useMemo, useSyncExternalStore } from "react";
import { UNICOM_STORAGE_KEYS } from "@/config/unicom";
import {
  accountDisplayName,
  isValidPhone,
  normalizeAccount,
  normalizeAccounts,
  normalizeMaskedMobile,
} from "@/domain/accounts";
import {
  getStorageItem,
  getStorageJson,
  removeStorageItem,
  setStorageItem,
  setStorageJson,
} from "@/utils/storage";

function createAccountId() {
  try {
    const id = globalThis.crypto?.randomUUID?.();
    if (id) return id;
  } catch {
    // Fall through to an ID that also works in restricted browser contexts.
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function cleanString(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function createAccountStore() {
  let accounts = [];
  let activeAccountId = "";
  let saveAccountsInBrowser = getStorageItem(
    UNICOM_STORAGE_KEYS.saveAccountsPreference,
    "true",
  ) !== "false";
  let initialized = false;
  let snapshot;
  const listeners = new Set();

  const currentAccount = () => accounts.find((account) => account.id === activeAccountId) || null;

  function publish() {
    const current = currentAccount();
    snapshot = Object.freeze({
      accounts,
      activeAccountId,
      currentAccount: current,
      currentAccountLabel: current ? accountDisplayName(current) : "",
      ecsToken: current?.token || "",
      onlinToken: current?.onlinToken || "",
      hasAccounts: accounts.length > 0,
      saveAccountsInBrowser,
      initialized,
    });
    listeners.forEach((listener) => listener());
  }

  function ensureActiveAccount() {
    if (accounts.length === 0) {
      activeAccountId = "";
      return;
    }
    if (!accounts.some((account) => account.id === activeAccountId)) {
      activeAccountId = accounts[0].id;
    }
  }

  function clearPersistedAccounts() {
    removeStorageItem(UNICOM_STORAGE_KEYS.accounts);
    removeStorageItem(UNICOM_STORAGE_KEYS.activeAccountId);
    removeStorageItem(UNICOM_STORAGE_KEYS.legacyToken);
    removeStorageItem(UNICOM_STORAGE_KEYS.phoneHistory);
  }

  function persistAccounts() {
    ensureActiveAccount();
    if (getStorageItem(UNICOM_STORAGE_KEYS.saveAccountsPreference, null) === "false") {
      saveAccountsInBrowser = false;
    }
    if (!saveAccountsInBrowser) {
      clearPersistedAccounts();
      publish();
      return;
    }

    setStorageJson(UNICOM_STORAGE_KEYS.accounts, accounts);
    const current = currentAccount();
    if (current) {
      setStorageItem(UNICOM_STORAGE_KEYS.activeAccountId, current.id);
      setStorageItem(UNICOM_STORAGE_KEYS.legacyToken, current.token);
    } else {
      removeStorageItem(UNICOM_STORAGE_KEYS.activeAccountId);
      removeStorageItem(UNICOM_STORAGE_KEYS.legacyToken);
    }
    publish();
  }

  function syncStoredAccounts() {
    accounts = normalizeAccounts(getStorageJson(UNICOM_STORAGE_KEYS.accounts, []), {
      createId: createAccountId,
      now: Date.now(),
    });
    activeAccountId = getStorageItem(UNICOM_STORAGE_KEYS.activeAccountId, "");
    ensureActiveAccount();
    publish();
  }

  function syncStorage(event) {
    if (event.key === UNICOM_STORAGE_KEYS.saveAccountsPreference) {
      saveAccountsInBrowser = event.newValue !== "false";
      if (!saveAccountsInBrowser) clearPersistedAccounts();
      publish();
      return;
    }
    if (event.key === UNICOM_STORAGE_KEYS.accounts && saveAccountsInBrowser) {
      syncStoredAccounts();
      return;
    }
    if (event.key === UNICOM_STORAGE_KEYS.activeAccountId && saveAccountsInBrowser) {
      activeAccountId = String(event.newValue || "");
      ensureActiveAccount();
      publish();
    }
  }

  function initializeAccounts() {
    if (initialized) return currentAccount();
    if (!saveAccountsInBrowser) {
      clearPersistedAccounts();
      initialized = true;
      publish();
      return currentAccount();
    }
    accounts = normalizeAccounts(getStorageJson(UNICOM_STORAGE_KEYS.accounts, []), {
      legacyToken: getStorageItem(UNICOM_STORAGE_KEYS.legacyToken, ""),
      createId: createAccountId,
      now: Date.now(),
    });
    activeAccountId = getStorageItem(UNICOM_STORAGE_KEYS.activeAccountId, "");
    ensureActiveAccount();
    initialized = true;
    persistAccounts();
    return currentAccount();
  }

  function setSaveAccountsInBrowser(enabled) {
    saveAccountsInBrowser = Boolean(enabled);
    setStorageItem(
      UNICOM_STORAGE_KEYS.saveAccountsPreference,
      saveAccountsInBrowser ? "true" : "false",
    );
    if (saveAccountsInBrowser) persistAccounts();
    else {
      clearPersistedAccounts();
      publish();
    }
    return saveAccountsInBrowser;
  }

  function upsertAccount({ token, onlinToken = "", phone = "", loginType = "token" } = {}) {
    const now = Date.now();
    const cleanToken = cleanString(token);
    const cleanOnlinToken = cleanString(onlinToken);
    const normalizedLoginType = loginType === "sms" ? "sms" : "token";
    const cleanPhone = normalizedLoginType === "sms" && isValidPhone(phone)
      ? cleanString(phone)
      : "";
    let index = accounts.findIndex((account) => account.token === cleanToken);
    if (index < 0 && cleanPhone) index = accounts.findIndex((account) => account.phone === cleanPhone);

    if (index >= 0) {
      const existing = accounts[index];
      const updated = normalizeAccount({
        ...existing,
        token: cleanToken,
        onlinToken: cleanOnlinToken || existing.onlinToken,
        phone: normalizedLoginType === "sms" ? (cleanPhone || existing.phone) : "",
        mobile: normalizedLoginType === "token" ? normalizeMaskedMobile(existing.mobile) : "",
        loginType: normalizedLoginType,
        updatedAt: now,
      }, { id: existing.id, now });
      if (!updated) return null;
      accounts = accounts.map((account, itemIndex) => itemIndex === index ? updated : account);
    } else {
      const account = normalizeAccount({
        token: cleanToken,
        onlinToken: cleanOnlinToken,
        phone: cleanPhone,
        loginType: normalizedLoginType,
        createdAt: now,
        updatedAt: now,
      }, { id: createAccountId(), now });
      if (!account) return null;
      accounts = [...accounts, account];
      index = accounts.length - 1;
    }
    activeAccountId = accounts[index].id;
    const result = accounts[index];
    persistAccounts();
    return result;
  }

  function removeActiveAccount() {
    const index = accounts.findIndex((account) => account.id === activeAccountId);
    if (index < 0) {
      ensureActiveAccount();
      persistAccounts();
      return null;
    }
    const removed = accounts[index];
    accounts = accounts.filter((account) => account.id !== removed.id);
    activeAccountId = accounts[Math.min(index, accounts.length - 1)]?.id || "";
    persistAccounts();
    return removed;
  }

  function selectAccount(id) {
    const account = accounts.find((item) => item.id === cleanString(id));
    if (!account) return null;
    activeAccountId = account.id;
    persistAccounts();
    return account;
  }

  function updateActiveAccountMobile(mobile) {
    const current = currentAccount();
    const normalized = normalizeMaskedMobile(mobile);
    if (!current || current.loginType !== "token" || !normalized || current.mobile === normalized) return null;
    const updated = { ...current, phone: "", mobile: normalized, updatedAt: Date.now() };
    accounts = accounts.map((account) => account.id === current.id ? updated : account);
    persistAccounts();
    return updated;
  }

  function updateAccountPackageName(token, name) {
    const cleanToken = cleanString(token);
    const packageName = cleanString(name);
    if (!packageName) return null;
    const index = accounts.findIndex((account) => account.token === cleanToken);
    if (index < 0 || accounts[index].packageName === packageName) return null;
    const updated = { ...accounts[index], packageName, updatedAt: Date.now() };
    accounts = accounts.map((account, itemIndex) => itemIndex === index ? updated : account);
    persistAccounts();
    return updated;
  }

  snapshot = Object.freeze({
    accounts: [],
    activeAccountId: "",
    currentAccount: null,
    currentAccountLabel: "",
    ecsToken: "",
    onlinToken: "",
    hasAccounts: false,
    saveAccountsInBrowser,
    initialized: false,
  });
  if (typeof window !== "undefined") window.addEventListener("storage", syncStorage);

  return {
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    getSnapshot() { return snapshot; },
    initializeAccounts,
    upsertAccount,
    removeActiveAccount,
    selectAccount,
    setSaveAccountsInBrowser,
    updateActiveAccountMobile,
    updateAccountPackageName,
    destroy() {
      if (typeof window !== "undefined") window.removeEventListener("storage", syncStorage);
      listeners.clear();
    },
  };
}

export function useAccountStore(store) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return useMemo(() => ({ ...snapshot, ...store }), [snapshot, store]);
}
