"use strict";
// Only the stable account key is used for overrides. Display names come from the sample roster.
const members = [
  ["Ngọc", "cc01", 1, "CC"],
  ["Mai", "cc02", 1, "CC"],
  ["Linh", "cc03", 2, "CC + TMK"],
  ["Hà", "cc04", 2, "CC"],
  ["Trang", "tmk01", 1, "TMK"],
  ["Bình", "tmk02", 1, "TMK"],
  ["Duy", "tmk03", 2, "TMK"],
  ["Vy", "cc05", 1, "CC"],
  ["Nam", "cc06", 2, "CC"],
].map(([name, id, group, role], index) => ({ name, id, group, role, index }));
const limitKeys = ["c", "m", "a", "stockDaily", "total"],
  weightKeys = ["wc", "wm", "wa"];
const memberFields = {},
  inherit = -1,
  unlimited = -2;
const personalHash = "#personal";
const roleOptions = {
  new: "新 CC|New CC",
  old: "老 CC|Established CC",
  tmk: "TMK",
};
const activeRoles = new Set(Object.keys(roleOptions));
function matchesRole(u) {
  if (u.role.includes("TMK") && activeRoles.has("tmk")) return true;
  if (!u.role.includes("CC")) return false;
  return activeRoles.has(
    ccIdentity(u.name, live().rule) === "new" ? "new" : "old",
  );
}
function roleCaption() {
  if (activeRoles.size === 3) return t("全部身份|All roles");
  if (!activeRoles.size) return t("请选择身份|Select roles");
  return Object.keys(roleOptions)
    .filter((key) => activeRoles.has(key))
    .map((key) => t(roleOptions[key]))
    .join(" / ");
}
function rolePicker() {
  return `<details id="rolePicker"><summary aria-label="${t("身份筛选|Filter roles")}"><span>${roleCaption()}</span></summary>
  <div role="group" aria-label="${t("身份|Roles")}">${Object.entries({
    all: "全选|Select all",
    ...roleOptions,
  })
    .map(
      ([key, label]) =>
        `<label><input type="checkbox" data-role-filter="${key}">${t(label)}</label>`,
    )
    .join("")}</div></details>`;
}
function syncRoles() {
  const picker = $("#rolePicker");
  if (!picker) return;
  picker.querySelector("summary span").textContent = roleCaption();
  for (const el of picker.querySelectorAll("[data-role-filter]")) {
    const key = el.dataset.roleFilter;
    el.checked = key === "all" ? activeRoles.size === 3 : activeRoles.has(key);
    el.indeterminate =
      key === "all" && activeRoles.size > 0 && activeRoles.size < 3;
  }
}
document.addEventListener("change", (e) => {
  const key = e.target.dataset.roleFilter;
  if (!key) return;
  for (const role of key === "all" ? Object.keys(roleOptions) : [key]) {
    if (e.target.checked) activeRoles.add(role);
    else activeRoles.delete(role);
  }
  refreshMembers();
});
function closeRolePicker(e) {
  const picker = $("#rolePicker");
  if (picker?.open && !picker.contains(e.target)) picker.open = false;
}
document.addEventListener("pointerdown", closeRolePicker);
document.addEventListener("focusin", closeRolePicker);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#rolePicker")?.open) {
    $("#rolePicker").open = false;
    $("#rolePicker summary").focus();
  }
});
let orgFilter = 0,
  personSearch = "",
  personFilter = 0,
  personMode = 0,
  editor,
  upload,
  fileSeq = 0;
const personalKey = (u, k) => "u_" + u.id + "_" + k;
const memberOf = (name) => members.find((u) => u.name === name);
const applicable = (u, k) =>
  k === "total" || u.role.includes(["m", "wm"].includes(k) ? "TMK" : "CC");
const weighted = (k) => weightKeys.includes(k);
const memberLabel = (k) =>
  weighted(k) ? tasks[weightKeys.indexOf(k)] : fields[k][0];
function setupMembers() {
  for (const u of members)
    for (const k of [...limitKeys, ...weightKeys]) {
      if (!applicable(u, k)) continue;
      const id = personalKey(u, k),
        label = memberLabel(k).split("|");
      memberFields[id] = k;
      fields[id] = [
        u.name +
          " · " +
          label[0] +
          (weighted(k) ? "权重" : "") +
          "|" +
          u.name +
          " · " +
          label[1] +
          (weighted(k) ? " weight" : ""),
      ];
      initial[id] = inherit;
    }
}
function personalText(k, v) {
  return v === inherit
    ? t(weighted(k) ? "自动|Auto" : "默认|Default")
    : v === unlimited
      ? t("不限|Unlimited")
      : String(v);
}
function capFor(x, name, k) {
  const v = x[personalKey(memberOf(name), k)] ?? inherit;
  return v === inherit ? x[k] : v === unlimited ? Infinity : v;
}
function weightFor(x, p, i) {
  const u = memberOf(names[p][i]),
    w = x[personalKey(u, weightKeys[p])] ?? inherit;
  return w === inherit ? score(p, i, x) : w;
}
function hasLeadRoute(x, p) {
  if ((p === 0 && (!x.cc || x.cut === "00:00")) || (p === 1 && x.cc === 100))
    return false;
  return names[p].some((name, i) => {
    const ci = names[0].indexOf(name);
    return (
      (ci < 0 || status(ci, x) === "old") &&
      capFor(x, name, "total") > 0 &&
      capFor(x, name, limitKeys[p]) > 0 &&
      weightFor(x, p, i) > 0
    );
  });
}
function resetFilters() {
  for (const key of Object.keys(roleOptions)) activeRoles.add(key);
  orgFilter = personFilter = 0;
  personSearch = "";
}
function resetMembers() {
  resetFilters();
  personMode = 0;
  fileSeq++;
}
const ownKeys = (u) =>
  Object.keys(memberFields).filter((key) => key.startsWith("u_" + u.id + "_"));
function personalPanel() {
  return `<section class="card stack" id="personal">
 <div class="row"><div><h2>${t("个人接收上限与权重|Individual limits & weights")}</h2><small>${t("个人设置优先，未设置的项目跟随业务线。所有任务共用每人总量。|Individual settings take priority. Other fields follow Business Line defaults. All tasks share the total cap.")}</small></div>
 <div class="actions">${edit() ? btn("importPeople", "批量导入|Import settings") : ""}${btn("tab:4", "查看差异 →|Review changes →", "link")}</div></div>
 <div class="row"><div class="choice">${["接收上限|Daily limits", "分配权重|Weights"].map((v, i) => `<button data-act="peopleMode:${i}" aria-pressed="${personMode === i}">${t(v)}</button>`).join("")}</div>
 <div class="actions personalFilters">${rolePicker()}${choose("org", ["全部组织|All groups", "小组 A|Group A", "小组 B|Group B"], orgFilter, "主组织|Primary group")}
 <input type="search" id="personSearch" placeholder="${t(operator() ? "姓名或 CRM 账号|Name or CRM account" : "姓名|Name")}" aria-label="${t(operator() ? "姓名或 CRM 账号|Name or CRM account" : "姓名|Name")}" value="${esc(personSearch)}">
 ${choose("personalFilter", ["全部人员|All people", "有个人设置|Overrides", "全部默认|Defaults only"], personFilter, "配置状态|Settings")}${btn("clearPeople", "重置|Reset", "link")}</div></div>
 <small>${t(d.handoffNew ? "草稿采用新预约选人策略，审批生效后执行。|New handoff matching will apply after approval and activation." : "预约承接沿用原规则。启用新策略后才使用此处的预约上限和承接权重。|Original handoffs remain in use. These limits and weights apply once new matching is active.")} ${btn("task:2", "查看预约策略 →|View handoff settings →", "link")}</small>
 <div id="memberRows"></div>
 <div class="row"><small id="memberLegend"></small></div></section>`;
}
function memberCell(u, k) {
  if (!applicable(u, k)) return "—";
  const block = identityBlock(u.name, live().rule);
  if (k === "stockDaily" && !block)
    return '<span class="muted">' + t("不接存量|Not eligible") + "</span>";
  if (block && ["c", "wc", "m", "wm"].includes(k))
    return tag(
      ccIdentity(u.name, live().rule) === "promote"
        ? "今日仍接存量|Stock today"
        : "不接新线索|Ineligible",
      "warn",
    );
  const v = d[personalKey(u, k)];
  if (weighted(k)) {
    const p = weightKeys.indexOf(k),
      i = names[p].indexOf(u.name);
    const auto =
      i < 0 || weightSum(p, live().rule) !== 100
        ? "—"
        : score(p, i, live().rule).toFixed(2);
    return (
      (v === inherit ? auto : tag(String(v), v === 0 ? "bad" : "")) +
      "<small>" +
      t(
        v === inherit
          ? "自动|Auto"
          : "手动 · 系统 " + auto + "|Manual · Auto " + auto,
      ) +
      "</small>"
    );
  }
  if (v === inherit)
    return `<span class="defaultCap">${t("默认|Default")} ${d[k] === "" ? "—" : d[k]}</span>`;
  return tag(
    v === 0 ? "0 · 禁接|0 · Blocked" : personalText(k, v),
    v === 0 ? "bad" : "",
  );
}
function refreshMembers() {
  if (!$("#memberRows")) return;
  syncRoles();
  const list = members.filter(
    (u) =>
      matchesRole(u) &&
      (!orgFilter || u.group === orgFilter) &&
      (u.name + " " + (operator() ? u.id : ""))
        .toLowerCase()
        .includes(personSearch.trim().toLowerCase()) &&
      (!personFilter ||
        ownKeys(u).some((key) => d[key] !== inherit) === (personFilter === 1)),
  );
  const keys = personMode ? weightKeys : limitKeys;
  $("#memberRows").innerHTML = list.length
    ? table(
        [
          operator() ? "人员 / CRM 账号|Name / CRM account" : "人员|Name",
          "主组织 · 岗位|Group · Role",
          ...keys.map((k) =>
            k === "stockDaily" ? "新人存量|New CC stock" : memberLabel(k),
          ),
          "操作|Action",
        ],
        list.map((u) => [
          `<b>${u.name}</b><small>${operator() ? u.id : ""}</small>`,
          t(u.group === 1 ? "小组 A|Group A" : "小组 B|Group B") +
            "<small>" +
            t(identityLabel(u.name, live().rule)) +
            (u.role.includes("+") ? " + TMK" : "") +
            "</small>",
          ...keys.map((k) => memberCell(u, k)),
          btn("person:" + u.index, edit() ? "编辑|Edit" : "查看|View", "link"),
        ]),
      )
    : note(
        !activeRoles.size
          ? "请选择至少一种身份。|Select at least one role."
          : "未找到匹配人员，请调整筛选条件。|No matching people. Adjust your filters.",
        "soft",
      );
  $("#memberLegend").textContent = t(
    personMode
      ? "显示采用的权重。手动值仅替代对应任务的系统分，0 停接该任务。新人存量均匀轮转。|Applied weight. A manual value replaces the score for that task only. Zero blocks it. New CC batches rotate equally."
      : "按人、按当地日计算。预约单位为场，其他为条。不限仍受总量约束，横线表示岗位不适用。|Per person, per local day. Bookings count by session. Unlimited tasks still share the total. A dash means not applicable.",
  );
}
function jumpPeople() {
  $("#personal")?.scrollIntoView({ block: "start" });
}
function personalDialog() {
  const u = editor.u;
  const row = (k) => {
    const v = editor.values[k],
      isW = weighted(k),
      p = weightKeys.indexOf(k);
    const i = isW ? names[p].indexOf(u.name) : -1;
    const ref = isW
      ? i < 0 || weightSum(p, live().rule) !== 100
        ? "—"
        : score(p, i, live().rule).toFixed(2)
      : d[k];
    const opts = isW
      ? ["系统自动|Auto", "手动覆盖|Manual"]
      : [
          "跟随默认|Default",
          "个人设置|Custom",
          ...(k === "total" ? [] : ["不限|Unlimited"]),
        ];
    const mode = v === inherit ? 0 : v === unlimited ? 2 : 1;
    return `<div class="personalField"><div>${t(memberLabel(k))}<small>${t(isW ? "系统分|Auto score" : "业务线默认|Default")} · ${ref === "" ? "—" : ref}${k === "wa" ? " · " + t("原权重 |Original ") + (previousHandoff[i] ?? 0) : ""}</small></div>
  ${choose("use_" + k, opts, mode, memberLabel(k), !edit())}
  ${mode === 1 ? `<input aria-label="${t(memberLabel(k))} ${t("个人值|Override")}" data-individual="${k}" type="number" value="${esc(v)}" min="0" max="${isW ? 100 : 999}" step="${isW ? ".01" : 1}" required ${edit() ? "" : "disabled"}>` : `<b>${mode === 2 ? t(opts[2]) : ref === "" ? "—" : ref}</b>`}</div>`;
  };
  return `<div class="row"><h2>${u.name}${operator() ? " · " + u.id : ""}</h2>${tag(u.role)}${btn("cancel", "关闭|Close", "link")}</div>
 ${editor.only !== "wa" && identityBlock(u.name, live().rule) ? note("当前不接新线索。设置额度或权重不会改变资格，达标并取得次日权重后才可接收。|Not eligible for new leads. Overrides cannot bypass qualification and next-day weights.", "warn") : ""}
 ${editor.only ? tag(memberLabel(editor.only)) : `<div class="choice">${["接收上限|Daily limits", "分配权重|Weights"].map((v, i) => `<button data-act="editorMode:${i}" aria-pressed="${editor.mode === i}">${t(v)}</button>`).join("")}</div>`}
 ${editor.only === "wa" ? note(d.handoffNew ? "此项只改变新策略的预约承接权重。|This change affects new handoff matching only." : "原二次分配仍在使用。此值在新策略启用并审批生效后才参与选人。|Original matching is selected. This weight requires activation and approval.", "soft") : ""}
 <small>${t(editor.mode ? "手动设为 0 即停接该任务。范围 0–100，最多两位小数。恢复自动后采用最新系统分。无资格时不参与分配。|Zero stops this task. Manual weights range from 0 to 100 with up to two decimals. Auto uses the latest score. Eligibility still applies." : "个人设置可高于或低于默认值。0 禁接，不限仍受总量约束。预约按场，其他按条。|Overrides can be above or below defaults. Zero blocks. Unlimited tasks share the total cap. Bookings count by session.")}</small>
 <div>${(editor.only ? [editor.only] : editor.mode ? weightKeys : limitKeys)
   .filter((k) => applicable(u, k))
   .map(row)
   .join("")}</div>
 <div id="personalError" role="alert"></div>
 ${edit() ? `<div class="row">${btn("resetMember", editor.only ? "恢复自动|Use auto" : editor.mode ? "本页恢复自动|Reset weights" : "本页恢复默认|Reset limits", "link")}<div class="actions">${btn("cancel", "取消|Cancel")}${btn("applyPerson", "应用到草稿|Apply to draft", "primary")}</div></div>` : ""}`;
}
function showPersonal() {
  const el = $("#modal"),
    y = el.open ? el.scrollTop : 0;
  el.innerHTML =
    '<div class="stack">' +
    (dialog === "person" ? personalDialog() : importDialog()) +
    "</div>";
  if (!el.open) el.showModal();
  el.scrollTop = y;
}
function validSetting(k, v) {
  if (v === inherit) return true;
  if (v === unlimited) return k !== "total" && !weighted(k);
  if (typeof v !== "number" || v < 0) return false;
  return weighted(k)
    ? v <= 100 && Math.abs(Math.round(v * 100) - v * 100) < 1e-8
    : Number.isInteger(v) && v <= 999;
}
function applyPersonal(changes) {
  if (!edit() || !changes.length) return;
  for (const [key, v] of changes) d[key] = v;
  closeModal();
  render();
  notify(
    "已应用到当前草稿，保存后可送审|Applied to the draft. Save to submit for approval.",
  );
}
function personalAction(a, n) {
  if (a === "peopleMode") {
    personMode = +n;
    render();
  } else if (a === "clearPeople") {
    resetFilters();
    render();
  } else if (a === "people") {
    tab = 0;
    personMode = Number(n) || 0;
    if (location.protocol !== "file:")
      history.replaceState(
        null,
        "",
        location.pathname + location.search + personalHash,
      );
    render();
    jumpPeople();
  } else if (a === "person" || a === "tune") {
    const u = members[+n];
    editor = {
      u,
      only: a === "tune" ? weightKeys[task] : null,
      mode: a === "tune" ? 1 : personMode,
      values: Object.fromEntries(
        ownKeys(u).map((key) => [memberFields[key], d[key]]),
      ),
    };
    dialog = "person";
    showPersonal();
  } else if (a === "editorMode") {
    editor.mode = +n;
    showPersonal();
  } else if (a === "resetMember" && edit()) {
    for (const k of editor.only
      ? [editor.only]
      : editor.mode
        ? weightKeys
        : limitKeys)
      if (applicable(editor.u, k)) editor.values[k] = inherit;
    showPersonal();
  } else if (a === "applyPerson" && edit()) {
    const invalid = Object.keys(editor.values).find(
      (k) => !validSetting(k, editor.values[k]),
    );
    if (invalid) {
      editor.mode = +weighted(invalid);
      showPersonal();
      $("#personalError").innerHTML = note(
        t(memberLabel(invalid)) +
          " · " +
          t(
            editor.mode
              ? "请输入 0–100，最多两位小数|Enter 0–100, up to two decimals"
              : "请输入 0–999 整数|Enter an integer from 0 to 999",
          ),
        "bad",
      );
      return true;
    }
    applyPersonal(
      Object.entries(editor.values).map(([k, v]) => [
        personalKey(editor.u, k),
        v,
      ]),
    );
  } else if (a === "importPeople" && edit()) {
    fileSeq++;
    upload = {};
    dialog = "importPeople";
    showPersonal();
  } else if (a === "template" && edit()) downloadTemplate();
  else if (
    a === "applyImport" &&
    edit() &&
    upload.changes?.length &&
    !upload.bad
  )
    applyPersonal(upload.changes);
  else return false;
  return true;
}
document.addEventListener("input", (e) => {
  const el = e.target;
  if (el.id === "personSearch") {
    personSearch = el.value;
    refreshMembers();
  }
  if (el.dataset.individual && edit()) {
    editor.values[el.dataset.individual] =
      el.value === "" ? "" : el.valueAsNumber;
    $("#personalError").innerHTML = "";
  }
});
document.addEventListener("change", (e) => {
  const el = e.target,
    k = el.dataset.change;
  if (el.id === "personalFile") {
    loadPersonal(el.files[0]);
    return;
  }
  if (!k || !k.startsWith("use_") || !edit()) return;
  const field = k.slice(4),
    p = weightKeys.indexOf(field),
    i = p < 0 ? -1 : names[p].indexOf(editor.u.name);
  editor.values[field] = [
    inherit,
    p < 0 ? d[field] : i < 0 ? "" : score(p, i, live().rule),
    unlimited,
  ][+el.value];
  showPersonal();
});
const oldCols = ["CRM账号|CRM Account", "权重|Weight", "每日上限|Daily Limit"];
const newCols = [
  oldCols[0],
  "CC新线索|CC Leads",
  "TMK新线索|TMK Leads",
  "承接TMK预约|TMK Handoffs",
  "新人存量|New CC Stock",
  "每人总量|Total",
  "CC新线索权重|CC Weight",
  "TMK新线索权重|TMK Weight",
  "承接权重|Handoff Weight",
];
function importDialog() {
  const { error, rows, bad, legacy, changes, busy } = upload;
  return `<div class="row"><h2>${t("批量导入个人设置|Import individual settings")}</h2>${btn("cancel", "关闭|Close", "link")}</div>
 <div class="row">${tag(lines[db.line])}${btn("template", "下载空白模板 .xls|Download blank .xls", "link")}</div>
 <div class="soft stack"><div><b>${t("新模板|New template")}</b><small>${t("空白保留原值。额度填 0–999、默认或不限，总量不能填不限。权重填 0–100 或自动。岗位不适用的列留空。|Blank keeps current settings. Use 0–999, Default or Unlimited for limits. Total cannot be Unlimited. Use 0–100 or Auto for weights. Leave inapplicable cells blank.")}</small></div>
 <div><b>${t("兼容旧模板|Legacy format")}</b><small>${t("CRM账号、权重、每日上限。只改 CC 新线索，空上限表示不限。|CRM Account, Weight, Daily Limit. Only affects CC leads. Blank limit means Unlimited.")}</small></div></div>
 <label class="field">${t("选择文件 · 首张工作表，最多 1,000 行，2 MB|First sheet · up to 1,000 rows, 2 MB")}<input id="personalFile" type="file" accept=".xls,.xlsx" ${busy ? "disabled" : ""}></label>
 ${
   busy
     ? note("正在校验…|Checking…", "soft")
     : error
       ? note(error, "bad")
       : rows
         ? `<b>${esc(upload.name)}</b>${note((legacy ? t("旧模板|Legacy") : t("新模板|New format")) + " · " + changes.length + t(" 项变化| changes") + " · " + t(bad ? "请修正错误后重新上传|Fix errors and upload again" : "只应用有变化的字段|Only changed fields will be applied"), bad ? "bad" : "soft")}
 ${table(
   ["行|Row", "人员|Person", "变更预览|Preview"],
   rows.map((r) => [
     r.line,
     r.name,
     r.error
       ? tag(r.error, r.skip ? "warn" : "bad")
       : r.items
           .map(
             ([key, v]) =>
               t(memberLabel(memberFields[key])) +
               (weighted(memberFields[key]) ? t("权重| weight") : "") +
               " · " +
               personalText(memberFields[key], d[key]) +
               " → " +
               personalText(memberFields[key], v),
           )
           .join("<br>") || t("无变化|Unchanged"),
   ]),
 )}`
         : ""
 }
 <div class="actions">${btn("cancel", "取消|Cancel")}${btn("applyImport", "应用到草稿|Apply to draft", "primary", busy || bad || !changes?.length)}</div>`;
}
function downloadTemplate() {
  try {
    const wb = XLSX.utils.book_new(),
      ws = XLSX.utils.aoa_to_sheet([newCols.map((v) => t(v))]);
    ws["!cols"] = newCols.map(() => ({ wch: 22 }));
    XLSX.utils.book_append_sheet(wb, ws, "Settings");
    XLSX.writeFile(wb, "CRM-individual.xls", { bookType: "biff8" });
  } catch {
    upload = {
      error:
        "模板生成失败，请重新打开页面。|Template unavailable. Reopen the page.",
    };
    showPersonal();
  }
}
function parseSettings(grid) {
  const norm = (v) =>
    String(v ?? "")
      .trim()
      .toLowerCase();
  const matches = (cols) =>
    cols.every((c, i) =>
      c
        .split("|")
        .some(
          (v) =>
            norm(v).replace(/\s+/g, "") ===
            norm(grid[0]?.[i]).replace(/\s+/g, ""),
        ),
    ) && !grid[0].slice(cols.length).some((v) => norm(v));
  const legacy = matches(oldCols);
  if (!legacy && !matches(newCols))
    return {
      error:
        "表头不匹配，请使用新模板或旧版三列表头。|Use the new template or the three legacy headers.",
    };
  const keys = legacy ? ["wc", "c"] : [...limitKeys, ...weightKeys];
  const data = grid
    .slice(1)
    .map((cells, i) => ({ cells, line: i + 2, id: norm(cells[0]) }))
    .filter((r) => r.cells.some((v) => norm(v)));
  if (!data.length) return { error: "没有数据行|No data rows" };
  const changes = [],
    rows = [];
  let bad = false;
  for (const { cells, line, id } of data) {
    const u = members.find((m) => m.id === id);
    const r = { line, name: u ? u.name : "—", items: [] };
    rows.push(r);
    if (!id) r.error = "缺少账号|Account required";
    else if (!u) {
      r.skip = true;
      r.error = "未匹配，跳过|Unmatched, skipped";
    } else if (data.filter((a) => a.id === id).length > 1)
      r.error = "账号重复|Duplicate account";
    else if (cells.slice(keys.length + 1).some((v) => norm(v)))
      r.error = "存在多余数据列|Unexpected columns";
    else
      for (const [i, k] of keys.entries()) {
        const raw = String(cells[i + 1] ?? "").trim(),
          v = norm(raw);
        if (!v && !legacy) continue;
        if (!applicable(u, k)) {
          r.error = "岗位不适用|Role mismatch";
          break;
        }
        const x =
          (!v && legacy && k === "c") || ["不限", "unlimited"].includes(v)
            ? unlimited
            : (weighted(k) ? ["自动", "auto"] : ["默认", "default"]).includes(v)
              ? inherit
              : /^\d+(\.\d{1,2})?$/.test(raw)
                ? Number(raw)
                : NaN;
        if (!validSetting(k, x)) {
          r.error = "第 " + (i + 2) + " 列无效|Invalid column " + (i + 2);
          break;
        }
        const key = personalKey(u, k);
        if (x !== d[key]) r.items.push([key, x]);
      }
    if (r.error) {
      if (!r.skip) bad = true;
    } else changes.push(...r.items);
  }
  return { legacy, rows, bad, changes };
}
async function loadPersonal(file) {
  if (!file || !edit()) return;
  const seq = ++fileSeq;
  upload = { busy: true };
  showPersonal();
  try {
    if (!/\.xlsx?$/i.test(file.name) || file.size > 2097152) throw Error();
    const wb = XLSX.read(await file.arrayBuffer(), {
      type: "array",
      sheetRows: 1002,
      sheets: 0,
      cellFormula: true,
    });
    if (dialog !== "importPeople" || seq !== fileSeq || !edit()) return;
    const ws = wb.Sheets[wb.SheetNames[0]],
      range = XLSX.utils.decode_range(ws["!fullref"] || ws["!ref"]);
    if (
      range.e.r > 1000 ||
      range.e.c > 8 ||
      range.s.r !== 0 ||
      Object.values(ws).some((c) => c?.f || c?.t === "e")
    )
      throw Error();
    upload = {
      ...parseSettings(
        XLSX.utils.sheet_to_json(ws, {
          header: 1,
          defval: "",
          blankrows: true,
        }),
      ),
      name: file.name,
    };
  } catch {
    upload = {
      error:
        "文件无效、超限或含公式。请使用纯值 .xls 或 .xlsx 文件。|Invalid or oversized file. Use a values-only .xls or .xlsx file.",
    };
  }
  if (dialog === "importPeople" && seq === fileSeq) showPersonal();
}

// Read-only example of the existing handoff module's effective weights.
// Vy has a positive manual weight in the original booking module.
const originalTiers = [4, 3, 1, 0, 0, 0];
const bookingRoster = members.filter((u) => u.role.includes("CC")).map((u) => u.name);
const previousHandoff = bookingRoster.map((name, i) =>
  name === "Vy" ? 1 : originalTiers[i],
);
function bookingEligibility(name, x) {
  const i = names[2].indexOf(name);
  const weight = x.handoffNew ? weightFor(x, 2, i) : previousHandoff[i];
  if (!weight) return tag("承接权重为 0|Zero handoff weight", "warn");
  if (x.handoffNew && (!capFor(x, name, "a") || !capFor(x, name, "total")))
    return tag("额度为 0|Zero capacity", "warn");
  return tag("可参与匹配|Eligible for matching", "good");
}
function handoffPanel() {
  return box(
    "预约二次分配|Booking handoff",
    `<div class="row">${field("handoffNew")}</div>
  <div class="hint">${t(d.handoffNew ? "草稿采用新权重、个人上限和预留时间。审批生效后只影响后续自动匹配。|The draft uses new weights, personal limits and minimum booking duration for future automated matches after approval." : "当前草稿沿用原承接规则。新权重和预约上限在启用并审批生效后用于自动匹配。|The draft keeps original matching. New weights and booking limits require activation and approval.")} ${t("原规则每日 19:00 计算梯度。新人完成存量首单前默认梯度为 0，有人工承接权重时按人工值。人工改派和会议仍由原模块处理。|Original tiers run at 19:00 daily. Before the first stock sale, a new CC defaults to tier 0 unless a manual handoff weight applies. Reassignment and meetings remain in the original module.")}</div>${exemptionPanel()}`,
    tag(
      live().rule.handoffNew
        ? "生效中 · 新策略|Live · New matching"
        : "生效中 · 原规则|Live · Original",
      "good",
    ),
  );
}
function rankRow(p, a, snapshot, position) {
  const u = memberOf(a.name);
  const primary = snapshot.old ? String(a.s) : a.s.toFixed(2);
  return `<div class="stack line${p < 2 ? " personForecast" : ""}"><div class="row"><div class="flex"><span class="idx">${position}</span><div><b>${a.name}</b> ${p === 2 ? tag(identityLabel(a.name, live().rule), "soft") : p === 0 ? tag("老 CC|Established CC", "good") : ""}<small>${snapshot.old ? t("系统梯度 |System tier ") + a.auto : matrix[p][a.i].join(" / ")}</small></div></div>
 <div class="flex">${tag(a.source, a.source.startsWith("手动") ? "warn" : "soft")}<b class="num">${primary}</b>
 ${btn("tune:" + u.index, edit() ? "调权|Edit" : "查看|View", "link")}</div></div>
 ${p < 2 ? estimateRow(a) : !a.s ? `<small>${t("承接权重为 0，不参与自动匹配。|Zero handoff weight. Excluded from automatic matching.")}</small>` : ""}
 <div class="meter"><b style="width:${snapshot.old ? a.s * 10 : a.s}%"></b></div>
 ${snapshot.old ? "" : `<small>${p === 2 ? t("原承接权重 |Original ") + previousHandoff[a.i] + " · " : ""}${t("系统分 |Score ") + a.auto.toFixed(2)} · ${t("生效权重 |Live weight ") + primary}</small>`}</div>`;
}
