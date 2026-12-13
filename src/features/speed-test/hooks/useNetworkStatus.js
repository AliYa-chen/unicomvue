import { useCallback, useEffect, useRef, useState } from "react";
import {
  NETWORK_INFO_REFRESH_MS,
  NETWORK_INFO_RETRY_MS,
  NETWORK_LATENCY_INITIAL_SAMPLES,
  NETWORK_LATENCY_INTERVAL_MS,
  NETWORK_LOADING_DELAY_MS,
  NETWORK_ROUTE_INTERVAL_MS,
} from "@/features/speed-test/config/networkStatus";
import {
  EMPTY_NETWORK_PROFILE,
  hasNetworkProfileDetails,
  INTERNATIONAL_ROUTE_LABEL,
  isSamePublicIp,
  medianMeasurement,
  networkRegionName,
  networkTraceFingerprint,
  normalizeNetworkProfile,
  resolveConnectionLabel,
  routeKindFromCountryCode,
} from "@/features/speed-test/domain/networkStatus";
import {
  fetchInternationalTrace,
  fetchNetworkInfo,
  measureNetworkLatency,
} from "@/features/speed-test/api/networkStatus";
import { getErrorMessage } from "@/utils/errors";

const MAX_CLOUDFLARE_PROFILES = 8;
const MAX_CLOUDFLARE_QUERIES = 2;

function currentConnectionLabel(apiType = "") {
  return resolveConnectionLabel(apiType, globalThis.navigator?.connection?.type);
}

function nextPollDelay(startedAt, intervalMs) {
  return Math.max(0, intervalMs - (performance.now() - startedAt));
}

const initialState = () => ({
  profile: {
    ...EMPTY_NETWORK_PROFILE,
    networkTypeLabel: currentConnectionLabel(),
  },
  latencyMs: null,
  loading: false,
  failed: false,
  offline: globalThis.navigator?.onLine === false,
});

export function useNetworkStatus() {
  const [state, setState] = useState(initialState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const refreshRef = useRef(null);

  const refresh = useCallback(() => refreshRef.current?.(), []);

  useEffect(() => {
    let disposed = false;
    let profileUpdatedAt = 0;
    let localProfile = null;
    const cloudflareProfiles = new Map();
    const cloudflareProfileControllers = new Map();
    const cloudflareRetryAt = new Map();
    let latencySamples = [];
    let latencyWarmupNeeded = true;
    let currentRouteKind = "unknown";
    let currentTrace = null;
    let profileTimer = null;
    let latencyTimer = null;
    let routeTimer = null;
    let profileController = null;
    let latencyController = null;
    let routeController = null;
    let loadingDelayTimer = null;
    let runGeneration = 0;
    let profileLoading = false;
    let latencyLoading = false;
    let profileResolvedOnce = false;
    let profileError = "";
    let offline = globalThis.navigator?.onLine === false;

    const publish = (patch) => {
      if (disposed) return;
      const next = { ...stateRef.current, ...patch };
      stateRef.current = next;
      setState(next);
    };

    function syncLoadingVisibility() {
      if (loadingDelayTimer !== null) clearTimeout(loadingDelayTimer);
      loadingDelayTimer = null;
      const requestPending = !offline && (profileLoading || latencyLoading);
      if (offline || !requestPending) {
        publish({ loading: false });
        return;
      }
      if (!profileResolvedOnce && profileLoading) {
        publish({ loading: true });
        return;
      }
      publish({ loading: false });
      const generation = runGeneration;
      loadingDelayTimer = setTimeout(() => {
        loadingDelayTimer = null;
        if (!disposed && generation === runGeneration
          && (profileLoading || latencyLoading) && !offline) {
          publish({ loading: true });
        }
      }, NETWORK_LOADING_DELAY_MS);
    }

    function shouldRun() {
      return !disposed && globalThis.navigator?.onLine !== false;
    }

    function clearTimers() {
      if (profileTimer !== null) clearTimeout(profileTimer);
      if (latencyTimer !== null) clearTimeout(latencyTimer);
      if (routeTimer !== null) clearTimeout(routeTimer);
      if (loadingDelayTimer !== null) clearTimeout(loadingDelayTimer);
      profileTimer = null;
      latencyTimer = null;
      routeTimer = null;
      loadingDelayTimer = null;
    }

    function stopRequests() {
      runGeneration += 1;
      clearTimers();
      profileController?.abort();
      cloudflareProfileControllers.forEach((controller) => controller.abort());
      cloudflareProfileControllers.clear();
      latencyController?.abort();
      routeController?.abort();
      profileController = null;
      latencyController = null;
      routeController = null;
      profileLoading = false;
      latencyLoading = false;
      publish({ loading: false });
    }

    function scheduleProfileRefresh(generation) {
      if (!shouldRun() || generation !== runGeneration) return;
      if (profileTimer !== null) clearTimeout(profileTimer);
      const delay = profileError ? NETWORK_INFO_RETRY_MS : NETWORK_INFO_REFRESH_MS;
      profileTimer = setTimeout(() => {
        profileTimer = null;
        void refreshProfile(true, generation);
      }, delay);
    }

    function startLatencyIfNeeded(generation) {
      if (shouldRun() && generation === runGeneration
        && currentRouteKind !== "international"
        && !latencyController && latencyTimer === null) {
        queueMicrotask(() => {
          if (shouldRun() && generation === runGeneration
            && currentRouteKind !== "international"
            && !latencyController && latencyTimer === null) {
            void runLatencyCycle(generation);
          }
        });
      }
    }

    function resetLatencyTarget(generation) {
      if (latencyTimer !== null) clearTimeout(latencyTimer);
      latencyTimer = null;
      latencyController?.abort();
      latencyController = null;
      latencySamples = [];
      latencyWarmupNeeded = true;
      latencyLoading = false;
      syncLoadingVisibility();
      startLatencyIfNeeded(generation);
    }

    function syncVisibleProfile(generation) {
      if (generation !== runGeneration) return;
      const trace = currentTrace;
      const fingerprint = networkTraceFingerprint(trace);
      const currentCloudflareProfile = cloudflareProfiles.get(fingerprint) || null;
      const traceRouteKind = routeKindFromCountryCode(trace?.countryCode);
      // Keep matching domestic details while resolving Cloudflare's exit IP.
      const matchingLocalProfile = localProfile && (
        !trace?.ip
        || isSamePublicIp(localProfile.publicIp, trace.ip)
        || (traceRouteKind === "domestic" && localProfile.routeKind === "domestic")
      ) ? localProfile : null;
      const selectedProfile = currentCloudflareProfile || matchingLocalProfile;
      const confirmedRouteKind = currentCloudflareProfile?.routeKind;
      const nextRouteKind = (confirmedRouteKind && confirmedRouteKind !== "unknown"
        ? confirmedRouteKind
        : null)
        || (traceRouteKind !== "unknown" ? traceRouteKind : null)
        || selectedProfile?.routeKind
        || localProfile?.routeKind
        || "unknown";
      const routeChanged = currentRouteKind !== nextRouteKind;
      currentRouteKind = nextRouteKind;
      publish({
        profile: {
          ...(selectedProfile || (!trace?.ip ? localProfile : null) || EMPTY_NETWORK_PROFILE),
          publicIp: selectedProfile?.publicIp || trace?.ip || localProfile?.publicIp || "",
          locationLabel: selectedProfile?.locationLabel
            || (nextRouteKind === "international" ? networkRegionName(trace?.countryCode) : ""),
          carrierLabel: selectedProfile?.carrierLabel || "",
          networkTypeLabel: selectedProfile?.networkTypeLabel
            || localProfile?.networkTypeLabel
            || currentConnectionLabel(),
          routeKind: nextRouteKind,
          routeLabel: nextRouteKind === "international" ? INTERNATIONAL_ROUTE_LABEL : "",
        },
      });
      if (routeChanged) resetLatencyTarget(generation);
    }

    async function refreshCloudflareProfile(trace, generation) {
      const fingerprint = networkTraceFingerprint(trace);
      if (!shouldRun() || generation !== runGeneration || !trace.ip || !fingerprint
        || cloudflareProfiles.has(fingerprint)
        || cloudflareProfileControllers.has(fingerprint)
        || cloudflareProfileControllers.size >= MAX_CLOUDFLARE_QUERIES
        || Date.now() < (cloudflareRetryAt.get(fingerprint) || 0)) return;
      const controller = new AbortController();
      cloudflareProfileControllers.set(fingerprint, controller);
      try {
        const payload = await fetchNetworkInfo(controller.signal, { ip: trace.ip });
        if (generation !== runGeneration || controller.signal.aborted) return;
        const nextProfile = normalizeNetworkProfile(
          payload,
          trace.countryCode,
          globalThis.navigator?.connection?.type,
        );
        if (!isSamePublicIp(nextProfile.publicIp, trace.ip)
          || !hasNetworkProfileDetails(nextProfile)) throw new Error("Cloudflare 出口信息查询失败");
        cloudflareProfiles.set(fingerprint, nextProfile);
        if (cloudflareProfiles.size > MAX_CLOUDFLARE_PROFILES) {
          cloudflareProfiles.delete(cloudflareProfiles.keys().next().value);
        }
        cloudflareRetryAt.delete(fingerprint);
        if (fingerprint === networkTraceFingerprint(currentTrace)) {
          profileResolvedOnce = true;
          publish({ failed: false });
          syncVisibleProfile(generation);
          if (currentRouteKind === "international") recordLatency(currentTrace.latencyMs);
        }
      } catch {
        if (!controller.signal.aborted && generation === runGeneration) {
          cloudflareRetryAt.set(fingerprint, Date.now() + NETWORK_INFO_RETRY_MS);
          if (cloudflareRetryAt.size > MAX_CLOUDFLARE_PROFILES) {
            cloudflareRetryAt.delete(cloudflareRetryAt.keys().next().value);
          }
        }
      } finally {
        if (cloudflareProfileControllers.get(fingerprint) === controller) {
          cloudflareProfileControllers.delete(fingerprint);
        }
      }
    }

    function recordLatency(sample) {
      if (!Number.isFinite(sample)) return;
      latencySamples = [...latencySamples, sample].slice(-NETWORK_LATENCY_INITIAL_SAMPLES);
      latencyWarmupNeeded = false;
      publish({ latencyMs: medianMeasurement(latencySamples) });
      syncLoadingVisibility();
    }

    async function refreshProfile(force = false, generation = runGeneration) {
      if (!shouldRun() || generation !== runGeneration) return;
      if (!force && profileUpdatedAt && Date.now() - profileUpdatedAt < NETWORK_INFO_REFRESH_MS) {
        const detectedType = currentConnectionLabel();
        if (detectedType) {
          const profile = stateRef.current.profile;
          publish({ profile: { ...profile, networkTypeLabel: detectedType } });
        }
        return;
      }
      if (profileTimer !== null) clearTimeout(profileTimer);
      profileTimer = null;
      profileController?.abort();
      const controller = new AbortController();
      profileController = controller;
      profileLoading = true;
      profileError = "";
      syncLoadingVisibility();
      publish({ failed: false });
      try {
        const payload = await fetchNetworkInfo(controller.signal);
        if (generation !== runGeneration || controller.signal.aborted) return;
        const normalizedProfile = normalizeNetworkProfile(
          payload,
          "",
          globalThis.navigator?.connection?.type,
        );
        if (!normalizedProfile.publicIp || !hasNetworkProfileDetails(normalizedProfile)) {
          throw new Error("网络信息查询失败");
        }
        localProfile = normalizedProfile;
        profileResolvedOnce = true;
        profileUpdatedAt = Date.now();
        profileError = "";
        publish({ failed: false });
        syncVisibleProfile(generation);
      } catch (error) {
        if (!controller.signal.aborted && generation === runGeneration) {
          profileError = getErrorMessage(error, "网络信息查询失败");
        }
      } finally {
        if (profileController === controller) {
          profileController = null;
          if (generation === runGeneration) {
            profileLoading = false;
            syncLoadingVisibility();
            publish({ failed: !offline && !profileResolvedOnce && Boolean(profileError) });
          }
        }
        if (!controller.signal.aborted) scheduleProfileRefresh(generation);
      }
    }

    async function runRouteCycle(generation = runGeneration) {
      if (!shouldRun() || generation !== runGeneration) return;
      const cycleStartedAt = performance.now();
      routeController?.abort();
      const controller = new AbortController();
      routeController = controller;
      try {
        const trace = await fetchInternationalTrace(controller.signal);
        if (generation !== runGeneration || controller.signal.aborted) return;
        const previousFingerprint = networkTraceFingerprint(currentTrace);
        const nextFingerprint = networkTraceFingerprint(trace);
        currentTrace = trace;
        if (nextFingerprint && nextFingerprint !== previousFingerprint) syncVisibleProfile(generation);
        if (currentRouteKind === "international") recordLatency(trace.latencyMs);
        void refreshCloudflareProfile(trace, generation);
      } catch {
        // Keep last known route through transient probe errors.
      } finally {
        if (routeController === controller) routeController = null;
        if (!controller.signal.aborted && shouldRun() && generation === runGeneration) {
          routeTimer = setTimeout(() => {
            routeTimer = null;
            void runRouteCycle(generation);
          }, nextPollDelay(cycleStartedAt, NETWORK_ROUTE_INTERVAL_MS));
        }
      }
    }

    async function runLatencyCycle(generation = runGeneration) {
      if (!shouldRun() || generation !== runGeneration || currentRouteKind === "international") return;
      const cycleStartedAt = performance.now();
      latencyController?.abort();
      const controller = new AbortController();
      latencyController = controller;
      latencyLoading = true;
      syncLoadingVisibility();
      try {
        if (latencyWarmupNeeded) await measureNetworkLatency(controller.signal);
        const sample = await measureNetworkLatency(controller.signal);
        if (generation !== runGeneration || controller.signal.aborted) return;
        recordLatency(sample);
      } catch (error) {
        if (!controller.signal.aborted && generation === runGeneration) {
          publish({ failed: !profileResolvedOnce && Boolean(error) });
        }
      } finally {
        if (latencyController === controller) {
          latencyController = null;
          if (generation === runGeneration) {
            latencyLoading = false;
            syncLoadingVisibility();
          }
        }
        if (!controller.signal.aborted && shouldRun() && generation === runGeneration
          && currentRouteKind !== "international") {
          latencyTimer = setTimeout(() => {
            latencyTimer = null;
            void runLatencyCycle(generation);
          }, nextPollDelay(cycleStartedAt, NETWORK_LATENCY_INTERVAL_MS));
        }
      }
    }

    function startMonitoring({ forceProfile = false, resetProfile = false } = {}) {
      if (!shouldRun()) return;
      stopRequests();
      const generation = runGeneration;
      offline = false;
      publish({ offline: false });
      if (resetProfile) {
        const profile = stateRef.current.profile;
        publish({ profile: {
          ...profile,
          networkTypeLabel: currentConnectionLabel() || profile.networkTypeLabel,
        } });
        profileUpdatedAt = 0;
        profileError = "";
        localProfile = null;
        cloudflareProfiles.clear();
        cloudflareRetryAt.clear();
        currentRouteKind = "unknown";
        currentTrace = null;
        latencySamples = [];
        latencyWarmupNeeded = true;
        publish({ latencyMs: null });
      }
      void runRouteCycle(generation);
      void refreshProfile(forceProfile, generation).finally(() => startLatencyIfNeeded(generation));
    }

    function handleOnline() {
      offline = false;
      startMonitoring({ forceProfile: true, resetProfile: true });
    }

    function handleOffline() {
      offline = true;
      currentRouteKind = "unknown";
      currentTrace = null;
      cloudflareProfiles.clear();
      cloudflareRetryAt.clear();
      latencySamples = [];
      latencyWarmupNeeded = true;
      publish({ offline: true, latencyMs: null });
      stopRequests();
    }

    function handleConnectionChange() {
      if (shouldRun()) startMonitoring({ forceProfile: true, resetProfile: true });
    }

    refreshRef.current = () => startMonitoring({ forceProfile: true });
    if (shouldRun()) startMonitoring();
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    globalThis.navigator?.connection?.addEventListener?.("change", handleConnectionChange);

    return () => {
      disposed = true;
      stopRequests();
      refreshRef.current = null;
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      globalThis.navigator?.connection?.removeEventListener?.("change", handleConnectionChange);
    };
  }, []);

  return { ...state, refresh };
}
