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
const stockFields = {
  received: "当日已收存量|Received today",
  load: "其他负载|Other workload",
  due: "待首呼|First calls due",
  orders: "合格成交|Qualifying orders",
};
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
            ? "公海暂无可分配线索，调大「可选线索数」可模拟新线索入池。|The pool is empty. Increase Available leads to simulate arrivals."
            : "";
  const people = stockNames.map((name, i) => {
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
      (s.channel === 3 || (s.channel && s.channel !== i + 1)
        ? "不在授权小组|Outside group"
        : orders >= x.orders
          ? "已升级，停止补发|Promoted · stop batches"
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
      quota,
      reason,
      got: 0,
    };
  });
  let next = s.rotation;
  const order = [];
  for (let j = 0; j < s.amount; j++) {
    const winner = [next, 1 - next].find(
      (i) => !people[i].reason && people[i].got < people[i].quota,
    );
    if (winner == null) break;
    people[winner].got++;
    order.push(people[winner].name);
    next = 1 - winner;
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
          : `从 ${stockNames[s.rotation]} 开始，按人轮流分配|Rotate from ${stockNames[s.rotation]}`),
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
      a.orders,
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
    <div id="stockPreview" class="stack"></div></div><div id="stockRows"></div>`;
}
function showStock() {
  const errors = issues(d, true);
  if (errors.length) {
    $("#stockPreview").innerHTML = note(errors.join(" · "), "bad");
    $("#stockRows").innerHTML = "";
    return;
  }
  const q = { ...fresh(), ...stockArgs(), stock: d.age + 1 },
    r = stockRun(d, q);
  $("#stockPreview").innerHTML = box(
    "首批分配预览|First batch preview",
    `<div class="hint">${t("两名新人当班，尚未接收线索。公海有 15 条符合条件的存量。|Two new CCs are on shift with no prior workload and 15 eligible existing leads.")}</div>
    ${stockTotals(r)}
    ${d.stockAuto ? stockTurns(r) : note(r.blocked)}
    <div class="row line"><span>${t("默认总量|Default total")} <b>${d.total}</b></span>${btn("people:0", "查看个人上限|Individual limits", "link")}</div>
    <div class="row">${btn("tab:1", "CC 身份|CC eligibility", "link")}${btn("stockTest", "试算首批与补发 →|Simulate batches →", "primary")}</div>`,
    tag("均匀轮转|Round robin", "good"),
  );
  const expanded = $("#stockRows details")?.open;
  $("#stockRows").innerHTML = box(
    "人员明细|CC breakdown",
    stockTable(r) + help("stockCount"),
  );
  if (expanded) $("#stockRows details").open = true;
}
function stockTotals(r) {
  return `<div class="trio">${[...r.people.map((a) => [a.name, a.got]), [t("留在公海|Left in pool"), r.left]].map(([name, n], i) => `<div class="segment ${["cc", "tmk", "soft"][i]}"><b>${name}</b><span class="big">${n}</span></div>`).join("")}</div>`;
}
function stockTurns(r) {
  return r.order.length
    ? `<div class="turns">${r.order.map((n, i) => `<span class="${n === "Vy" ? "cc" : "tmk"}">${i + 1} · ${n}</span>`).join("")}</div>`
    : "";
}
function stockInputs() {
  return `<div class="stock-layout">${box(
    "进线条件|Input conditions",
    `${picker("event", "事件|Event", events)}
    <div class="half">${picker("source", "来源|Source", sources)}${picker("guard", "客户状态|Customer status", stockGuards())}
    ${sample("stock", "用户注册天数|Days since registration", 0, 9999)}${sample("amount", "可选线索数|Available leads", 0, 100)}
    ${picker("channel", "渠道范围|Channel scope", channels)}${picker("condition", "人员状态|Staff availability", stockStates)}</div>
    ${picker("rotation", "轮转起点|Start with", stockNames)}${help("batch")}${help("stockCount")}
    ${stockNames
      .map(
        (n, i) =>
          `<div class="stack line"><div class="row"><b>${n} · ${t("小组|Group")} ${i ? "B" : "A"}</b>${btn("calls:" + i, "模拟完成首呼|Simulate calls", "link", !sim["due" + i])}</div><div class="half">${Object.entries(
            stockFields,
          )
            .map(([k, v]) => sample(k + i, v, 0, 9999))
            .join("")}</div></div>`,
      )
      .join("")}
    <div class="row line">${btn("reset", "恢复条件|Reset")}${btn("task:" + stockTask, "返回存量设置|Back to batch settings", "link")}</div>`,
  )}
    <div id="result" class="stack"></div></div>`;
}
function stockResult() {
  const r = stockRun(d, sim);
  const main = box(
    t("第 |Round ") + sim.round + t(" 轮试算|"),
    `${stockTotals(r)}
    ${r.blocked ? note(r.blocked) : !r.order.length ? note("本轮没有可接人员，请查看各人原因。|No eligible CCs. See individual reasons below.") : ""}
    <div class="stack">${r.people
      .map(
        (
          a,
        ) => `<div class="line stack"><div class="row"><b>${a.name}</b>${tag(a.reason || (a.got === a.quota ? "本轮已满|Batch limit reached" : "本轮线索已分完|No more leads this round"), a.reason ? "warn" : "good")}</div>
    <div class="hint">${t("本轮分配前|Before assignment")} · ${t("每批上限|Batch cap")} ${d.stockBatch} · ${t("存量剩余|Daily room")} ${a.daily === "∞" ? "∞" : Math.max(0, a.daily - a.received)} · ${t("总量剩余|Overall room")} ${Math.max(0, a.total - a.received - a.load)} · ${t("待首呼|Calls due")} ${a.due}</div></div>`,
      )
      .join("")}</div>
    ${r.order.length ? `<div class="line"><h3>${t("本轮接收顺序|Assignment order")}</h3>${stockTurns(r)}</div>` : ""}
    <div class="row line"><small>${t("不写入分配记录|No changes applied")}</small>${btn("stockNext", "继续下一轮|Next round", "primary", !r.order.length)}</div>`,
    tag(
      d.stockAuto
        ? "自动分配开启|Automatic routing on"
        : "自动分配关闭|Automatic routing off",
      d.stockAuto ? "good" : "warn",
    ),
  );
  $("#result").innerHTML = main;
  stockNames.forEach((n, i) => {
    const b = $('[data-act="calls:' + i + '"]');
    if (b) b.disabled = !sim["due" + i];
  });
}
function nextStock() {
  const r = stockRun(d, sim);
  if (!r.order.length) return;
  r.people.forEach((a, i) => {
    sim["received" + i] += a.got;
    sim["due" + i] += a.got;
  });
  sim.rotation = r.next;
  sim.amount = r.left;
  sim.round++;
}
