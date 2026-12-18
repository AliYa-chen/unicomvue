import { clamp } from "../../../utils/number.js";

function toNum(value) {
  const normalized = String(value ?? "").trim();
  if (!normalized) return null;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

export function formatRateMbps(value) {
  if (value === "LTE") return "LTE";
  const number = toNum(value);
  return number === null || number <= 0 ? "—" : `${Math.round(number)}Mbps`;
}

export function formatQciNum(value) {
  const number = toNum(value);
  return number === null ? "—" : String(Math.round(number));
}

function formatFlowFromMB(value) {
  const number = toNum(value);
  if (number === null) return "—";
  return number >= 1024
    ? `${(number / 1024).toFixed(2)}GB`
    : `${number.toFixed(2)}MB`;
}

export function extractPackageName(data) {
  return String(data?.packageName || data?.result?.packageName || "").trim();
}

export function assertSuccessfulUsage(data) {
  const code = String(data?.code ?? "");
  const hasUsagePayload = Array.isArray(data?.resources) || Array.isArray(data?.unshared);
  if (data?.ok === false || (code && code !== "0000") || (!code && !hasUsagePayload)) {
    throw new Error(data?.msg || "查询失败");
  }
  return data;
}

function pickByIndex(items, index) {
  return Array.isArray(items) && items.length > index ? items[index] : null;
}

function normalizeDetails(details) {
  return Array.isArray(details) ? details.filter(Boolean) : [];
}

function detailKey(detail) {
  if (detail?.feePolicyId) return `feePolicyId:${detail.feePolicyId}`;
  return `mix:${detail?.addupItemCode}|${detail?.feePolicyName}|${detail?.endDate}|${detail?.flowType}|${detail?.total}`;
}

function mergeDetails(first, second) {
  const merged = [];
  const seen = new Set();

  for (const detail of [...normalizeDetails(first), ...normalizeDetails(second)]) {
    const key = detailKey(detail);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(detail);
  }

  return merged;
}

function mergeBlock(data, index) {
  const resource = pickByIndex(data?.resources, index);
  const unshared = pickByIndex(data?.unshared, index);
  const details = mergeDetails(resource?.details, unshared?.details);

  const block = { ...unshared, ...resource, details };
  const hasUsage = index > 0 && (toNum(block.userResource) !== null || toNum(block.remainResource) !== null);
  return details.length || hasUsage ? block : null;
}

function flowTypeLabel(flowType) {
  if (flowType === "1") return "通用流量";
  if (flowType === "2") return "专属流量";
  if (flowType === "3") return "其他流量";
  return flowType ? `流量(${flowType})` : "流量";
}

function flowTypeMeta(flowType, unlimited) {
  let label = "未知";
  if (flowType === "1") label = "通用";
  else if (flowType === "2") label = "专属";
  else if (flowType === "3") label = "其他";

  return {
    label,
    tone: unlimited ? "positive" : "neutral",
  };
}

function shareMeta(typeMark) {
  if (typeMark === "0") return { label: "共享", tone: "positive" };
  if (typeMark === "1") return { label: "非共享", tone: "neutral" };
  return null;
}

function flowTypeRank(flowType) {
  if (flowType === "1") return 1;
  if (flowType === "2") return 2;
  if (flowType === "3") return 3;
  return 9;
}

function buildCountCard(resource, kind) {
  const voice = kind === "voice";
  const unit = voice ? "分钟" : "条";
  const format = (value) => value === null ? "—" : `${Math.round(value)}${unit}`;
  const used = toNum(resource.userResource);
  const remaining = toNum(resource.remainResource);
  const remain = remaining === null ? null : Math.max(0, remaining);
  const total = used === null || remain === null ? null : used + remain;
  return {
    id: kind,
    kind,
    title: voice ? "语音" : "短信",
    amounts: { used, total, remain },
    subtitle: "（已用）",
    mainValue: format(used),
    smallTotal: `总：${format(total)}`,
    unlimited: false,
    percent: total > 0 ? clamp((used / total) * 100, 0, 100) : null,
    canUseText: `剩：${format(remain)}`,
  };
}

function buildFlowCard(detail) {
  const unlimited = String(detail?.limited) === "1";
  const flowType = String(detail?.flowType ?? "").trim();
  const used = toNum(detail?.use);
  const total = toNum(detail?.total);
  const remain = toNum(detail?.remain);
  const capacity = total > 0 ? total : used !== null && remain !== null ? used + remain : null;
  const percent = used !== null && capacity > 0 ? clamp((used / capacity) * 100, 0, 100) : null;
  const typeMeta = flowTypeMeta(flowType, unlimited);
  const sharing = unlimited ? shareMeta(detail?.typemark) : null;
  const badges = [
    { key: "flow-type", text: typeMeta.label, tone: typeMeta.tone },
    sharing
      ? { key: "sharing", text: sharing.label, tone: sharing.tone }
      : null,
    {
      key: "limit",
      text: unlimited ? "无限量" : "有上限",
      tone: unlimited ? "unlimited" : "neutral",
    },
  ].filter(Boolean);

  return {
    id: `flow:${detailKey(detail)}`,
    kind: "flow",
    title: detail?.feePolicyName?.trim() || flowTypeLabel(flowType),
    amounts: { used, total: unlimited ? null : total, remain: unlimited ? null : remain },
    mainValue: formatFlowFromMB(used),
    smallTotal: unlimited
      ? "总量：∞"
      : total !== null
        ? `总：${formatFlowFromMB(total)}`
        : "总量：—",
    unlimited,
    percent: unlimited ? 100 : percent,
    canUseText: unlimited
      ? ""
      : `剩：${remain === null ? "—" : formatFlowFromMB(remain)}`,
    hideCanUseLine: unlimited,
    badges,
    flowTypeRank: flowTypeRank(flowType),
    flowLimitedKey: unlimited ? 0 : 1,
  };
}

function cardSortRank(card) {
  if (card.kind === "voice") return 0;
  if (card.kind === "sms") return 5;
  return 1000 + (card.flowTypeRank ?? 9) * 100 + (card.flowLimitedKey ?? 1) * 10;
}

export function buildCardsFromOcs(data) {
  const cards = [];
  const flowResource = mergeBlock(data, 0);
  const voiceResource = mergeBlock(data, 1);
  const smsResource = mergeBlock(data, 2);

  if (voiceResource) cards.push(buildCountCard(voiceResource, "voice"));
  if (smsResource) cards.push(buildCountCard(smsResource, "sms"));

  if (flowResource) {
    for (const detail of flowResource.details) {
      if (String(detail?.elemType) !== "3" || detail?.hide === true) continue;
      cards.push(buildFlowCard(detail));
    }
  }

  cards.sort((first, second) => {
    const rankDifference = cardSortRank(first) - cardSortRank(second);
    return rankDifference || String(first.title).localeCompare(String(second.title), "zh-CN");
  });

  for (const card of cards) {
    delete card.flowTypeRank;
    delete card.flowLimitedKey;
  }
  return cards;
}
