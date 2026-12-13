import { useCallback, useEffect, useRef, useState } from "react";
import {
  SPEED_TEST_DEFAULT_THREADS,
  SPEED_TEST_DEFAULT_URL,
  SPEED_TEST_LIVE_INTERVAL_MS,
  SPEED_TEST_MAX_CUSTOM_NODES,
  SPEED_TEST_MAX_SAMPLES,
  SPEED_TEST_MAX_THREADS,
  SPEED_TEST_MIN_THREADS,
  SPEED_TEST_RETRY_DELAY_MS,
  SPEED_TEST_SAMPLE_INTERVAL_MS,
  SPEED_TEST_SPEED_WINDOW_MS,
  SPEED_TEST_STORAGE_KEYS,
  SPEED_TEST_NODE_GROUPS,
} from "@/features/speed-test/config/speedTest";
import { fetchSpeedTestNodes } from "@/features/speed-test/api/speedTestNodes";
import {
  findSpeedTestNodeLabel,
  normalizeCustomNodeUrl,
  sanitizeCustomSpeedTestNodes,
  collectSpeedTestNodeUrls,
} from "@/features/speed-test/domain/speedTestNodes";
import { getStorageItem, getStorageJson, setStorageItem, setStorageJson } from "@/utils/storage";
import { getErrorMessage } from "@/utils/errors";
import { clamp } from "@/utils/number";

const REQUEST_STALL_TIMEOUT_MS = 15_000;
const REQUEST_OPTIONS = Object.freeze({
  cache: "no-store",
  credentials: "omit",
  mode: "cors",
  redirect: "follow",
  referrerPolicy: "no-referrer",
});

function createId() {
  try {
    return globalThis.crypto?.randomUUID?.()
      || `node-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  } catch {
    return `node-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  }
}

function clampThreadCount(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed)
    ? clamp(parsed, SPEED_TEST_MIN_THREADS, SPEED_TEST_MAX_THREADS)
    : SPEED_TEST_DEFAULT_THREADS;
}

function getInitialState() {
  const customNodes = sanitizeCustomSpeedTestNodes(
    getStorageJson(SPEED_TEST_STORAGE_KEYS.customNodes, []),
    { createId, maxNodes: SPEED_TEST_MAX_CUSTOM_NODES },
  );
  const savedUrl = normalizeCustomNodeUrl(getStorageItem(SPEED_TEST_STORAGE_KEYS.selectedUrl, ""));
  const available = collectSpeedTestNodeUrls(SPEED_TEST_NODE_GROUPS);
  const selectedUrl = savedUrl && (
    available.has(savedUrl) || customNodes.some((node) => node.value === savedUrl)
  ) ? savedUrl : SPEED_TEST_DEFAULT_URL;
  return {
    builtInNodeGroups: SPEED_TEST_NODE_GROUPS,
    customNodes,
    selectedUrl,
    threadCount: clampThreadCount(
      getStorageItem(SPEED_TEST_STORAGE_KEYS.threadCount, SPEED_TEST_DEFAULT_THREADS),
    ),
    nodeListLoading: false,
    nodeListError: "",
    phase: "idle",
    isRunning: false,
    currentMbps: 0,
    peakMbps: 0,
    totalBytes: 0,
    elapsedMs: 0,
    samples: [],
    connectionError: "",
    connectedThreads: 0,
    startedThreads: 0,
  };
}

function waitForRetry(signal) {
  if (signal.aborted) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", handleAbort);
      resolve();
    }, SPEED_TEST_RETRY_DELAY_MS);
    function handleAbort() {
      clearTimeout(timer);
      resolve();
    }
    signal.addEventListener("abort", handleAbort, { once: true });
  });
}

async function downloadOnce(url, workerSignal, { onConnected, onChunk }) {
  const requestController = new AbortController();
  let reader = null;
  let receivedBytes = 0;
  let stalled = false;
  let stallTimer = null;

  const abortRequest = () => requestController.abort();
  const armStallTimer = () => {
    clearTimeout(stallTimer);
    stallTimer = setTimeout(() => {
      stalled = true;
      requestController.abort();
    }, REQUEST_STALL_TIMEOUT_MS);
  };

  workerSignal.addEventListener("abort", abortRequest, { once: true });
  armStallTimer();
  try {
    const response = await fetch(url, {
      ...REQUEST_OPTIONS,
      signal: requestController.signal,
    });
    if (!response.ok) {
      try { await response.body?.cancel(); } catch { /* preserve the HTTP error */ }
      throw new Error(`测速资源响应异常（HTTP ${response.status}）`);
    }
    if (!response.body) throw new Error("当前浏览器不支持流式下载测速");

    reader = response.body.getReader();
    onConnected();
    while (!workerSignal.aborted) {
      const { done, value } = await reader.read();
      if (done) break;
      armStallTimer();
      if (value?.byteLength) {
        receivedBytes += value.byteLength;
        onChunk(value.byteLength);
      }
    }
    if (!workerSignal.aborted && receivedBytes === 0) {
      throw new Error("测速资源未返回可计量数据");
    }
    return receivedBytes;
  } catch (error) {
    if (stalled && !workerSignal.aborted) {
      throw new Error("测速资源 15 秒内没有返回数据", { cause: error });
    }
    throw error;
  } finally {
    clearTimeout(stallTimer);
    workerSignal.removeEventListener("abort", abortRequest);
    if (reader) {
      try { await reader.cancel(); } catch { /* signal abort often already cancelled it */ }
      reader.releaseLock();
    }
  }
}

export function useSpeedTest() {
  const [state, setState] = useState(getInitialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const workerEntries = useRef(new Map());
  const streamingWorkers = useRef(new Map());
  const workerErrors = useRef(new Map());
  const runGeneration = useRef(0);
  const workerEpoch = useRef(0);
  const rawTotalBytes = useRef(0);
  const speedCheckpoints = useRef([]);
  const startedAt = useRef(0);
  const liveTimer = useRef(null);
  const chartTimer = useRef(null);
  const nodeController = useRef(null);
  const disposed = useRef(false);

  const update = useCallback((patch) => {
    if (disposed.current) return;
    const current = stateRef.current;
    const next = typeof patch === "function" ? patch(current) : { ...current, ...patch };
    stateRef.current = next;
    setState(next);
  }, []);

  const syncWorkerCounts = useCallback(() => {
    const active = stateRef.current.isRunning;
    const errors = workerErrors.current;
    const connectedThreads = streamingWorkers.current.size;
    update({
      startedThreads: workerEntries.current.size,
      connectedThreads,
      connectionError: connectedThreads > 0
        ? ""
        : errors.size > 0
          ? [...errors.values()].at(-1) || "测速节点连接失败"
          : active && workerEntries.current.size > 0
            ? "正在连接测速节点…"
            : "",
    });
  }, [update]);

  const stopSampling = useCallback(() => {
    clearInterval(liveTimer.current);
    clearInterval(chartTimer.current);
    liveTimer.current = null;
    chartTimer.current = null;
  }, []);

  const abortWorkers = useCallback(() => {
    workerEpoch.current += 1;
    workerEntries.current.forEach(({ controller }) => controller.abort());
    workerEntries.current.clear();
    streamingWorkers.current.clear();
    workerErrors.current.clear();
    syncWorkerCounts();
  }, [syncWorkerCounts]);

  const publishLiveMeasurements = useCallback((timestamp = performance.now()) => {
    if (!stateRef.current.isRunning) return;
    const now = Number.isFinite(timestamp) ? timestamp : performance.now();
    const points = speedCheckpoints.current;
    const lastCheckpoint = points.at(-1);
    if (!lastCheckpoint || now > lastCheckpoint.time) {
      points.push({ time: now, bytes: rawTotalBytes.current });
    } else {
      lastCheckpoint.bytes = rawTotalBytes.current;
    }

    const cutoff = now - SPEED_TEST_SPEED_WINDOW_MS;
    while (points.length > 2 && points[1].time <= cutoff) points.shift();
    const first = points[0];
    const second = points[1];
    let baselineTime = first?.time ?? now;
    let baselineBytes = first?.bytes ?? rawTotalBytes.current;
    if (first && second && first.time < cutoff && second.time > first.time) {
      const ratio = clamp((cutoff - first.time) / (second.time - first.time), 0, 1);
      baselineTime = cutoff;
      baselineBytes = first.bytes + (second.bytes - first.bytes) * ratio;
    }
    const duration = Math.max(0, now - baselineTime);
    const transferred = Math.max(0, rawTotalBytes.current - baselineBytes);
    const currentMbps = duration >= SPEED_TEST_LIVE_INTERVAL_MS
      ? Math.round(((transferred * 8) / (duration * 1000)) * 100) / 100
      : 0;
    update((current) => ({
      ...current,
      totalBytes: rawTotalBytes.current,
      currentMbps,
      peakMbps: duration >= SPEED_TEST_SPEED_WINDOW_MS * 0.9
        ? Math.max(current.peakMbps, currentMbps)
        : current.peakMbps,
      elapsedMs: Math.max(0, now - startedAt.current),
    }));
  }, [update]);

  const recordChartSample = useCallback(() => {
    if (!stateRef.current.isRunning) return;
    update((current) => ({
      ...current,
      samples: [
        ...current.samples.slice(-(SPEED_TEST_MAX_SAMPLES - 1)),
        { time: current.elapsedMs, mbps: current.currentMbps },
      ],
    }));
  }, [update]);

  const resetMeasurements = useCallback(() => {
    startedAt.current = performance.now();
    rawTotalBytes.current = 0;
    speedCheckpoints.current = [{ time: startedAt.current, bytes: 0 }];
    update({
      currentMbps: 0,
      peakMbps: 0,
      totalBytes: 0,
      elapsedMs: 0,
      samples: [],
      connectionError: "",
    });
  }, [update]);

  const runWorker = useCallback(async (index, runId, epoch, url, entry) => {
    const { controller } = entry;
    const isCurrentWorker = () => (
      !disposed.current
      && stateRef.current.isRunning
      && runId === runGeneration.current
      && epoch === workerEpoch.current
      && workerEntries.current.get(index) === entry
      && !controller.signal.aborted
    );

    while (isCurrentWorker() && index < stateRef.current.threadCount) {
      const streamToken = {};
      try {
        const receivedBytes = await downloadOnce(url, controller.signal, {
          onConnected() {
            if (!isCurrentWorker()) return;
            workerErrors.current.delete(index);
            streamingWorkers.current.set(index, streamToken);
            syncWorkerCounts();
          },
          onChunk(byteLength) {
            if (!isCurrentWorker()) return;
            if (stateRef.current.phase === "starting") {
              speedCheckpoints.current = [{
                time: performance.now(),
                bytes: rawTotalBytes.current,
              }];
              update({ phase: "running" });
            }
            rawTotalBytes.current += byteLength;
          },
        });
        if (!isCurrentWorker()) break;
        workerErrors.current.delete(index);
        // Tiny files otherwise turn the continuous download loop into a request-rate test.
        if (receivedBytes < 64 * 1024) await waitForRetry(controller.signal);
      } catch (error) {
        if (controller.signal.aborted || runId !== runGeneration.current || epoch !== workerEpoch.current) break;
        if (streamingWorkers.current.get(index) === streamToken) streamingWorkers.current.delete(index);
        workerErrors.current.set(index, error instanceof TypeError
          ? "测速资源连接失败，请确认节点支持跨域访问"
          : getErrorMessage(error, "测速资源连接失败，正在重试"));
        syncWorkerCounts();
        await waitForRetry(controller.signal);
      } finally {
        if (streamingWorkers.current.get(index) === streamToken) streamingWorkers.current.delete(index);
        syncWorkerCounts();
      }
    }
  }, [syncWorkerCounts, update]);

  const launchWorker = useCallback((index, runId = runGeneration.current, epoch = workerEpoch.current) => {
    if (!stateRef.current.isRunning || index >= stateRef.current.threadCount || workerEntries.current.has(index)) return;
    const entry = { controller: new AbortController(), epoch };
    workerEntries.current.set(index, entry);
    syncWorkerCounts();
    const url = stateRef.current.selectedUrl;
    void runWorker(index, runId, epoch, url, entry).finally(() => {
      if (workerEntries.current.get(index) !== entry) return;
      workerEntries.current.delete(index);
      workerErrors.current.delete(index);
      streamingWorkers.current.delete(index);
      syncWorkerCounts();
    });
  }, [runWorker, syncWorkerCounts]);

  const launchConfiguredWorkers = useCallback(() => {
    const epoch = workerEpoch.current;
    for (let index = 0; index < stateRef.current.threadCount; index += 1) {
      launchWorker(index, runGeneration.current, epoch);
    }
  }, [launchWorker]);

  const startSampling = useCallback(() => {
    stopSampling();
    liveTimer.current = setInterval(publishLiveMeasurements, SPEED_TEST_LIVE_INTERVAL_MS);
    chartTimer.current = setInterval(recordChartSample, SPEED_TEST_SAMPLE_INTERVAL_MS);
  }, [publishLiveMeasurements, recordChartSample, stopSampling]);

  const start = useCallback(() => {
    if (stateRef.current.isRunning) return false;
    if (!normalizeCustomNodeUrl(stateRef.current.selectedUrl)) {
      update({ connectionError: "请选择有效的 HTTP 或 HTTPS 测速地址", phase: "error" });
      return false;
    }
    runGeneration.current += 1;
    workerEpoch.current += 1;
    resetMeasurements();
    update({ phase: "starting", isRunning: true, connectedThreads: 0, startedThreads: 0 });
    launchConfiguredWorkers();
    startSampling();
    return true;
  }, [launchConfiguredWorkers, resetMeasurements, startSampling, update]);

  const stop = useCallback(() => {
    if (!stateRef.current.isRunning) return false;
    publishLiveMeasurements();
    recordChartSample();
    update({ isRunning: false, phase: "stopped" });
    runGeneration.current += 1;
    stopSampling();
    abortWorkers();
    return true;
  }, [abortWorkers, publishLiveMeasurements, recordChartSample, stopSampling, update]);

  const restartForSelectedUrl = useCallback(() => {
    if (!stateRef.current.isRunning) return;
    abortWorkers();
    stopSampling();
    runGeneration.current += 1;
    workerEpoch.current += 1;
    resetMeasurements();
    update({ phase: "starting", isRunning: true, connectedThreads: 0, startedThreads: 0 });
    launchConfiguredWorkers();
    startSampling();
  }, [abortWorkers, launchConfiguredWorkers, resetMeasurements, startSampling, stopSampling, update]);

  const setSelectedUrl = useCallback((value) => {
    const url = normalizeCustomNodeUrl(value);
    if (!url || url === stateRef.current.selectedUrl) return;
    setStorageItem(SPEED_TEST_STORAGE_KEYS.selectedUrl, url);
    update({ selectedUrl: url });
    restartForSelectedUrl();
  }, [restartForSelectedUrl, update]);

  const reconcileThreadCount = useCallback((count) => {
    if (!stateRef.current.isRunning) return;
    for (const [index, entry] of workerEntries.current) {
      if (index < count) continue;
      entry.controller.abort();
      workerEntries.current.delete(index);
      streamingWorkers.current.delete(index);
      workerErrors.current.delete(index);
    }
    for (let index = 0; index < count; index += 1) launchWorker(index);
    syncWorkerCounts();
  }, [launchWorker, syncWorkerCounts]);

  const setThreadCount = useCallback((value) => {
    const threadCount = clampThreadCount(value);
    if (threadCount === stateRef.current.threadCount) return;
    setStorageItem(SPEED_TEST_STORAGE_KEYS.threadCount, threadCount);
    update({ threadCount });
    reconcileThreadCount(threadCount);
  }, [reconcileThreadCount, update]);

  const refreshNodeGroups = useCallback(async () => {
    nodeController.current?.abort();
    const controller = new AbortController();
    nodeController.current = controller;
    update({ nodeListLoading: true, nodeListError: "" });
    try {
      const groups = await fetchSpeedTestNodes({ signal: controller.signal });
      if (disposed.current || controller.signal.aborted || nodeController.current !== controller) return;
      const current = stateRef.current;
      const available = collectSpeedTestNodeUrls(groups);
      const selectionExists = available.has(current.selectedUrl)
        || current.customNodes.some((node) => node.value === current.selectedUrl);
      const nextUrl = selectionExists
        ? current.selectedUrl
        : groups[0]?.options[0]?.value || current.customNodes[0]?.value || SPEED_TEST_DEFAULT_URL;
      update({
        builtInNodeGroups: groups,
        selectedUrl: nextUrl,
        nodeListLoading: false,
      });
      if (nextUrl !== current.selectedUrl) {
        setStorageItem(SPEED_TEST_STORAGE_KEYS.selectedUrl, nextUrl);
        restartForSelectedUrl();
      }
    } catch {
      if (!controller.signal.aborted && !disposed.current) {
        update({ nodeListError: "节点列表暂不可用，继续使用当前列表", nodeListLoading: false });
      }
    } finally {
      if (nodeController.current === controller) {
        nodeController.current = null;
        if (!disposed.current && !controller.signal.aborted) update({ nodeListLoading: false });
      }
    }
  }, [restartForSelectedUrl, update]);

  const addCustomNode = useCallback((labelValue, urlValue) => {
    const label = String(labelValue || "").trim().slice(0, 40);
    const value = normalizeCustomNodeUrl(urlValue);
    if (!label) return { ok: false, error: "请输入地址名称" };
    if (!value) return { ok: false, error: "请输入有效的 HTTP 或 HTTPS 文件地址" };
    if (globalThis.location?.protocol === "https:" && new URL(value).protocol !== "https:") {
      return { ok: false, error: "HTTPS 页面不能请求 HTTP 测速地址" };
    }
    const allGroups = [
      ...stateRef.current.builtInNodeGroups,
      ...(stateRef.current.customNodes.length
        ? [{ label: "自定义", options: stateRef.current.customNodes }]
        : []),
    ];
    if (allGroups.some((group) => group.options.some((node) => node.value === value))) {
      return { ok: false, error: "该测速地址已存在" };
    }
    if (stateRef.current.customNodes.length >= SPEED_TEST_MAX_CUSTOM_NODES) {
      return { ok: false, error: `最多保存 ${SPEED_TEST_MAX_CUSTOM_NODES} 个自定义地址` };
    }
    const node = { id: createId(), label, value };
    const customNodes = [...stateRef.current.customNodes, node];
    setStorageJson(SPEED_TEST_STORAGE_KEYS.customNodes, customNodes);
    update({ customNodes });
    setSelectedUrl(value);
    return { ok: true, node };
  }, [setSelectedUrl, update]);

  const removeCustomNode = useCallback((nodeId) => {
    const node = stateRef.current.customNodes.find((item) => item.id === nodeId);
    if (!node) return false;
    const customNodes = stateRef.current.customNodes.filter((item) => item.id !== nodeId);
    setStorageJson(SPEED_TEST_STORAGE_KEYS.customNodes, customNodes);
    update({ customNodes });
    if (stateRef.current.selectedUrl === node.value) {
      const fallbackUrl = stateRef.current.builtInNodeGroups[0]?.options[0]?.value
        || customNodes[0]?.value
        || SPEED_TEST_DEFAULT_URL;
      setSelectedUrl(fallbackUrl);
    }
    return true;
  }, [setSelectedUrl, update]);

  useEffect(() => {
    disposed.current = false;
    void refreshNodeGroups();
    return () => {
      disposed.current = true;
      nodeController.current?.abort();
      runGeneration.current += 1;
      clearInterval(liveTimer.current);
      clearInterval(chartTimer.current);
      workerEntries.current.forEach(({ controller }) => controller.abort());
      workerEntries.current.clear();
      streamingWorkers.current.clear();
    };
  }, [refreshNodeGroups]);

  const nodeGroups = state.customNodes.length
    ? [{ label: "自定义", options: state.customNodes }, ...state.builtInNodeGroups]
    : state.builtInNodeGroups;

  return {
    ...state,
    nodeGroups,
    selectedNodeLabel: findSpeedTestNodeLabel(nodeGroups, state.selectedUrl),
    setSelectedUrl,
    setThreadCount,
    addCustomNode,
    removeCustomNode,
    refreshNodeGroups,
    start,
    stop,
  };
}
