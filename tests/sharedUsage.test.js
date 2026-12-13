import assert from "node:assert/strict";
import test from "node:test";
import { buildSharedUsage, formatSharedFlow } from "../src/features/dashboard/domain/sharedUsage.js";

const primary = { usernumber: "131****0001", use: "512.00", viceCardflag: "1", currentLoginFlag: "0" };
const secondary = { usernumber: "132****0002", use: "1536", viceCardflag: "0", currentLoginFlag: "1" };
const inactive = { usernumber: "133****0003", use: "0", viceCardflag: "0", currentLoginFlag: "0" };

test("共享合计只计算一次，按用量排序，区分当前号码和主卡", () => {
  const viceCardList = [primary, inactive, secondary];
  const detail = {
    feePolicyName: "共享包", elemType: "3", typemark: "0", limited: "1",
    use: "2048.00", total: "0", viceCardlist: viceCardList,
  };
  const usage = buildSharedUsage({
    shareData: { viceCardList, details: [detail] },
    resources: [{ details: [detail, { use: 40000, viceCardlist: [primary] }] }],
  });
  assert.equal(usage.totalUsed, 2048);
  assert.deepEqual(usage.members.map((m) => [m.used, m.primary, m.current]), [
    [1536, false, true], [512, true, false], [0, false, false],
  ]);
  assert.equal(usage.packages[0].unlimited, true);
  assert.equal(usage.packages[0].members[0].number, secondary.usernumber);
  assert.equal(viceCardList[0], primary);
});

test("只保留可见的共享流量包，分包数据独立于汇总", () => {
  const pack = { elemType: 3, typemark: 0, feePolicyName: "共享流量", use: "10", total: "1024" };
  const usage = buildSharedUsage({
    shareData: {
      viceCardList: [primary, secondary],
      details: [
        null, { ...pack, hide: true }, { ...pack, elemType: 1 }, { ...pack, typemark: 1 },
        { ...pack, viceCardlist: [{ ...secondary, use: "10" }, { ...primary, use: 0 }] },
      ],
    },
  });
  assert.equal(usage.packages.length, 1);
  assert.deepEqual(usage.packages[0].members.map((m) => m.used), [10, 0]);
  assert.equal(usage.packages[0].total, 1024);
  assert.equal(usage.totalUsed, 2048);
});

test("独享、无数据或无效响应不生成入口，有效零值不会被丢弃", () => {
  for (const shareData of [null, {}, { viceCardList: [primary] }, { viceCardList: [{}, null, inactive] }]) {
    assert.equal(buildSharedUsage({ shareData }), null);
  }
  const data = { shareData: { viceCardList: [inactive, { ...primary, use: 0 }] } };
  assert.equal(buildSharedUsage(data).totalUsed, 0);
  data.shareData.viceCardList[1].use = "不可用";
  assert.equal(buildSharedUsage(data).totalUsed, null);
  assert.equal(formatSharedFlow(null), "—");
  assert.equal(formatSharedFlow(0), "0 MB");
  assert.equal(formatSharedFlow(278), "278 MB");
  assert.equal(formatSharedFlow(1536), "1.50 GB");
});

test("界面模型不包含完整号码、姓名或接口的用户标识", () => {
  const privateRow = { ...primary, usernumber: "13100000001", userMobile: "privateValue", userMobileKey: "privateKey" };
  const viceCardList = [privateRow, secondary];
  const usage = buildSharedUsage({
    shareData: { userName: "privateName", viceCardList, details: [{ feePolicyName: "流量", viceCardlist: viceCardList }] },
  });
  assert.equal(usage.members[1].number, "131****0001");
  assert.doesNotMatch(JSON.stringify(usage), /13100000001|private/);
});

test("同一资费下的多个流量包独立展开，重新排序或更新用量时标识保持稳定", () => {
  const shared = (details) => buildSharedUsage({ shareData: { viceCardList: [primary, secondary], details } });
  const a = { feePolicyId: "plan", addupItemCode: "day", feePolicyName: "共享包", use: "10" };
  const b = { ...a, addupItemCode: "night" };
  const initial = shared([a, b, a]).packages;
  const refreshed = shared([{ ...b, use: "20" }, a]).packages;
  assert.equal(new Set(initial.map((pack) => pack.id)).size, 3);
  assert.equal(refreshed[0].id, initial[1].id);
  assert.equal(refreshed[1].id, initial[0].id);
});
