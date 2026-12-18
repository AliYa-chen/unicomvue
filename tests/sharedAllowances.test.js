import assert from "node:assert/strict";
import test from "node:test";
import {
  buildSharedOverview,
  buildSharedUsage,
  formatSharedAmount,
} from "../src/features/dashboard/domain/sharedUsage.js";
import { buildCardsFromOcs } from "../src/features/dashboard/domain/usage.js";

const main = { usernumber: "13100000001", viceCardflag: "1" };
const other = { usernumber: "132****0002", currentLoginFlag: "1" };
const members = (a, b) => [{ ...main, use: a }, { ...other, use: b }];
const flow = { feePolicyName: "共享流量", elemType: 3, typemark: "0", viceCardlist: members(500, 0) };
const voice = {
  feePolicyName: "全国通话", feePolicyId: "a", addupItemCode: "base", elemType: "1",
  typemark: 0, use: 12, total: 500, viceCardlist: members("5", "7"),
};
const bonus = {
  ...voice, addupItemCode: "bonus", use: 5, total: 250, viceCardlist: members(5, 0).reverse(),
};
const sms = { feePolicyName: "短信包", elemType: 2, typemark: 0, viceCardList: members("0", "4") };
const overview = (data) => buildSharedOverview(data, buildCardsFromOcs(data));

test("多包按脱敏号码匹配，不混入独享、隐藏、重复来源或套餐合计", () => {
  const result = overview({
    shareData: { viceCardList: members(500, 0), details: [flow, sms] },
    resources: [
      { details: [flow] },
      { userResource: 680, remainResource: 70, details: [
        voice, bonus, { ...voice, typemark: "1" }, { ...voice, hide: true }, { ...voice, hide: "1" },
      ] },
      { userResource: 4, remainResource: 96, details: [sms] },
    ],
    unshared: [null, { details: [voice] }, { details: [sms] }],
  });
  const { groups } = result;
  assert.equal(result.cardCount, 2);
  assert.equal(groups.flow.breakdown.totalUsed, 500);
  assert.equal(groups.voice.breakdown.totalUsed, 17);
  assert.equal(groups.voice.plan.used, 680);
  assert.deepEqual(groups.voice.breakdown.members.map((m) => [m.number, m.used, m.primary, m.current]), [
    ["131****0001", 10, true, false], ["132****0002", 7, false, true],
  ]);
  assert.equal(groups.voice.breakdown.packages.length, 2);
  assert.equal(groups.voice.breakdown.packages[0].members[0].used, 7);
  assert.equal(groups.sms.breakdown.totalUsed, 4);
  assert.equal(groups.sms.breakdown.packages.length, 1);
  assert.deepEqual(groups.sms.breakdown.members.map((m) => m.used), [4, 0]);
  assert.doesNotMatch(JSON.stringify(result), /13100000001/);
});

test("语音或短信单独共享也可以展开，资源组分卡汇总优先于分包", () => {
  const data = { resources: [null, { viceCardList: members(5, 0), details: [voice, bonus] }] };
  const result = overview(data);
  assert.equal(result.cardCount, 2);
  assert.equal(result.groups.flow.breakdown, null);
  assert.equal(result.groups.voice.breakdown.totalUsed, 5);
  assert.equal(result.groups.sms.breakdown, null);
  assert.equal(overview({ shareData: { details: [sms] } }).groups.sms.breakdown.totalUsed, 4);
  assert.equal(overview({ resources: [null, { details: [{ ...voice, typemark: 1 }] }] }), null);
  assert.equal(overview({ resources: [null, { details: [{ ...voice, viceCardlist: members(1, 0).slice(0, 1) }] }] }), null);
});

test("只返回套餐数据时不分摊，缺失值保持为空，零用量完整保留", () => {
  const data = {
    shareData: { viceCardList: members(0, 0) },
    resources: [
      null,
      { userResource: 17, remainResource: 733, details: [{ elemType: 1, use: 17 }] },
      { userResource: 0, details: [{ elemType: 2 }] },
    ],
  };
  const { groups } = overview(data);
  assert.equal(groups.voice.breakdown, null);
  assert.deepEqual(groups.voice.plan, { used: 17, remain: 733, total: 750 });
  assert.equal(groups.sms.breakdown, null);
  assert.deepEqual(groups.sms.plan, { used: 0, remain: null, total: null });
  assert.equal(groups.flow.breakdown.totalUsed, 0);
  assert.equal(formatSharedAmount("voice", 17), "17 分钟");
  assert.equal(formatSharedAmount("sms", 0), "0 条");
  assert.equal(formatSharedAmount("sms", null), "—");
  assert.equal(formatSharedAmount("flow", 2048), "2.00 GB");
});

test("部分用量缺失、分包号码集合不一致或脱敏号码重合时不推算合计", () => {
  const read = (...details) => buildSharedUsage({ resources: [null, { details }] }, "voice");
  const partial = read(voice, { ...bonus, viceCardlist: members("", 0) });
  assert.equal(partial.totalUsed, null);
  assert.deepEqual(partial.members.map((m) => m.used), [7, null]);
  for (const viceCardlist of [
    members(1, 0).slice(1),
    [{ ...main, use: 1 }, { ...main, use: 2 }],
    [{ ...other, use: 3 }, { usernumber: "130****1234", use: 2 }],
    [{ use: 1 }, { use: 2 }],
  ]) {
    const result = read(voice, { ...bonus, viceCardlist });
    assert.deepEqual(result.members, []);
    assert.equal(result.totalUsed, null);
    assert.equal(result.packages.length, 2);
  }
});

test("所有卡片详情与余量一致，单位切换不依赖已格式化字符串", () => {
  const data = {
    resources: [
      { details: [
        { ...flow, feePolicyId: "one", limited: "1", use: 52132.16, total: 0 },
        { ...flow, feePolicyId: "two", limited: "0", use: null, total: 1024, remain: 1024 },
      ] },
      { userResource: 17, remainResource: 733 },
      { userResource: 4, remainResource: 96 },
    ],
  };
  const [talk, messages, unlimited, quota] = buildCardsFromOcs(data);
  assert.deepEqual(talk.amounts, { used: 17, total: 750, remain: 733 });
  assert.equal(messages.smallTotal, "总：100条");
  assert.deepEqual(messages.amounts, { used: 4, total: 100, remain: 96 });
  assert.deepEqual(unlimited.amounts, { used: 52132.16, total: null, remain: null });
  assert.deepEqual(quota.amounts, { used: null, total: 1024, remain: 1024 });
  assert.equal(quota.percent, null);
});

test("相同资源标识的重复明细不累加，明确标记的语音汇总不会当作流量", () => {
  const result = overview({ resources: [null, { details: [voice, { ...voice }] }] });
  const talk = result.groups.voice.breakdown;
  assert.equal(talk.totalUsed, null);
  assert.equal(talk.packages.length, 2);
  assert.deepEqual(talk.members, []);
  const voiceOnly = overview({ shareData: { elemType: "1", viceCardList: members(3, 4) } });
  assert.equal(voiceOnly.groups.flow.breakdown, null);
  assert.equal(voiceOnly.groups.voice.breakdown.totalUsed, 7);
  assert.equal(overview({ resources: [{ details: [voice] }] }), null);
  assert.equal(overview({ shareData: { hide: true, viceCardList: members(1, 2), details: [voice] } }), null);
});

test("分包继承分类，忽略单位冲突的记录，只有空号码列表时改用有效来源", () => {
  const inherited = { ...voice, elemType: undefined, viceCardList: [] };
  const shared = overview({ shareData: { elemType: 1, details: [inherited] } });
  assert.equal(shared.groups.voice.breakdown.totalUsed, 12);
  assert.equal(shared.groups.flow.breakdown, null);

  const result = overview({
    shareData: { details: [{ ...voice, viceCardlist: members(null, "") }] },
    resources: [null, { details: [voice, sms] }, { ...voice, viceCardList: members(1, 2) }],
  });
  assert.equal(result.groups.voice.breakdown.totalUsed, 12);
  assert.equal(result.groups.voice.breakdown.packages.length, 1);
  assert.equal(result.groups.sms.breakdown, null);
});

test("已用量为零的套餐仍可查阅，流量包缺少总量和余量时不显示已用百分百", () => {
  const data = {
    shareData: { viceCardList: members(2, 1) },
    resources: [{ details: [{ ...flow, use: 3 }] }, null, { userResource: 0 }],
  };
  const cards = buildCardsFromOcs(data);
  assert.equal(cards.find(({ kind }) => kind === "flow").percent, null);
  assert.deepEqual(overview(data).groups.sms.plan, { used: 0, remain: null, total: null });
});
