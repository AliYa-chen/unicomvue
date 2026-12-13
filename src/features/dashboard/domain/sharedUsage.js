import { normalizeMaskedMobile } from "../../../domain/accounts.js";

function megabytes(value) {
  if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) return null;
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

export function formatSharedFlow(mb) {
  if (mb == null) return "—";
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  if (mb > 0 && mb < 0.01) return "<0.01 MB";
  return `${Number(mb.toFixed(2))} MB`;
}

function readMembers(rows) {
  if (!Array.isArray(rows)) return [];
  // The primary card and the signed-in number are independent in the OCS response.
  const singlePrimary = rows.filter((row) => String(row?.viceCardflag) === "1").length === 1;
  return rows.flatMap((row, index) => {
    if (!row || typeof row !== "object") return [];
    const number = normalizeMaskedMobile(String(row.usernumber ?? ""));
    const used = megabytes(row.use);
    if (!number && used === null) return [];
    return [{
      id: index,
      number: number || `号码 ${index + 1}`,
      primary: singlePrimary && String(row.viceCardflag) === "1",
      current: String(row.currentLoginFlag) === "1",
      used,
    }];
  }).sort((a, b) => (b.used ?? -1) - (a.used ?? -1));
}

export function buildSharedUsage(data) {
  const shared = data?.shareData;
  // The summary uses viceCardList, but each package uses viceCardlist.
  // Never add resources[] to the summary. It also contains individual usage.
  const members = readMembers(shared?.viceCardList);
  if (members.length < 2 || members[0].used === null) return null;
  const totalUsed = members.every((member) => member.used !== null)
    ? members.reduce((sum, member) => sum + member.used, 0)
    : null;
  const details = Array.isArray(shared.details) ? shared.details : [];
  const occurrences = new Map();
  const packages = details.flatMap((item) => {
    if (!item || item.hide === true || String(item.typemark) === "1") return [];
    if (item.elemType != null && String(item.elemType) !== "3") return [];
    const name = [item.feePolicyName, item.addUpItemName]
      .find((text) => typeof text === "string" && text.trim())?.trim();
    if (!name) return [];
    // A policy can contain several allowances. Keep each accordion independently
    // addressable across refreshes, even when the server reorders its rows.
    const key = JSON.stringify([item.feePolicyId, item.addupItemCode, name]);
    const occurrence = occurrences.get(key) ?? 0;
    occurrences.set(key, occurrence + 1);
    return [{
      id: `${key}:${occurrence}`,
      name,
      used: megabytes(item.use),
      total: megabytes(item.total),
      unlimited: String(item.limited) === "1",
      members: readMembers(item.viceCardlist),
    }];
  });

  return { members, totalUsed, packages };
}
