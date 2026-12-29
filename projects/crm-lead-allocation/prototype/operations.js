"use strict";
let rankLive = false,
  currentRank,
  exemptDraft;
const previews = new Map();
const taskHashes = ["#cc-leads", "#tmk-leads", "#handoff", "#new-cc-stock"];
const groupRoute = () =>
  `<a class="routeLink" target="_blank" rel="noopener" href="../../crm-channel-lead-routing/prototype/index.html">${t("渠道分组规则 ↗|Channel groups ↗")}</a>`;
const zoneLabel = () => "UTC+" + zones[db.line];
const asDay = (offset = 0) => now(offset).slice(0, 10);
const stamp = () =>
  new Date(Date.now() + zones[db.line] * 3600000)
    .toISOString()
    .slice(0, 19)
    .replace("T", " ");
function scheduleTip() {
  const v = pending();
  return t(
    v?.status === 3
      ? "审批已通过，" +
          v.date +
          " 00:00 生效|Approved. Effective " +
          v.date +
          " 00:00"
      : v
        ? "审批中，仍执行生效版。|In review. The live version still applies."
        : "修改后即时试算。审批通过后，业务线当地次日 00:00 生效。|Edits update the preview. Approved policies take effect at the next local midnight.",
  );
}
function policyBanner() {
  return `<div class="row policyInfo"><span>${scheduleTip()}</span>${task < 2 ? groupRoute() : btn("tab:5", "查看版本 →|View versions →", "link")}</div>`;
}
function rankSnapshot(p) {
  const v = rankLive ? live() : pending(),
    x = rankLive ? live().rule : d;
  const old = rankLive && p === 2 && !x.handoffNew;
  const slot = old ? "19:00" : "22:30";
  const key = db.line + "-" + p;
  const signature = JSON.stringify([x, live().id, v?.id, asDay()]);
  let preview = previews.get(key);
  if (!rankLive && preview?.signature !== signature) {
    preview = { signature, when: stamp(), no: (preview?.no || 0) + 1 };
    previews.set(key, preview);
  }
  const version = rankLive
    ? old
      ? t("原承接规则 · R|Original · R") + (book.handoffRev || 1)
      : "V" + v.id
    : (v
        ? "V" + v.id + " · " + t(states[v.status])
        : t("草稿 · 基于 V|Draft · based on V") + live().id) +
      " · P" +
      preview.no;
  const when = rankLive ? liveCalc(p) : preview.when;
  const effect = rankLive
    ? old && book.handoffUpdated > asDay() + " 00:00"
      ? book.handoffUpdated
      : asDay() + " 00:00"
    : p === 2 && !x.handoffNew
      ? t("仅试算 · 未启用|Preview only · off")
      : v?.status === 3
        ? v.date + " 00:00"
        : t("审批通过后次日 00:00|Midnight after approval");
  const rows = names[p]
    .map((name, i) => {
      const manual = x[personalKey(memberOf(name), weightKeys[p])] !== inherit;
      return {
        i,
        name,
        s: old ? previousHandoff[i] : weightFor(x, p, i),
        auto: old ? previousHandoff[i] : score(p, i, x),
        source: old
          ? "原梯度|Original tier"
          : manual
            ? "手动|Manual"
            : "自动|Auto",
      };
    })
    .sort((a, b) => b.s - a.s || a.i - b.i);
  const valid =
    old ||
    ([0, 1, 2]
      .map((j) => x["w" + (3 * p + j)])
      .every((v) => Number.isInteger(v) && v >= 0 && v <= 100) &&
      weightSum(p, x) === 100);
  return { p, version, when, effect, slot, rows, old, live: rankLive, valid };
}
function liveCalc(p) {
  const active = live();
  if (p === 2 && !active.rule.handoffNew) return asDay(-1) + " 19:00";
  const run = asDay(-1) + " 22:30";
  return active.approvedAt > run ? active.approvedAt : run;
}
function rankCard(p) {
  const snap = (currentRank = rankSnapshot(p));
  const { old, slot, version, when, effect, rows, valid } = snap;
  const times =
    t("当地每日 " + slot + " 算权|Daily calculation at " + slot) +
    " · " +
    zoneLabel();
  const fields = [
    [rankLive ? "计算时间|Calculated" : "试算时间|Previewed", when],
    ["版本|Version", esc(version)],
    ...(!rankLive ? [["生效版计算时间|Live calculation", liveCalc(p)]] : []),
    ["生效时间|Effective", effect],
  ];
  const body = `<div class="row"><div class="choice">${[pending() ? "送审版|Submitted" : "草稿试算|Preview", "生效版|Live"].map((label, i) => `<button data-act="rankMode:${i}" aria-pressed="${+rankLive === i}">${t(label)}</button>`).join("")}</div><small>${times}</small></div>
 <div class="rankMeta">${fields.map(([k, v]) => `<div><small>${t(k)}</small><b>${v}</b></div>`).join("")}</div>
`;
  const description = old
    ? "按原承接权重排序。免转移、资格与档期另行校验。|Original handoff order. Exemptions and availability apply."
    : "按采用权重排序。手动值只影响本任务，仍校验资格与容量。|Ordered by applied weight. Eligibility and capacity still apply.";
  return box(
    "候选人评分|Candidate scores",
    body +
      (valid
        ? "<small>" +
          t(description) +
          "</small>" +
          rows.map((a, j) => rankRow(p, a, snap, j + 1)).join("") +
          (rankLive
            ? btn("rankMode:0", "查看试算排名 →|Open preview →", "link")
            : btn(
                "testtask",
                p === 2
                  ? "试算新策略 →|Test new matching →"
                  : "进入进线试算 →|Open simulator →",
                "link",
              ))
        : note(
            "本组各权重须为 0–100 整数，合计 100% 后才可试算和导出。|Use whole numbers from 0 to 100 totaling 100% to preview and export.",
            "bad",
          )),
    operator()
      ? btn("exportRanks", "导出排名 ↓|Export ranks ↓", "", !valid)
      : "",
  );
}
function exportRanks() {
  const r = currentRank;
  if (!operator() || !r?.valid || tab !== 2 || task !== r.p) return;
  const { p, rows, old } = r;
  const columns = [
    "业务线|Business Line",
    "任务|Task",
    "版本|Version",
    "排名类型|View",
    "时区|Time zone",
    "计算或试算时间|Calculated or previewed",
    "生效时间|Effective",
    "排名|Rank",
    "人员|Name",
    "主组织|Group",
    ...(old ? [] : metrics.slice(p * 3, p * 3 + 3).map((a) => a[0])),
    old ? "系统梯度|Tier" : "系统分|Score",
    "来源|Source",
    "采用权重|Applied weight",
  ];
  const grid = [
    columns.map((c) => t(c)),
    ...rows.map((a, j) => [
      t(lines[db.line]),
      t(tasks[p]),
      r.version,
      t(r.live ? "生效版|Live" : "试算|Preview"),
      zoneLabel(),
      r.when,
      r.effect,
      j + 1,
      a.name,
      memberOf(a.name).group === 1 ? "A" : "B",
      ...(old ? [] : matrix[p][a.i]),
      a.auto,
      t(a.source),
      a.s,
    ]),
  ];
  try {
    const wb = XLSX.utils.book_new(),
      ws = XLSX.utils.aoa_to_sheet(grid);
    ws["!cols"] = columns.map((c, i) => ({
      wch: [2, 5, 6].includes(i)
        ? 34
        : Math.min(48, Math.max(15, t(c).length * 2)),
    }));
    XLSX.utils.book_append_sheet(wb, ws, "Ranking");
    XLSX.writeFile(
      wb,
      [
        t(lines[db.line]),
        t(tasks[p]),
        r.version,
        r.when.replaceAll(":", "-"),
      ].join("_") + ".xls",
      { bookType: "biff8" },
    );
    notify("已生成排名文件|Ranking file generated");
  } catch {
    notify("导出失败，请重新尝试|Export failed. Please retry.");
  }
}
function exemptionPanel() {
  const who = names[1].filter((n, i) => book.exempt?.[i]);
  return `<div class="row line"><div><b>${t("TMK 不接受二次分配|TMKs keeping their bookings")}</b><small>${who.join("、") || t("无人豁免|No exemptions")} · ${t("仅影响本人后续预约，沿用原承接设置|Applies to their future bookings under both rules")}</small></div>${btn("exemptions", operator() ? "按人设置|Manage TMKs" : "查看设置|View TMKs")}</div>`;
}
function showExemptions() {
  $("#modal").innerHTML =
    `<div class="stack"><div class="row"><h2>${t("不接受二次分配|Keep own bookings")}</h2>${btn("cancel", "关闭|Close", "link")}</div>
 <b>${t(lines[db.line])} · ${t("预约承接分配 → 规则设置|Handoffs → Rule settings")}</b>
 ${note("沿用原规则权限。保存后立即用于新确认或新改期的预约，原负责人继续跟进。双岗人员仍可承接其他 TMK 的预约。|Saved settings apply immediately to new confirmations and reschedules. Dual-role CCs can still receive other handoffs.", "soft")}
 ${names[1].map((name, i) => `<label class="row line"><span>${name} · ${memberOf(name).role}</span><span class="flex"><input aria-label="${name}" type="checkbox" data-exempt="${i}" ${exemptDraft[i] ? "checked" : ""} ${operator() ? "" : "disabled"}>${t("本人保留预约|Keep bookings")}</span></label>`).join("")}
 <div class="row">${tag("R" + (book.handoffRev || 1))}${operator() ? btn("saveExempt", "保存承接设置|Save handoff settings", "primary", true) : ""}</div></div>`;
  if (!$("#modal").open) $("#modal").showModal();
}
function operationsAction(a, n) {
  if (a === "rankMode") {
    rankLive = n === "1";
    showWeights();
  } else if (a === "exportRanks") exportRanks();
  else if (a === "stockLimits") {
    tab = 0;
    if (location.protocol !== "file:")
      history.replaceState(
        null,
        "",
        location.pathname + location.search + "#stockLimits",
      );
    render();
    $("#stockLimits").scrollIntoView({ block: "center" });
  } else if (a === "exemptions") {
    dialog = "exemptions";
    exemptDraft = names[1].map((_, i) => !!book.exempt?.[i]);
    showExemptions();
  } else if (a === "saveExempt" && operator() && dialog === "exemptions") {
    book.handoffUpdated = stamp();
    book.exempt = exemptDraft.slice();
    book.handoffRev = (book.handoffRev || 1) + 1;
    closeModal();
    store();
    render();
    notify("已保存，仅应用于后续预约|Saved for subsequent bookings");
  } else if (a === "exception") {
    tab = 3;
    sim = { ...fresh(), ...failureCases[+n][1] };
    render();
  } else return false;
  return true;
}
document.addEventListener("change", (e) => {
  const id = e.target.dataset.exempt;
  if (id == null || !operator() || dialog !== "exemptions") return;
  exemptDraft[+id] = e.target.checked;
  $('[data-act="saveExempt"]').disabled = !exemptDraft.some(
    (v, i) => v !== !!book.exempt?.[i],
  );
});
const failureCases = [
  ["首分无人|No lead takers", { staff: 6, n: 1 }],
  ["指定组无人|Empty target group", { channel: 3, n: 1 }],
  ["预约无人|No handoff takers", { event: 4, staff: 4 }],
  ["预约重试耗尽|Retries exhausted", { event: 4, staff: 4, attempt: 6 }],
  ["会议取消失败|Cancellation failed", { event: 4, meeting: 2 }],
  ["状态未同步|Unknown status", { event: 4, guard: 8 }],
  ["临近开课|Imminent booking", { event: 4, staff: 4, window: 1 }],
  ["首呼改派无人|No reassignment", { event: 7, staff: 4 }],
];
function exceptions() {
  return `<div class="line stack"><h3>${t("异常场景试算|Exception scenarios")}</h3><div class="actions">${failureCases.map(([l], i) => btn("exception:" + i, l)).join("")}</div><small>${t("选择场景会重置本次试算条件。|Selecting a case resets the simulation inputs.")}</small></div>`;
}
function handoffInputs() {
  const idx = sim.tmk ?? 0;
  const currentCC = sim.event === 5 && !sim.holder;
  return (
    (sim.event === 5
      ? picker("holder", "改期前负责人|Owner before change", [
          "Mai · 已转交 CC|Mai · Assigned CC",
          "原 TMK|Original TMK",
        ])
      : "") +
    (currentCC ? "" : picker("tmk", "当前负责的 TMK|Current TMK", names[1])) +
    `<div class="row"><small>${t(currentCC ? "已转交 CC，优先保留原承接人|Recheck the current CC first" : book.exempt?.[idx] ? "已设为本人保留|Keeps own bookings" : "参与二次分配|Eligible for handoff")}</small>${btn("exemptions", "查看免转移设置|TMK settings", "link")}</div>` +
    picker("window", "预约状态|Booking status", [
      "有效 · 距开始超过 5 分钟|Valid · over 5 minutes left",
      "5 分钟内开始|Starts within 5 minutes",
      "缺少预约时间|Missing time",
      "已开始或已结束|Started or ended",
    ]) +
    sample("attempt", "本次匹配轮次|Matching attempt", 1, 6)
  );
}
