"use strict";
const stockNames = ["Vy", "Nam"];
const sources = [
  "公海存量|Existing pool leads",
  "回收后允许自动分配|Recycled · auto-assign allowed",
  "回收后仅可领取|Recycled · manual claims only",
];
const stockStates = [
  "正常当班|On shift",
  "Vy 请假|Vy on leave",
  "Nam 未当班|Nam off shift",
  "全员休息|All off shift",
  "Vy 停用|Vy disabled",
  "Nam 禁接|Nam blocked",
  "Vy 为排除的原负责人|Vy excluded as former owner",
  "Vy 已调岗失权|Vy no longer authorized",
];
const stockArgs = () => ({
  event: 9,
  amount: 15,
  rotation: 0,
  source: 0,
  condition: 0,
  round: 1,
  received0: 0,
  received1: 0,
  load0: 0,
  load1: 0,
  due0: 0,
  due1: 0,
  orders0: 0,
  orders1: 0,
});
const stockGuards = () => [
  ...guards,
  "已有负责人|Already owned",
  "冻结中|Frozen",
  "回收冷却期|Cooling off",
  "注册日期缺失|Missing registration date",
  "支付链接过期保护中|Post-expiry payment protection",
];
function stockRun(x, q) {
  const s = { ...stockArgs(), ...q };
  const blocked = !x.stockAuto
    ? "当前策略未开启新人自动分配|Automatic batches are off"
    : s.source === 2
      ? "该公海仅允许主动领取|This pool only allows manual claims"
      : s.guard
        ? stockGuards()[s.guard]
        : s.stock <= x.age
          ? "用户注册天数未超过门槛|Too few days since registration"
          : !s.amount
            ? "公海暂无可分配线索。|No eligible leads in pool."
            : "";
  const roster = s.roster || stockNames;
  const people = roster.map((name, i) => {
    const received = s["received" + i],
      load = s["load" + i],
      due = s["due" + i],
      orders = s["orders" + i];
    const daily = capFor(x, name, "stockDaily"),
      total = capFor(x, name, "total");
    const quota = Math.max(
      0,
      Math.min(x.stockBatch, daily - received, total - received - load),
    );
    const reason =
      (s.amount ? blocked : "") ||
      (s.channel === 3 || (s.channel && s.channel !== memberOf(name).group)
        ? "不在授权小组|Outside group"
        : ccIdentity(name, x) === "old"
          ? "已切换到新线索，停止补发|New-lead routing active · stock stopped"
          : s.condition === 3 ||
              (!i && [1, 4, 6, 7].includes(s.condition)) ||
              (i && [2, 5].includes(s.condition))
            ? stockStates[s.condition]
            : received >= daily
              ? "已达存量日上限|Daily limit reached"
              : received + load >= total
                ? "每人总量已满|Overall limit reached"
                : due
                  ? `还有 ${due} 条未首呼|${due} first calls due`
                  : blocked);
    return {
      name,
      daily: daily === Infinity ? "∞" : daily,
      total,
      received,
      load,
      due,
      orders,
      qualifiedToday: orders >= x.orders && ccIdentity(name, x) === "promote",
      quota,
      reason,
      got: 0,
    };
  });
  let next = s.rotation;
  const order = [];
  for (let j = 0; j < s.amount; j++) {
    const winner = people
      .map((_, i) => (i + next) % people.length)
      .find((i) => !people[i].reason && people[i].got < people[i].quota);
    if (winner == null) break;
    people[winner].got++;
    order.push(people[winner].name);
    next = (winner + 1) % people.length;
  }
  const owner = order[0] || "—",
    state = order.length ? 0 : s.guard === 9 ? 3 : 4;
  const left = s.guard === 9 ? 0 : s.amount - order.length;
  const steps = [
    [events[9], sources[s.source]],
    [
      "用户注册天数|Days since registration",
      s.guard === 12
        ? stockGuards()[12]
        : `${s.stock} 天，要求超过 ${x.age} 天|${s.stock} days, must exceed ${x.age} days`,
    ],
    [
      "分配结果|Decision",
      blocked ||
        (!order.length
          ? "无人符合条件，留在公海|No eligible CC. Keep in pool"
          : `从 ${roster[s.rotation]} 开始，按人轮流分配|Rotate from ${roster[s.rotation]}`),
    ],
    ["接收人|Recipient", owner],
    [
      "本轮限制|Limits before assignment",
      `每批 ${x.stockBatch} 条，每日默认 ${x.stockDaily} 条，总量默认 ${x.total} 条，个人设置优先。待首呼须为 0。|Batch cap ${x.stockBatch}, default daily cap ${x.stockDaily}, default total ${x.total}. Individual limits apply first. No outstanding first calls allowed.`,
    ],
  ];
  return {
    state,
    owner,
    p: -1,
    rows: [],
    people,
    order,
    next,
    left,
    steps,
    blocked,
  };
}
function stockTable(r) {
  return table(
    [
      "人员|CC",
      "存量上限 / 总量|Daily / total cap",
      "当日已收存量|Received today",
      "其他负载|Other workload",
      "待首呼|Calls due",
      "合格成交|Orders",
      "本批接收|This batch",
      "判断结果|Decision",
    ],
    r.people.map((a) => [
      a.name,
      a.daily == null ? "—" : a.daily + " / " + a.total,
      a.received,
      a.load,
      a.due,
      a.qualifiedToday
        ? a.orders +
          "<small>" +
          t(
            "今日达标，仍按原额度接存量|Qualified today · original stock limits",
          ) +
          "</small>"
        : a.orders,
      tag(String(a.got), a.got ? "good" : ""),
      t(
        a.reason ||
          (a.got === a.quota
            ? "本轮已满|Batch limit reached"
            : "本轮线索已分完|No more leads this round"),
      ),
    ]),
  );
}
function stockPage() {
  return `<div class="half">${box(
    "分批派发设置|Batch settings",
    `<p class="hint">${t("在班新人按人均匀轮转，个人待首呼清零后再补发。派发不看业绩分，也不占新线索配额。|New CCs on shift take turns. Each CC receives another batch after completing their first calls. Performance weights and new-lead quotas do not apply.")}</p>` +
      field("stockAuto") +
      '<div class="line">' +
      field("age", true) +
      "</div>" +
      `<div class="row line"><small>${t("默认每日 " + d.stockDaily + " 条 · 每批 " + d.stockBatch + " 条|Defaults · " + d.stockDaily + " daily · " + d.stockBatch + " per batch")}</small>${btn("stockLimits", "到总量与配额修改 →|Edit in Volume & quotas →", "link")}</div>` +
      help("age") +
      help("batch"),
    tag(
      d.stockAuto ? "已开启|On" : "已关闭|Off",
      d.stockAuto ? "good" : "warn",
    ),
  )}
    ${box("接收资格|Eligibility", `<small>${t("新 CC 达标当天仍按剩余额度接存量。次日权重生效时，停止补发存量并切换至新线索和预约承接。已接客户继续跟进。|Qualified CCs keep their remaining stock allowance for the day. When next-day weights take effect, stock refills stop and new leads and handoffs begin. Existing customers stay assigned.")}</small>${btn("tab:1", "查看 CC 身份 →|CC eligibility →", "link")}`, vtag(live()))}</div>`;
}
