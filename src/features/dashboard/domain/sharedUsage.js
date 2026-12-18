import { normalizeMaskedMobile } from "../../../domain/accounts.js";

const RESOURCES = {
  flow: { index: 0, elemType: "3", label: "流量" },
  voice: { index: 1, elemType: "1", label: "语音" },
  sms: { index: 2, elemType: "2", label: "短信" },
};

function amount(value) {
  if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function formatSharedFlow(mb) {
  if (mb == null) return "—";
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  if (mb > 0 && mb < 0.01) return "<0.01 MB";
  return `${Number(mb.toFixed(2))} MB`;
}

export function formatSharedAmount(kind, value) {
  if (value == null) return "—";
  if (kind === "flow") return formatSharedFlow(value);
  return `${Math.round(value)} ${kind === "voice" ? "分钟" : "条"}`;
}

function byUsage(a, b) {
  return (b.used ?? -1) - (a.used ?? -1);
}

function readMembers(source) {
  // The OCS summary uses viceCardList, but packages commonly use viceCardlist.
  const rows = [source?.viceCardList, source?.viceCardlist]
    .find((list) => Array.isArray(list) && list.length);
  if (!rows) return [];
  // The primary card and the signed-in number are independent.
  const singlePrimary = rows.filter((row) => String(row?.viceCardflag) === "1").length === 1;
  return rows.flatMap((row, index) => {
    if (!row || typeof row !== "object") return [];
    const number = normalizeMaskedMobile(String(row.usernumber ?? ""));
    const used = amount(row.use);
    if (!number && used === null) return [];
    return [{
      id: index,
      number: number || `号码 ${index + 1}`,
      primary: singlePrimary && String(row.viceCardflag) === "1",
      current: String(row.currentLoginFlag) === "1",
      used,
    }];
  }).sort(byUsage);
}

function visibleShared(item) {
  return item && !["true", "1"].includes(String(item.hide)) && String(item.typemark) !== "1";
}

function readPackages(source, kind, fromShareData) {
  const { elemType, label } = RESOURCES[kind];
  const details = Array.isArray(source?.details) ? source.details : [];
  const occurrences = new Map();
  return details.flatMap((item, index) => {
    if (!visibleShared(item)) return [];
    // A package can inherit its type. Only untyped shareData defaults to flow.
    const type = item.elemType ?? source.elemType ?? (fromShareData ? "3" : elemType);
    if (String(type) !== elemType) return [];
    const members = readMembers(item);
    if (!fromShareData && members.length < 2 && String(item.typemark) !== "0") return [];
    const name = [item.feePolicyName, item.addUpItemName]
      .find((text) => typeof text === "string" && text.trim())?.trim();
    if (!name && !members.length) return [];
    // One policy can grant several independently expandable allowances.
    const key = JSON.stringify([kind, item.feePolicyId, item.addupItemCode, name, item.endDate]);
    const occurrence = occurrences.get(key) ?? 0;
    occurrences.set(key, occurrence + 1);
    return [{
      id: `${key}:${occurrence}`,
      repeated: occurrence > 0,
      name: name || `${label}包 ${index + 1}`,
      used: amount(item.use),
      total: amount(item.total),
      unlimited: String(item.limited) === "1",
      members,
    }];
  });
}

// Only combine packages when the same set of cards can be matched unambiguously.
// Two different numbers can have the same mask. Never merge by row position.
function combinePackages(packages) {
  if (!packages.length || packages.some((pack) => pack.repeated)) return [];
  const first = packages[0].members;
  if (packages.length === 1) return first;
  const totals = new Map(first.map((member) => [member.number, { ...member }]));
  for (const pack of packages.slice(1)) {
    const numbers = new Set(pack.members.map((member) => member.number));
    if (numbers.size !== pack.members.length || numbers.size !== first.length) return [];
    for (const member of pack.members) {
      const total = totals.get(member.number);
      if (!total || !normalizeMaskedMobile(member.number)) return [];
      total.used = total.used === null || member.used === null ? null : total.used + member.used;
      total.primary ||= member.primary;
      total.current ||= member.current;
    }
  }
  return [...totals.values()].sort(byUsage);
}

export function buildSharedUsage(data, kind = "flow") {
  const resource = data?.resources?.[RESOURCES[kind].index];
  const group = visibleShared(resource) ? resource : null;
  const shared = data?.shareData;
  const summary = visibleShared(shared) && String(shared.elemType ?? "3") === RESOURCES[kind].elemType
    ? readMembers(shared) : [];
  const groupMembers = group?.elemType == null || String(group.elemType) === RESOURCES[kind].elemType
    ? readMembers(group) : [];
  // The same allowances may appear under both shareData and resources. Pick one
  // source for the breakdown, and never add it to an existing per-number summary.
  const sharedPacks = visibleShared(shared) ? readPackages(shared, kind, true) : [];
  const hasUsage = (pack) => pack.members.length >= 2 && pack.members[0].used !== null;
  const fallback = sharedPacks.some(hasUsage) ? [] : readPackages(group, kind, false);
  const packages = fallback.some(hasUsage) || !sharedPacks.length ? fallback : sharedPacks;
  const members = summary.length >= 2 && summary[0].used !== null ? summary
    : groupMembers.length >= 2 && groupMembers[0].used !== null ? groupMembers
      : combinePackages(packages);
  const cardCount = Math.max(members.length, ...packages.map((pack) => pack.members.length));
  if (cardCount < 2 || (members[0]?.used == null && !packages.some((pack) => pack.members[0]?.used != null))) {
    return null;
  }
  const totalUsed = members.length && members.every((member) => member.used !== null)
    ? members.reduce((sum, member) => sum + member.used, 0)
    : null;
  return { members, totalUsed, packages, cardCount };
}

export function buildSharedOverview(data, cards = []) {
  const groups = {};
  let cardCount = 0;
  for (const kind of Object.keys(RESOURCES)) {
    const breakdown = buildSharedUsage(data, kind);
    cardCount = Math.max(cardCount, breakdown?.cardCount ?? 0);
    // A plan-wide voice/SMS allowance is useful context, never a per-card value.
    const plan = kind === "flow" ? null : cards.find((card) => card.kind === kind)?.amounts;
    groups[kind] = { breakdown, plan: plan?.used != null || plan?.remain != null ? plan : null };
  }
  return cardCount > 1 ? { cardCount, groups } : null;
}
