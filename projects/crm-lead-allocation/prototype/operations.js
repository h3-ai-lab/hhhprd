"use strict";
let currentRank, exemptDraft;
const taskHashes = ["#cc-leads", "#tmk-leads", "#handoff", "#new-cc-stock"];

const groupRoute = () =>
  btn("channelGroups", "渠道分组规则 →|Channel groups →", "routeLink link");
function openGroups() {
  if (db.user === 3) return;
  const modal = $("#modal");
  const title = t("渠道分配到小组|Assign channels to groups");
  dialog = "channelGroups";
  modal.innerHTML = `<div class="row groupHeader"><b>${t("业务线|Business Line")} · ${t(lines[db.line])}</b><button data-act="cancel" class="link" aria-label="${t("关闭|Close")}">✕</button></div><iframe title="${title}" src="channel-groups.html"></iframe>`;
  if (!modal.open) modal.showModal();
}
window.addEventListener("message", (e) => {
  const frame = $("#modal iframe");
  if (
    dialog !== "channelGroups" ||
    !frame ||
    e.source !== frame.contentWindow ||
    e.origin !== (location.protocol === "file:" ? "null" : location.origin) ||
    !e.data
  )
    return;
  const { action, rules, height } = e.data;
  if (action === "groupsReady") {
    e.source.postMessage(
      {
        action: "loadGroups",
        line: ["VN", "TH", "MY", "ID", "SG", "SA"][db.line],
        en: db.en,
        editable: operator(),
        rules: book.groupRules,
      },
      location.protocol === "file:" ? "*" : location.origin,
    );
  } else if (action === "groupsResize" && Number.isFinite(height)) {
    frame.style.height = Math.max(174, Math.ceil(height)) + "px";
  } else if (action === "groupsCancel") {
    closeModal();
  } else if (action === "groupsSave" && operator() && Array.isArray(rules)) {
    book.groupRules = rules;
    store();
    closeModal();
    notify("渠道分组规则已保存|Channel group rules saved");
  }
});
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
        : "修改只保存到草稿。审批通过后，业务线当地次日 00:00 生效。|Changes stay in draft until the next local midnight after approval.",
  );
}
function policyBanner() {
  return `<div class="row policyInfo"><span>${scheduleTip()}</span>${task < 2 ? groupRoute() : btn("tab:4", "查看版本 →|View versions →", "link")}</div>`;
}
function ccIdentity(name, x) {
  const i = names[0].indexOf(name);
  if (i < 0) return "new";
  const kind = status(i, x);
  return kind === "demote" ? "new" : kind;
}
function identityLabel(name, x) {
  if (!memberOf(name)?.role.includes("CC")) return "TMK";
  return {
    new: "新 CC|New CC",
    old: "老 CC|Established CC",
    promote: "老 CC · 今日达标|Established CC · qualified today",
  }[ccIdentity(name, x)];
}
function identityBlock(name, x) {
  if (!memberOf(name)?.role.includes("CC")) return "";
  return {
    old: "",
    promote:
      "今日仍接存量 · 等待新线索权重|Stock today · awaiting new lead weights",
    new: "新 CC · 不接新线索|New CC · no new leads",
  }[ccIdentity(name, x)];
}
const reviewers = (by) => [1, 4].filter((i) => i !== by);
function canReview(v) {
  return !!(
    v?.status === 2 &&
    v.by !== db.user &&
    admin() &&
    (v.reviewers || reviewers(v.by)).includes(db.user)
  );
}
function approversPanel(by) {
  const v = pending(),
    who = (v?.reviewers ?? reviewers(by))
      .map((i) => t(users[i]).split(" · ")[0])
      .join("、");
  if (!who)
    return note(
      "无可用审批人，请联系权限管理员。|No eligible reviewer. Contact your administrator.",
      "warn",
    );
  if (v?.status === 3)
    return box(
      "审批已完成|Review complete",
      `<b>${t(users[v.reviewer])}</b><small>${scheduleTip()}</small>`,
    );
  return box(
    v ? "本次审批人|Reviewers" : "提交后由谁审批？|Who reviews this request?",
    `<div class="flex"><b>${who}</b><span>${t("本业务线管理员 · 任一人处理即结束|Business Line admins · first decision is final")}</span></div><small>${t("提交后生成 CRM 待办，并通过 Lark 私聊发送审批卡片。审批人点击卡片进入本页核对差异。申请人不能自审。|A CRM task and a private Lark card link each reviewer to this comparison. No self-approval.")}</small>`,
  );
}
function rankSnapshot(p) {
  const x = live().rule,
    old = p === 2 && !x.handoffNew,
    slot = old ? "19:00" : "22:30",
    version = old
      ? t("原承接规则 · R|Original · R") + (book.handoffRev || 1)
      : "V" + live().id,
    when = liveCalc(p),
    effect =
      old && book.handoffUpdated > asDay() + " 00:00"
        ? book.handoffUpdated
        : asDay() + " 00:00";
  const rows = names[p]
    .map((name, i) => {
      const manual = x[personalKey(memberOf(name), weightKeys[p])] !== inherit;
      return {
        i,
        name,
        s: old ? previousHandoff[i] : weightFor(x, p, i),
        auto: old ? originalTiers[i] : score(p, i, x),
        source: old
          ? previousHandoff[i] !== originalTiers[i]
            ? "手动|Manual"
            : "原梯度|Original tier"
          : manual
            ? "手动|Manual"
            : "自动|Auto",
      };
    })
    .filter((a) => p === 2 || !identityBlock(a.name, x))
    .sort((a, b) => b.s - a.s || a.i - b.i);
  return { p, version, when, effect, slot, rows, old, valid: !!rows.length };
}
function liveCalc(p) {
  const active = live();
  if (p === 2 && !active.rule.handoffNew) return asDay(-1) + " 19:00";
  const run = asDay(-1) + " 22:30";
  return active.approvedAt > run ? active.approvedAt : run;
}
function rankCard(p) {
  const snap = (currentRank =
    p < 2
      ? dailyForecast()[p]
      : { ...rankSnapshot(p), date: asDay(), line: db.line });
  const { version, when, effect, slot } = snap;
  const rows = snap.rows.filter((a) => canSeeEstimate(a.name));
  const excluded =
    p === 2
      ? []
      : (p === 0 ? [...names[0], ...stockNames] : names[p]).filter(
          (name) => canSeeEstimate(name) && identityBlock(name, live().rule),
        );
  const rule =
    p === 0
      ? `<div class="row"><b>${t("仅老 CC 可接新线索|Established CCs only")}</b>${btn("tab:1", "查看 CC 身份 →|Eligibility →", "link")}</div><small>${t("新 CC 不进入排名。手动调权、指定导入或兼任 TMK 均不能绕过资格。|New CCs are excluded even with manual weights, directed imports or a TMK role.")}</small>`
      : "";
  return box(
    "生效权重排名|Live weight ranking",
    `
 <div class="row">${tag(version, "good")}<small>${t("每日 " + slot + " 计算|Daily at " + slot)} · ${zoneLabel()}</small></div>
 <div class="rankMeta"><div><small>${t("计算时间|Calculated")}</small><b>${when}</b></div><div><small>${t("生效时间|Effective")}</small><b>${effect}</b></div></div>
 ${p < 2 ? forecastHeading(snap) : `<small>${t("新老 CC 均可承接。自动匹配要求承接权重大于 0、档期可用且有剩余额度。新线索权重不参与。|New and established CCs can receive bookings with a positive handoff weight, an available slot and remaining capacity. Lead weights are independent.")}</small>`}
 ${rows.map((a, j) => rankRow(p, a, snap, j + 1)).join("") || note("当前无人具备接收资格|No eligible members", "soft")}
 ${rule}<small>${t(p === 2 ? "按生效承接权重排序。修改草稿不影响当前排名。|Ranked by live handoff weight. Draft edits do not affect this ranking." : "排名与预计获得均使用生效配置。修改草稿不影响今天的分配。|Ranks and estimates use live settings. Draft edits do not affect today’s routing.")}</small>
 ${excluded.length ? `<div class="line stack"><h3>${t("暂不接收新线索|Not receiving new leads")}</h3>${excluded.map((n) => `<div class="row"><span>${n}</span>${tag(identityBlock(n, live().rule), "warn")}</div>`).join("")}</div>` : ""}`,
    operator()
      ? btn("exportRanks", "导出排名 ↓|Export ranks ↓", "", !rows.length)
      : "",
  );
}
function exportRanks() {
  const r = currentRank;
  if (!operator() || !r?.valid || tab !== 2 || task !== r.p) return;
  if (
    r.date !== asDay() ||
    r.line !== db.line ||
    r.version !== rankSnapshot(r.p).version ||
    localStorage.getItem(key) !== JSON.stringify(db)
  ) {
    notify(
      "排名数据已更新，请刷新后再导出|Ranking data changed. Refresh before exporting.",
    );
    return;
  }
  const { p, rows, old } = r;
  const columns = [
    "业务线|Business Line",
    "任务|Task",
    "版本|Version",
    "排名类型|View",
    "时区|Time zone",
    "计算时间|Calculated",
    "生效时间|Effective",
    "排名|Rank",
    "人员|Name",
    "主组织|Group",
    "身份|Status",
    ...(old ? [] : metrics.slice(p * 3, p * 3 + 3).map((a) => a[0])),
    old ? "系统梯度|Tier" : "系统分|Score",
    "来源|Source",
    "采用权重|Applied weight",
    ...(p < 2
      ? [
          "今日入池预估（条）|Pool forecast (leads)",
          "按权重（条）|By weight (leads)",
          "预计获得（条）|Expected (leads)",
        ]
      : []),
  ];
  const grid = [
    columns.map((c) => t(c)),
    ...rows.map((a, j) => [
      t(lines[db.line]),
      t(tasks[p]),
      r.version,
      t("生效版|Live"),
      zoneLabel(),
      r.when,
      r.effect,
      j + 1,
      a.name,
      memberOf(a.name).group === 1 ? "A" : "B",
      t(identityLabel(a.name, live().rule)),
      ...(old ? [] : matrix[p][a.i]),
      a.auto,
      t(a.source),
      a.s,
      ...(p < 2 ? [r.volume ?? "—", a.raw ?? "—", a.expected ?? "—"] : []),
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
  if (a === "channelGroups") openGroups();
  else if (a === "exportRanks") exportRanks();
  else if (a === "forecast" && +n < 2 && operator()) {
    tab = 0;
    task = +n;
    render();
    const field = $("[data-input=plan]");
    field.scrollIntoView({ block: "center" });
    field.focus({ preventScroll: true });
    field.select();
  } else if (a === "stockLimits") {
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
