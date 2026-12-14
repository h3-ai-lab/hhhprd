(function () {
  "use strict";

  const NOW_TS = new Date("2026-12-14T12:04:00Z").getTime();
  const TODAY = "2026-12-14";
  const PAGE_SIZE = 8;
  const TZ_OFFSET_MS = 7 * 60 * 60 * 1000;
  const LANGUAGE_KEY = "appointment-handoff-language";

  const BUSINESSES = [
    { id: "malaysia", zh: "马来西亚", en: "Malaysia" },
    { id: "thailand", zh: "泰国", en: "Thailand" },
    { id: "vietnam", zh: "越南", en: "Vietnam" },
    { id: "indonesia", zh: "印度尼西亚", en: "Indonesia" },
    { id: "singapore", zh: "新加坡", en: "Singapore" },
    { id: "saudi", zh: "沙特阿拉伯", en: "Saudi Arabia" }
  ];

  const TEAMS = {
    malaysia: [
      { id: "my_alpha", zh: "MY 1 组", en: "MY Team 1" },
      { id: "my_beta", zh: "MY 2 组", en: "MY Team 2" }
    ],
    thailand: [
      { id: "th_alpha", zh: "TH 1 组", en: "TH Team 1" },
      { id: "th_beta", zh: "TH 2 组", en: "TH Team 2" }
    ],
    vietnam: [
      { id: "macie", zh: "VNCC 1 组（Macie）", en: "VNCC Team 1 (Macie)" },
      { id: "trong", zh: "VNCC 2 组（Trong）", en: "VNCC Team 2 (Trong)" }
    ],
    indonesia: [{ id: "id_alpha", zh: "ID 1 组", en: "ID Team 1" }],
    singapore: [{ id: "sg_alpha", zh: "SG 1 组", en: "SG Team 1" }],
    saudi: [{ id: "sa_alpha", zh: "SA 1 组", en: "SA Team 1" }]
  };

  const DEFAULT_RULES = {
    malaysia: { enabled: false, exemptUsers: [], people: [], manualWeights: {}, version: "v1.0", updatedAt: "2026-12-14 09:00" },
    thailand: { enabled: false, exemptUsers: [], people: [], manualWeights: {}, version: "v1.0", updatedAt: "2026-12-14 09:00" },
    vietnam: {
      enabled: true,
      exemptUsers: ["213900000000000021"],
      people: ["thomas.than", "mia.nguyen", "ciara.le", "otis.pham", "dohn.nguyen", "trixie.ta", "anna.nguyen", "cherry.do", "mei.nguyen", "bella.do", "chloe.pham"],
      manualWeights: { "ciara.le": 2 },
      version: "v2.3",
      updatedAt: "2026-12-14 09:00"
    },
    indonesia: { enabled: false, exemptUsers: [], people: [], manualWeights: {}, version: "v1.0", updatedAt: "2026-12-14 09:00" },
    singapore: { enabled: false, exemptUsers: [], people: [], manualWeights: {}, version: "v1.0", updatedAt: "2026-12-14 09:00" },
    saudi: { enabled: false, exemptUsers: [], people: [], manualWeights: {}, version: "v1.0", updatedAt: "2026-12-14 09:00" }
  };

  const OPERATORS = [
    { id: "system", zh: "系统", en: "System" },
    { id: "huhaihao", zh: "胡海昊", en: "Huhaihao" },
    { id: "trong.nguyen", zh: "Trong Nguyen", en: "Trong Nguyen" }
  ];

  const REASONS = [
    { id: "handover", zh: "休息或停用交接", en: "Leave or account handover" },
    { id: "appointmentConflict", zh: "预约时间冲突", en: "Appointment time conflict" },
    { id: "reschedule", zh: "客户改期", en: "Customer reschedule" },
    { id: "service", zh: "服务升级", en: "Service escalation" },
    { id: "business", zh: "业务指定", en: "Business request" },
    { id: "other", zh: "其他", en: "Other" }
  ];

  function vnTs(date, time) {
    return new Date(date + "T" + time + ":00+07:00").getTime();
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  const CCS = [
    { id: "thomas.than", name: "Thomas Than", business: "vietnam", team: "macie", weight: 4, account: "active", leave: null, auto7d: 4, lastAutoTs: vnTs("2026-12-14", "18:10") },
    { id: "mia.nguyen", name: "Mia Nguyen", business: "vietnam", team: "macie", weight: 4, account: "active", leave: null, auto7d: 3, lastAutoTs: vnTs("2026-12-14", "18:05") },
    { id: "ciara.le", name: "Ciara Le", business: "vietnam", team: "macie", weight: 1, account: "active", leave: null, auto7d: 2, lastAutoTs: vnTs("2026-12-14", "17:48") },
    { id: "otis.pham", name: "Otis Pham", business: "vietnam", team: "macie", weight: 4, account: "active", leave: null, auto7d: 5, lastAutoTs: vnTs("2026-12-14", "18:20") },
    { id: "dohn.nguyen", name: "Dohn Nguyen", business: "vietnam", team: "macie", weight: 4, account: "active", leave: null, auto7d: 4, lastAutoTs: vnTs("2026-12-14", "18:26") },
    { id: "trixie.ta", name: "Trixie Ta", business: "vietnam", team: "macie", weight: 3, account: "active", leave: null, auto7d: 3, lastAutoTs: vnTs("2026-12-14", "18:32") },
    { id: "anna.nguyen", name: "Anna Nguyen", business: "vietnam", team: "macie", weight: 4, account: "active", leave: null, auto7d: 1, lastAutoTs: vnTs("2026-12-14", "17:20") },
    { id: "cherry.do", name: "Cherry Do", business: "vietnam", team: "macie", weight: 4, account: "active", leave: null, auto7d: 3, lastAutoTs: vnTs("2026-12-14", "18:02") },
    { id: "tracy.dang", name: "Tracy Dang", business: "vietnam", team: "macie", weight: 1, account: "active", leave: null, auto7d: 1, lastAutoTs: vnTs("2026-12-14", "15:10") },
    { id: "mei.nguyen", name: "Mei Nguyen", business: "vietnam", team: "trong", weight: 1, account: "active", leave: { fromTs: vnTs("2026-12-14", "00:00"), toTs: vnTs("2026-12-15", "00:00"), zh: "12/14 · 年假", en: "12/14 · Annual leave" }, auto7d: 1, lastAutoTs: vnTs("2026-12-13", "20:15") },
    { id: "bella.do", name: "Bella Do", business: "vietnam", team: "macie", weight: 3, account: "active", leave: { fromTs: vnTs("2026-12-14", "00:00"), toTs: vnTs("2026-12-15", "00:00"), zh: "12/14 · 年假", en: "12/14 · Annual leave" }, auto7d: 2, lastAutoTs: vnTs("2026-12-13", "19:30") },
    { id: "chloe.pham", name: "Chloe Pham", business: "vietnam", team: "macie", weight: 0, account: "active", training: true, leave: null, auto7d: 0, lastAutoTs: null },
    { id: "jessie.ton", name: "Jessie Ton", business: "vietnam", team: "macie", weight: 1, account: "disabled", leave: null, auto7d: 0, lastAutoTs: null }
  ];

  function makeTask(seed) {
    const task = {
      history: [],
      ...seed
    };
    task.apptEndTs = seed.apptEndTs ?? (seed.apptTs == null ? null : seed.apptTs + 45 * 60 * 1000);
    return task;
  }

  const TASKS = [
    makeTask({ id: "AP-20261214-001", userId: "u_4821", student: "Ngọc Anh", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "bella.do", apptTs: vnTs("2026-12-14", "20:30"), createdTs: vnTs("2026-12-14", "18:31"), status: "exception", reason: "leaveConflict", mode: "autoReassign", lastAssignedTs: vnTs("2026-12-14", "18:34") }),
    makeTask({ id: "AP-20261214-002", userId: "u_8124", student: "Hồng Nhung", business: "vietnam", team: "macie", originalCC: "jun.vo", currentCC: "trixie.ta", apptTs: vnTs("2026-12-14", "19:30"), createdTs: vnTs("2026-12-14", "18:43"), status: "exception", reason: "appointmentConflict", mode: "autoReassign", lastAssignedTs: vnTs("2026-12-14", "18:45") }),
    makeTask({ id: "AP-20261214-003", userId: "u_7431", student: "Minh Anh", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "minh.thu", apptTs: vnTs("2026-12-14", "20:00"), createdTs: vnTs("2026-12-14", "18:52"), status: "pending", reason: "waiting", mode: "none", lastAssignedTs: null }),
    makeTask({ id: "AP-20261214-004", userId: "u_6198", student: "Thu Hà", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "thomas.than", apptTs: vnTs("2026-12-14", "20:30"), createdTs: vnTs("2026-12-14", "17:58"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "18:04") }),
    makeTask({ id: "AP-20261214-005", userId: "u_5276", student: "Quốc Bảo", business: "vietnam", team: "macie", originalCC: "jun.vo", currentCC: "mia.nguyen", apptTs: vnTs("2026-12-14", "21:00"), createdTs: vnTs("2026-12-14", "18:34"), status: "assigned", reason: null, mode: "autoReassign", lastAssignedTs: vnTs("2026-12-14", "18:40") }),
    makeTask({ id: "AP-20261214-006", userId: "u_4903", student: "Lan Chi", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "minh.thu", apptTs: null, createdTs: vnTs("2026-12-14", "18:18"), status: "exception", reason: "missingTime", mode: "none", lastAssignedTs: null }),
    makeTask({ id: "AP-20261214-007", userId: "u_3865", student: "Gia Hân", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "ciara.le", apptTs: vnTs("2026-12-14", "19:30"), createdTs: vnTs("2026-12-14", "17:22"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "17:30") }),
    makeTask({ id: "AP-20261214-008", userId: "u_3157", student: "Bảo Trâm", business: "vietnam", team: "macie", originalCC: "jun.vo", currentCC: "tracy.dang", apptTs: vnTs("2026-12-14", "16:00"), createdTs: vnTs("2026-12-14", "14:55"), status: "completed", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "15:10") }),
    makeTask({ id: "AP-20261214-009", userId: "u_2944", student: "An Nhiên", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "minh.thu", apptTs: vnTs("2026-12-14", "19:00"), createdTs: vnTs("2026-12-14", "17:40"), status: "cancelled", reason: null, mode: "none", lastAssignedTs: null }),
    makeTask({ id: "AP-20261213-010", userId: "u_2708", student: "Thanh Trúc", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "minh.thu", apptTs: vnTs("2026-12-13", "20:00"), createdTs: vnTs("2026-12-13", "18:15"), status: "exception", reason: "staleResult", mode: "none", lastAssignedTs: null }),
    makeTask({ id: "AP-20261214-011", userId: "u_2461", student: "Minh Khang", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "otis.pham", apptTs: vnTs("2026-12-14", "19:30"), createdTs: vnTs("2026-12-14", "18:01"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "18:06") }),
    makeTask({ id: "AP-20261214-012", userId: "u_2239", student: "Khánh Linh", business: "vietnam", team: "macie", originalCC: "jun.vo", currentCC: "otis.pham", apptTs: vnTs("2026-12-14", "20:00"), createdTs: vnTs("2026-12-14", "18:12"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "18:15") }),
    makeTask({ id: "AP-20261214-013", userId: "u_2084", student: "Phương Thảo", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "otis.pham", apptTs: vnTs("2026-12-14", "21:00"), createdTs: vnTs("2026-12-14", "18:22"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "18:25") }),
    makeTask({ id: "AP-20261214-014", userId: "u_1946", student: "Đức Long", business: "vietnam", team: "macie", originalCC: "jun.vo", currentCC: "dohn.nguyen", apptTs: vnTs("2026-12-14", "19:30"), createdTs: vnTs("2026-12-14", "18:28"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "18:33") }),
    makeTask({ id: "AP-20261214-015", userId: "u_1812", student: "Bảo Ngọc", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "dohn.nguyen", apptTs: vnTs("2026-12-14", "21:00"), createdTs: vnTs("2026-12-14", "18:44"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "18:48") }),
    makeTask({ id: "AP-20261214-016", userId: "u_1677", student: "Hoàng Mai", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "trixie.ta", apptTs: vnTs("2026-12-14", "19:30"), createdTs: vnTs("2026-12-14", "18:35"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "18:38") }),
    makeTask({ id: "AP-20261214-017", userId: "u_1592", student: "Tuấn Kiệt", business: "vietnam", team: "macie", originalCC: "jun.vo", currentCC: "trixie.ta", apptTs: vnTs("2026-12-14", "20:00"), createdTs: vnTs("2026-12-14", "18:50"), status: "exception", reason: "appointmentConflict", mode: "autoReassign", lastAssignedTs: vnTs("2026-12-14", "18:55") }),
    makeTask({ id: "AP-20261214-018", userId: "u_1438", student: "Mỹ Duyên", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "anna.nguyen", apptTs: vnTs("2026-12-14", "20:30"), createdTs: vnTs("2026-12-14", "17:12"), status: "assigned", reason: null, mode: "manualReassign", lastAssignedTs: vnTs("2026-12-14", "17:26") }),
    makeTask({ id: "AP-20261214-019", userId: "u_1280", student: "Diệu Linh", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "cherry.do", apptTs: vnTs("2026-12-14", "19:30"), createdTs: vnTs("2026-12-14", "17:50"), status: "assigned", reason: null, mode: "auto", lastAssignedTs: vnTs("2026-12-14", "17:56") }),
    makeTask({ id: "AP-20261214-020", userId: "u_1164", student: "Trung Hiếu", business: "vietnam", team: "macie", originalCC: "jun.vo", currentCC: "cherry.do", apptTs: vnTs("2026-12-14", "20:00"), createdTs: vnTs("2026-12-14", "18:04"), status: "exception", reason: "appointmentConflict", mode: "autoReassign", lastAssignedTs: vnTs("2026-12-14", "18:08") }),
    makeTask({ id: "AP-20261214-021", userId: "213900000000000021", student: "Kim Ngân", business: "vietnam", team: "macie", originalCC: "minh.thu", currentCC: "minh.thu", apptTs: vnTs("2026-12-14", "20:30"), createdTs: vnTs("2026-12-14", "19:02"), status: "exempt", reason: null, mode: "exempt", lastAssignedTs: null })
  ];

  const state = {
    lang: localStorage.getItem(LANGUAGE_KEY) || "zh",
    tab: "tasks",
    taskFilters: { business: "vietnam", team: "all", status: "all", mode: "all", dateFrom: "", dateTo: "", search: "" },
    capacityFilters: { business: "vietnam", team: "all", date: TODAY },
    logFilters: { business: "vietnam", action: "all", operator: "all", date: "", search: "" },
    taskPage: 1,
    logPage: 1,
    rules: clone(DEFAULT_RULES),
    ruleBusiness: "vietnam",
    ruleDraft: null,
    rulesDirty: false,
    tasks: clone(TASKS),
    ccs: clone(CCS),
    logs: [],
    actionSeq: 0,
    drawer: null,
    modal: null
  };

  function L(zh, en) {
    return state.lang === "zh" ? zh : en;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function localParts(ts) {
    if (ts == null) return null;
    const date = new Date(ts + TZ_OFFSET_MS);
    return {
      date: `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`,
      time: `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`,
      hour: date.getUTCHours(),
      minute: date.getUTCMinutes(),
      minutes: date.getUTCHours() * 60 + date.getUTCMinutes()
    };
  }

  function fmtDateTime(ts) {
    const p = localParts(ts);
    return p ? `${p.date} ${p.time}` : "—";
  }

  function fmtDate(ts) {
    const p = localParts(ts);
    return p ? p.date : "—";
  }

  function parseTimeToMinutes(value) {
    const parts = String(value || "").split(":").map(Number);
    return Number.isFinite(parts[0]) && Number.isFinite(parts[1]) ? parts[0] * 60 + parts[1] : NaN;
  }

  function businessName(id) {
    const item = BUSINESSES.find((x) => x.id === id);
    return item ? L(item.zh, item.en) : id || "—";
  }

  function teamName(business, teamId) {
    const team = (TEAMS[business] || []).find((x) => x.id === teamId);
    return team ? L(team.zh, team.en) : teamId || "—";
  }

  function ccName(id) {
    if (!id) return "—";
    const cc = state.ccs.find((x) => x.id === id);
    return cc ? cc.name : id;
  }

  function operatorName(id) {
    const item = OPERATORS.find((x) => x.id === id);
    return item ? L(item.zh, item.en) : id;
  }

  function reasonLabelIn(id, lang) {
    const map = {
      missingTime: ["缺少预约时间", "Missing appointment time"],
      invalidTime: ["预约时间无效", "Invalid appointment time"],
      noCandidates: ["无可用 CC", "No eligible CC"],
      leaveConflict: ["休息冲突", "Leave conflict"],
      appointmentConflict: ["预约时间冲突", "Appointment time conflict"],
      autoFailed: ["自动分配失败", "Automatic assignment failed"],
      sync: ["数据未同步", "Data not synchronized"],
      exemptConfigUnavailable: ["免转移配置未同步", "Exemption list not synchronized"],
      staleResult: ["预约结果未更新", "Appointment result not updated"],
      reassignFailed: ["改派失败", "Reassignment failed"],
      waiting: ["等待自动匹配", "Waiting for automatic matching"]
    };
    const item = map[id];
    return item ? (lang === "zh" ? item[0] : item[1]) : "—";
  }

  function reasonLabel(id) {
    return reasonLabelIn(id, state.lang);
  }

  function statusLabel(id) {
    const map = {
      pending: ["待分配", "Pending"],
      exception: ["需处理", "Needs attention"],
      assigned: ["已分配", "Assigned"],
      exempt: ["无需转移", "No handoff"],
      completed: ["已完成", "Completed"],
      cancelled: ["已取消", "Cancelled"]
    };
    const item = map[id];
    return item ? L(item[0], item[1]) : id;
  }

  function modeLabel(id) {
    const map = {
      auto: ["自动分配", "Auto assigned"],
      autoReassign: ["自动改派", "Auto reassigned"],
      manual: ["人工分配", "Manual assignment"],
      manualReassign: ["人工改派", "Manual reassignment"],
      exempt: ["无需转移", "No handoff"],
      none: ["未分配", "Not assigned"]
    };
    const item = map[id];
    return item ? L(item[0], item[1]) : id;
  }

  function historyActionLabel(id) {
    if (id === "trigger") return L("预约触发", "Appointment created");
    if (id === "flag") return L("标记需处理", "Flagged for attention");
    return modeLabel(id);
  }

  function logActionLabel(id) {
    const map = {
      autoAssign: ["自动分配", "Auto assignment"],
      autoReassign: ["自动改派", "Auto reassignment"],
      manualAssign: ["人工分配", "Manual assignment"],
      manualReassign: ["人工改派", "Manual reassignment"],
      exempt: ["无需转移", "No handoff"],
      rematch: ["重新匹配", "Rematch"],
      ruleUpdate: ["规则修改", "Rule update"],
      export: ["导出", "Export"]
    };
    const item = map[id];
    return item ? L(item[0], item[1]) : id;
  }

  function statusBadge(status) {
    const classes = { pending: "neutral", exception: "danger", assigned: "success", exempt: "info", completed: "info", cancelled: "neutral" };
    return `<span class="badge ${classes[status] || "neutral"}">${esc(statusLabel(status))}</span>`;
  }

  function modeBadge(mode) {
    const classes = { auto: "primary", autoReassign: "primary", manual: "info", manualReassign: "info", exempt: "warning", none: "neutral" };
    return `<span class="badge ${classes[mode] || "neutral"}">${esc(modeLabel(mode))}</span>`;
  }

  function reasonOptionLabelIn(id, lang) {
    const item = REASONS.find((x) => x.id === id);
    return item ? (lang === "zh" ? item.zh : item.en) : id;
  }

  function reasonOptionLabel(id) {
    return reasonOptionLabelIn(id, state.lang);
  }

  function simTime() {
    state.actionSeq += 1;
    return NOW_TS + state.actionSeq * 60 * 1000;
  }

  function showToast(message, type) {
    const region = document.getElementById("toastRegion");
    const toast = document.createElement("div");
    toast.className = `toast ${type || "success"}`;
    toast.innerHTML = `<span class="toast-dot"></span><span>${esc(message)}</span>`;
    region.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      window.setTimeout(() => toast.remove(), 180);
    }, 3200);
  }

  function businessOptions(includeAll) {
    const options = BUSINESSES.map((item) => ({ value: item.id, label: L(item.zh, item.en) }));
    return includeAll ? [{ value: "all", label: L("全部业务线", "All business lines") }, ...options] : options;
  }

  function teamOptions(business, includeAll) {
    const options = (TEAMS[business] || []).map((item) => ({ value: item.id, label: L(item.zh, item.en) }));
    return includeAll ? [{ value: "all", label: L("全部团队", "All teams") }, ...options] : options;
  }

  function setSelectOptions(element, options, value) {
    const current = value == null ? element.value : value;
    element.innerHTML = options
      .map((option) => `<option value="${esc(option.value)}">${esc(option.label)}</option>`)
      .join("");
    if (options.some((option) => option.value === current)) {
      element.value = current;
    } else if (options.length) {
      element.value = options[0].value;
    }
  }

  function populateAllSelects() {
    setSelectOptions(document.getElementById("taskBusiness"), businessOptions(false), state.taskFilters.business);
    setSelectOptions(document.getElementById("taskTeam"), teamOptions(state.taskFilters.business, true), state.taskFilters.team);
    setSelectOptions(
      document.getElementById("taskStatus"),
      [
        { value: "all", label: L("全部状态", "All statuses") },
        { value: "pending", label: L("待分配", "Pending") },
        { value: "exception", label: L("需处理", "Needs attention") },
        { value: "assigned", label: L("已分配", "Assigned") },
        { value: "exempt", label: L("无需转移", "No handoff") },
        { value: "completed", label: L("已完成", "Completed") },
        { value: "cancelled", label: L("已取消", "Cancelled") }
      ],
      state.taskFilters.status
    );
    setSelectOptions(
      document.getElementById("taskMode"),
      [
        { value: "all", label: L("全部方式", "All modes") },
        { value: "auto", label: L("自动分配", "Auto assigned") },
        { value: "autoReassign", label: L("自动改派", "Auto reassigned") },
        { value: "manual", label: L("人工分配", "Manual assignment") },
        { value: "manualReassign", label: L("人工改派", "Manual reassignment") },
        { value: "exempt", label: L("无需转移", "No handoff") },
        { value: "none", label: L("未分配", "Not assigned") }
      ],
      state.taskFilters.mode
    );

    setSelectOptions(document.getElementById("capacityBusiness"), businessOptions(false), state.capacityFilters.business);
    setSelectOptions(document.getElementById("capacityTeam"), teamOptions(state.capacityFilters.business, true), state.capacityFilters.team);

    setSelectOptions(document.getElementById("ruleBusiness"), businessOptions(false), state.ruleBusiness);

    setSelectOptions(document.getElementById("logBusiness"), businessOptions(true), state.logFilters.business);
    setSelectOptions(
      document.getElementById("logAction"),
      [
        { value: "all", label: L("全部操作", "All actions") },
        { value: "autoAssign", label: L("自动分配", "Auto assignment") },
        { value: "autoReassign", label: L("自动改派", "Auto reassignment") },
        { value: "manualAssign", label: L("人工分配", "Manual assignment") },
        { value: "manualReassign", label: L("人工改派", "Manual reassignment") },
        { value: "exempt", label: L("无需转移", "No handoff") },
        { value: "rematch", label: L("重新匹配", "Rematch") },
        { value: "ruleUpdate", label: L("规则修改", "Rule update") },
        { value: "export", label: L("导出", "Export") }
      ],
      state.logFilters.action
    );
    setSelectOptions(
      document.getElementById("logOperator"),
      [
        { value: "all", label: L("全部操作人", "All operators") },
        ...OPERATORS.map((item) => ({ value: item.id, label: L(item.zh, item.en) }))
      ],
      state.logFilters.operator
    );

    document.getElementById("taskDateFrom").value = state.taskFilters.dateFrom;
    document.getElementById("taskDateTo").value = state.taskFilters.dateTo;
    document.getElementById("taskSearch").value = state.taskFilters.search;
    document.getElementById("capacityDate").value = state.capacityFilters.date;
    document.getElementById("logDate").value = state.logFilters.date;
    document.getElementById("logSearch").value = state.logFilters.search;
  }

  function applyStaticLanguage() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = L("预约承接分配 · Dino CRM", "Appointment Handoff · Dino CRM");
    document.querySelectorAll("[data-zh]").forEach((element) => {
      if (!(element instanceof HTMLInputElement) && !(element instanceof HTMLSelectElement) && !(element instanceof HTMLTextAreaElement)) {
        element.textContent = state.lang === "zh" ? element.dataset.zh : element.dataset.en;
      }
    });
    document.querySelectorAll("[data-ph-zh]").forEach((element) => {
      element.placeholder = state.lang === "zh" ? element.dataset.phZh : element.dataset.phEn;
    });
    document.querySelectorAll("[data-aria-zh]").forEach((element) => {
      element.setAttribute("aria-label", state.lang === "zh" ? element.dataset.ariaZh : element.dataset.ariaEn);
    });
    document.querySelectorAll(".lang-button").forEach((button) => {
      button.classList.toggle("active", button.dataset.lang === state.lang);
    });
  }

  function taskSort(a, b) {
    const rank = { exception: 0, pending: 1, assigned: 2, exempt: 3, completed: 4, cancelled: 5 };
    if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
    if (a.status === "completed" || a.status === "cancelled") {
      return (b.lastAssignedTs || b.createdTs || 0) - (a.lastAssignedTs || a.createdTs || 0);
    }
    const at = a.apptTs == null ? Number.MAX_SAFE_INTEGER : a.apptTs;
    const bt = b.apptTs == null ? Number.MAX_SAFE_INTEGER : b.apptTs;
    if (at !== bt) return at - bt;
    return a.id.localeCompare(b.id);
  }

  function filteredTasks() {
    const f = state.taskFilters;
    return state.tasks
      .filter((task) => task.business === f.business)
      .filter((task) => f.team === "all" || task.team === f.team)
      .filter((task) => f.status === "all" || task.status === f.status)
      .filter((task) => f.mode === "all" || task.mode === f.mode)
      .filter((task) => {
        if (!f.dateFrom && !f.dateTo) return true;
        if (task.apptTs == null) return false;
        const date = fmtDate(task.apptTs);
        if (f.dateFrom && date < f.dateFrom) return false;
        if (f.dateTo && date > f.dateTo) return false;
        return true;
      })
      .filter((task) => {
        const keyword = f.search.trim().toLowerCase();
        if (!keyword) return true;
        return [task.id, task.userId, task.student].some((value) => String(value || "").toLowerCase().includes(keyword));
      })
      .sort(taskSort);
  }

  function isFutureSevenDays(task) {
    return task.status === "assigned" && task.apptTs != null && task.apptTs >= NOW_TS && task.apptTs < NOW_TS + 7 * 24 * 60 * 60 * 1000;
  }

  function renderTaskMetrics(rows) {
    const metrics = [
      { label: L("待分配任务", "Pending tasks"), value: rows.filter((x) => x.status === "pending").length, note: L("等待合格 CC", "Waiting for an eligible CC"), icon: "P" },
      { label: L("需处理任务", "Needs attention"), value: rows.filter((x) => x.status === "exception").length, note: L("需要人工确认", "Manual action required"), icon: "!" },
      { label: L("已分配任务", "Assigned tasks"), value: rows.filter((x) => x.status === "assigned").length, note: L("已更新当前 CC", "Current CC updated"), icon: "✓" },
      { label: L("未来 7 日待履约预约", "Appointments in next 7 days"), value: rows.filter(isFutureSevenDays).length, note: L("当前时刻起 168 小时", "168 hours from now"), icon: "7" }
    ];
    document.getElementById("taskMetrics").innerHTML = metrics.map((item) => `
      <div class="metric-card">
        <div class="metric-top"><span>${esc(item.label)}</span><span class="metric-icon">${esc(item.icon)}</span></div>
        <div class="metric-value">${item.value}</div>
        <div class="metric-note">${esc(item.note)}</div>
      </div>
    `).join("");
  }

  function taskActions(task) {
    const actions = [];
    const readOnly = task.status === "completed" || task.status === "cancelled" || ["missingTime", "invalidTime", "staleResult"].includes(task.reason);
    if (!readOnly) {
      if (task.status === "pending") {
        actions.push(`<button class="button text small" type="button" data-task-action="assign" data-id="${esc(task.id)}">${esc(L("人工分配", "Assign"))}</button>`);
        actions.push(`<button class="button text small" type="button" data-task-action="rematch" data-id="${esc(task.id)}">${esc(L("重新匹配", "Rematch"))}</button>`);
      } else if (task.status === "exception") {
        const hasCurrentCC = state.ccs.some((cc) => cc.id === task.currentCC);
        actions.push(`<button class="button text small" type="button" data-task-action="assign" data-id="${esc(task.id)}">${esc(hasCurrentCC ? L("人工改派", "Reassign") : L("重新分配", "Assign"))}</button>`);
        if (task.reason !== "leaveConflict") {
          actions.push(`<button class="button text small" type="button" data-task-action="rematch" data-id="${esc(task.id)}">${esc(L("重新匹配", "Rematch"))}</button>`);
        }
      } else if (task.status === "assigned") {
        actions.push(`<button class="button text small" type="button" data-task-action="assign" data-id="${esc(task.id)}">${esc(L("重新分配", "Reassign"))}</button>`);
      } else if (task.status === "exempt") {
        const hasCurrentCC = state.ccs.some((cc) => cc.id === task.currentCC);
        actions.push(`<button class="button text small" type="button" data-task-action="assign" data-id="${esc(task.id)}">${esc(hasCurrentCC ? L("人工改派", "Reassign") : L("人工分配", "Assign"))}</button>`);
      }
    }
    actions.push(`<button class="button text small" type="button" data-task-action="view" data-id="${esc(task.id)}">${esc(L("查看", "View"))}</button>`);
    return `<div class="row-actions">${actions.join("")}</div>`;
  }

  function renderTaskTable(rows) {
    const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
    if (state.taskPage > totalPages) state.taskPage = totalPages;
    const start = (state.taskPage - 1) * PAGE_SIZE;
    const pageRows = rows.slice(start, start + PAGE_SIZE);
    const wrap = document.getElementById("taskTableWrap");
    if (!rows.length) {
      wrap.innerHTML = emptyState(L("没有符合条件的任务", "No matching tasks"), L("调整筛选条件后重试。", "Adjust the filters and try again."), true);
      document.getElementById("taskPagination").innerHTML = "";
      return;
    }
    wrap.innerHTML = `
      <table>
        <thead><tr>
          <th>${esc(L("用户 ID", "User ID"))}</th>
          <th>${esc(L("学生姓名", "Student"))}</th>
          <th>${esc(L("业务线", "Business Line"))}</th>
          <th>${esc(L("承接团队", "Handoff Team"))}</th>
          <th>${esc(L("原 CC", "Original CC"))}</th>
          <th>${esc(L("当前 CC", "Current CC"))}</th>
          <th>${esc(L("销售预约时间", "Sales Appointment"))}</th>
          <th>${esc(L("任务状态", "Task Status"))}</th>
          <th>${esc(L("需处理原因", "Attention Reason"))}</th>
          <th>${esc(L("分配方式", "Assignment Mode"))}</th>
          <th>${esc(L("最近分配时间", "Last Assigned"))}</th>
          <th>${esc(L("操作", "Actions"))}</th>
        </tr></thead>
        <tbody>
          ${pageRows.map((task) => `
            <tr>
              <td><span class="cell-primary">${esc(task.userId || "—")}</span><span class="cell-sub">${esc(task.id)}</span></td>
              <td>${esc(task.student || "—")}</td>
              <td>${esc(businessName(task.business))}</td>
              <td>${esc(teamName(task.business, task.team))}</td>
              <td>${esc(task.originalCC || "—")}</td>
              <td><span class="cell-primary">${esc(task.currentCC || "—")}</span></td>
              <td class="nowrap">${esc(task.apptTs == null ? "—" : fmtDateTime(task.apptTs))}</td>
              <td>${statusBadge(task.status)}</td>
              <td><span class="reason-text">${esc(task.reason ? reasonLabel(task.reason) : "—")}</span></td>
              <td>${modeBadge(task.mode)}</td>
              <td class="nowrap">${esc(task.lastAssignedTs == null ? "—" : fmtDateTime(task.lastAssignedTs))}</td>
              <td>${taskActions(task)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
    renderPagination("taskPagination", rows.length, state.taskPage, totalPages, "task");
  }

  function renderPagination(containerId, total, page, totalPages, key) {
    const container = document.getElementById(containerId);
    const start = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
    const end = Math.min(page * PAGE_SIZE, total);
    const buttons = [];
    buttons.push(`<button class="page-button" type="button" data-page-key="${key}" data-page="${page - 1}" ${page <= 1 ? "disabled" : ""} aria-label="${esc(L("上一页", "Previous page"))}">‹</button>`);
    for (let number = 1; number <= totalPages; number += 1) {
      buttons.push(`<button class="page-button ${number === page ? "active" : ""}" type="button" data-page-key="${key}" data-page="${number}">${number}</button>`);
    }
    buttons.push(`<button class="page-button" type="button" data-page-key="${key}" data-page="${page + 1}" ${page >= totalPages ? "disabled" : ""} aria-label="${esc(L("下一页", "Next page"))}">›</button>`);
    container.innerHTML = `
      <span>${esc(L(`显示 ${start}–${end}，共 ${total} 条`, `Showing ${start}–${end} of ${total}`))}</span>
      <div class="page-buttons">${buttons.join("")}</div>
    `;
  }

  function emptyState(title, description, withReset) {
    return `
      <div class="empty-state">
        <div class="empty-icon">⌕</div>
        <strong>${esc(title)}</strong>
        <p>${esc(description)}</p>
        ${withReset ? `<button class="button ghost" type="button" data-empty-reset="tasks">${esc(L("重置筛选", "Reset filters"))}</button>` : ""}
      </div>
    `;
  }

  function renderTasks() {
    const rows = filteredTasks();
    renderTaskMetrics(rows);
    renderTaskTable(rows);
  }

  function getRule(business) {
    return state.rules[business];
  }

  function intervalForTask(task) {
    if (task.apptTs == null || task.apptEndTs == null) return null;
    return {
      date: fmtDate(task.apptTs),
      startTs: task.apptTs,
      endTs: task.apptEndTs,
      start: localParts(task.apptTs).minutes,
      end: localParts(task.apptEndTs).minutes,
      startTime: localParts(task.apptTs).time,
      endTime: localParts(task.apptEndTs).time
    };
  }

  function overlaps(a, b) {
    return a.start < b.end && b.start < a.end;
  }

  function mergeIntervals(intervals) {
    const sorted = intervals.filter((x) => x.end > x.start).slice().sort((a, b) => a.start - b.start);
    const merged = [];
    sorted.forEach((item) => {
      const last = merged[merged.length - 1];
      if (last && item.start <= last.end) {
        last.end = Math.max(last.end, item.end);
      } else {
        merged.push({ ...item });
      }
    });
    return merged;
  }

  function minutesInRange(intervals, start, end) {
    return mergeIntervals(intervals.map((x) => ({ start: Math.max(x.start, start), end: Math.min(x.end, end) })))
      .reduce((sum, item) => sum + Math.max(0, item.end - item.start), 0);
  }

  function leaveForDate(cc, date) {
    if (!cc.leave) return null;
    const dayStart = vnTs(date, "00:00");
    const dayEnd = dayStart + 24 * 60 * 60 * 1000;
    return cc.leave.fromTs < dayEnd && cc.leave.toTs > dayStart ? cc.leave : null;
  }

  function activeTasksForCC(ccId, date, excludeTaskId) {
    return state.tasks.filter((task) => {
      if (task.id === excludeTaskId) return false;
      if (task.currentCC !== ccId) return false;
      if (!["assigned", "exception"].includes(task.status)) return false;
      if (task.apptTs == null || task.apptEndTs == null) return false;
      if (["missingTime", "invalidTime", "staleResult"].includes(task.reason || "")) return false;
      const dayStart = vnTs(date, "00:00");
      const dayEnd = dayStart + 24 * 60 * 60 * 1000;
      return task.apptTs < dayEnd && task.apptEndTs > dayStart;
    });
  }

  function effectiveWeightFor(cc, rule) {
    const manual = rule.manualWeights ? rule.manualWeights[cc.id] : null;
    return Number.isFinite(Number(manual)) && manual !== null ? Number(manual) : Number(cc.weight);
  }

  function weightSourceFor(cc, rule) {
    return rule.manualWeights && Object.prototype.hasOwnProperty.call(rule.manualWeights, cc.id) ? "manual" : "system";
  }

  function ccStatusFor(cc, date, ruleOverride) {
    const rule = ruleOverride || getRule(cc.business);
    if (cc.account === "disabled") return "disabled";
    if (!rule.people.includes(cc.id)) return "notSelected";
    if (leaveForDate(cc, date)) return "leave";
    if (effectiveWeightFor(cc, rule) <= 0) return "manualOnly";
    return "eligible";
  }

  function ccLoadStats(cc, date, ruleOverride, excludeTaskId) {
    const rule = ruleOverride || getRule(cc.business);
    const leave = leaveForDate(cc, date);
    const tasks = activeTasksForCC(cc.id, date, excludeTaskId);
    const intervals = tasks.map((task) => intervalForTask(task)).filter(Boolean);
    const dayStart = vnTs(date, "00:00");
    const dayEnd = dayStart + 24 * 60 * 60 * 1000;
    const occupied = Math.round(minutesInRange(intervals.map((x) => ({
      start: Math.max(0, (Math.max(x.startTs, dayStart) - dayStart) / 60000),
      end: Math.min(1440, (Math.min(x.endTs, dayEnd) - dayStart) / 60000)
    })), 0, 1440));
    const conflictIds = new Set();
    intervals.forEach((item, index) => {
      if (intervals.some((other, otherIndex) => otherIndex !== index && overlaps(item, other))) {
        conflictIds.add(tasks[index].id);
      }
    });
    return {
      status: ccStatusFor(cc, date, rule),
      leave,
      intervals,
      appointmentCount: tasks.length,
      occupied,
      conflictCount: conflictIds.size,
      effectiveWeight: effectiveWeightFor(cc, rule),
      systemWeight: Number(cc.weight),
      weightSource: weightSourceFor(cc, rule),
      rule
    };
  }

  function autoTodayCount(ccId) {
    return state.tasks.filter((task) => task.currentCC === ccId && task.status === "assigned" && ["auto", "autoReassign"].includes(task.mode) && task.lastAssignedTs && fmtDate(task.lastAssignedTs) === TODAY).length;
  }

  function computeCandidates(task, options) {
    const opts = typeof options === "object" && options !== null ? options : { excludeCurrent: !!options, autoOnly: false };
    const excludeCurrent = !!opts.excludeCurrent;
    const autoOnly = !!opts.autoOnly;
    const rule = getRule(task.business);
    const targetInterval = intervalForTask(task);
    if (!targetInterval) {
      return { eligible: [], excluded: state.ccs.map((cc) => ({ cc, reason: "missingTime" })) };
    }
    const eligible = [];
    const excluded = [];
    state.ccs.forEach((cc) => {
      if (cc.business !== task.business) return;
      if (!rule.people.includes(cc.id)) {
        excluded.push({ cc, reason: "notSelected" });
        return;
      }
      if (excludeCurrent && cc.id === task.currentCC) {
        excluded.push({ cc, reason: "current" });
        return;
      }
      if (cc.account === "disabled") {
        excluded.push({ cc, reason: "disabled" });
        return;
      }
      const stats = ccLoadStats(cc, targetInterval.date, rule, task.id);
      if (stats.leave) {
        excluded.push({ cc, reason: "leave" });
        return;
      }
      if (autoOnly && stats.effectiveWeight <= 0) {
        excluded.push({ cc, reason: "weightZero" });
        return;
      }
      if (autoOnly && autoTodayCount(cc.id) >= 5) {
        excluded.push({ cc, reason: "autoCap" });
        return;
      }
      if (stats.intervals.some((interval) => overlaps(interval, targetInterval))) {
        excluded.push({ cc, reason: "conflict" });
        return;
      }
      eligible.push({
        cc,
        weight: stats.effectiveWeight,
        systemWeight: stats.systemWeight,
        weightSource: stats.weightSource,
        todayCount: stats.appointmentCount,
        score: stats.effectiveWeight
      });
    });
    eligible.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.todayCount !== b.todayCount) return a.todayCount - b.todayCount;
      const at = a.cc.lastAutoTs || 0;
      const bt = b.cc.lastAutoTs || 0;
      if (at !== bt) return at - bt;
      return a.cc.id.localeCompare(b.cc.id);
    });
    return { eligible, excluded };
  }

  function filteredCCs() {
    const f = state.capacityFilters;
    const rule = getRule(f.business);
    const rows = state.ccs
      .filter((cc) => cc.business === f.business)
      .filter((cc) => f.team === "all" || cc.team === f.team)
      .map((cc) => ({ cc, stats: ccLoadStats(cc, f.date, rule) }));
    return rows.sort((a, b) => {
      const order = { eligible: 0, manualOnly: 1, leave: 2, notSelected: 3, disabled: 4 };
      if (order[a.stats.status] !== order[b.stats.status]) return order[a.stats.status] - order[b.stats.status];
      const ta = TEAMS[a.cc.business].findIndex((x) => x.id === a.cc.team);
      const tb = TEAMS[b.cc.business].findIndex((x) => x.id === b.cc.team);
      if (ta !== tb) return ta - tb;
      if (b.stats.effectiveWeight !== a.stats.effectiveWeight) return b.stats.effectiveWeight - a.stats.effectiveWeight;
      if (a.stats.appointmentCount !== b.stats.appointmentCount) return a.stats.appointmentCount - b.stats.appointmentCount;
      return a.cc.name.localeCompare(b.cc.name);
    });
  }

  function capacityStatusLabel(status) {
    const map = {
      eligible: ["可承接", "Eligible"],
      manualOnly: ["仅人工", "Manual only"],
      leave: ["休假", "On leave"],
      notSelected: ["未纳入", "Not selected"],
      disabled: ["停用", "Disabled"]
    };
    return L(map[status][0], map[status][1]);
  }

  function capacityStatusBadge(status) {
    const cls = { eligible: "success", manualOnly: "info", leave: "warning", notSelected: "neutral", disabled: "neutral" }[status] || "neutral";
    return `<span class="badge ${cls}">${esc(capacityStatusLabel(status))}</span>`;
  }

  function weightSourceLabel(source) {
    return source === "manual" ? L("人工调整", "Manual override") : L("跟随系统", "System default");
  }

  function futureSevenCount(ccId) {
    return state.tasks.filter((task) => task.currentCC === ccId && isFutureSevenDays(task)).length;
  }

  function renderCapacity() {
    const rows = filteredCCs();
    const wrap = document.getElementById("capacityTableWrap");
    if (!rows.length) {
      wrap.innerHTML = emptyState(L("当前范围暂无 CC", "No CCs in this scope"), L("请选择已配置的业务线和团队。", "Choose a configured business line and team."), false);
      return;
    }
    wrap.innerHTML = `
      <table>
        <thead><tr>
          <th>${esc(L("CC", "CC"))}</th>
          <th>${esc(L("承接团队", "Handoff Team"))}</th>
          <th>${esc(L("承接状态", "Status"))}</th>
          <th>${esc(L("系统梯度", "System Weight"))}</th>
          <th>${esc(L("生效权重", "Effective Weight"))}</th>
          <th>${esc(L("权重来源", "Weight Source"))}</th>
          <th>${esc(L("休假区间", "Leave"))}</th>
          <th>${esc(L("当日有效预约", "Appointments Today"))}</th>
          <th>${esc(L("预约时间冲突", "Time Conflicts"))}</th>
          <th>${esc(L("当日已占用", "Occupied Today"))}</th>
          <th>${esc(L("未来 7 日预约", "Next 7 Days"))}</th>
          <th>${esc(L("操作", "Actions"))}</th>
        </tr></thead>
        <tbody>
          ${rows.map(({ cc, stats }) => {
            const leaveText = stats.leave ? L(stats.leave.zh, stats.leave.en) : "—";
            return `
              <tr>
                <td><span class="cell-primary">${esc(cc.name)}</span><span class="cell-sub">${esc(cc.id)}</span></td>
                <td>${esc(teamName(cc.business, cc.team))}</td>
                <td>${capacityStatusBadge(stats.status)}</td>
                <td><span class="badge ${stats.systemWeight >= 3 ? "primary" : stats.systemWeight === 0 ? "neutral" : "info"}">${stats.systemWeight}</span></td>
                <td><span class="badge ${stats.weightSource === "manual" ? "warning" : "info"}">${stats.effectiveWeight}</span></td>
                <td><span class="badge ${stats.weightSource === "manual" ? "warning" : "neutral"}">${esc(weightSourceLabel(stats.weightSource))}</span></td>
                <td><span class="reason-text">${esc(leaveText)}</span></td>
                <td class="capacity-number">${stats.appointmentCount}</td>
                <td>${stats.conflictCount > 0 ? `<span class="badge danger">${stats.conflictCount}</span>` : `<span class="muted">0</span>`}</td>
                <td class="capacity-number">${stats.occupied} ${esc(L("分钟", "min"))}</td>
                <td class="capacity-number">${futureSevenCount(cc.id)}</td>
                <td><button class="button text small" type="button" data-cc-view="${esc(cc.id)}">${esc(L("查看当日排期", "View schedule"))}</button></td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    `;
  }

  function rulesEqual(a, b) {
    const samePeople = JSON.stringify([...a.people].sort()) === JSON.stringify([...b.people].sort());
    const sameExempt = JSON.stringify([...(a.exemptUsers || [])].sort()) === JSON.stringify([...(b.exemptUsers || [])].sort());
    const aWeights = Object.entries(a.manualWeights || {}).sort(([x], [y]) => x.localeCompare(y));
    const bWeights = Object.entries(b.manualWeights || {}).sort(([x], [y]) => x.localeCompare(y));
    return a.enabled === b.enabled && sameExempt && samePeople && JSON.stringify(aWeights) === JSON.stringify(bWeights);
  }

  function loadRuleForm(business) {
    state.ruleBusiness = business;
    const rule = state.rules[business];
    state.ruleDraft = clone(rule);
    document.getElementById("ruleEnabled").checked = !!rule.enabled;
    state.rulesDirty = false;
    renderRuleChrome();
  }

  function syncRuleDraftFromForm() {
    state.ruleDraft.enabled = document.getElementById("ruleEnabled").checked;
    state.rulesDirty = !rulesEqual(state.ruleDraft, state.rules[state.ruleBusiness]);
    renderRuleChrome();
  }

  function renderRuleChrome() {
    const saved = state.rules[state.ruleBusiness];
    document.getElementById("ruleVersion").textContent = `${saved.version} · ${saved.updatedAt}`;
    const draft = state.ruleDraft || state.rules[state.ruleBusiness];
    const exemptUsers = draft.exemptUsers || [];
    document.getElementById("ruleExemptCount").textContent = L(`${exemptUsers.length} 个用户`, `${exemptUsers.length} user(s)`);
    document.getElementById("ruleExemptList").innerHTML = exemptUsers.length
      ? exemptUsers.map((userId) => `
          <span class="exempt-chip">
            <code>${esc(userId)}</code>
            <button type="button" data-remove-exempt="${esc(userId)}" aria-label="${esc(L(`移除 ${userId}`, `Remove ${userId}`))}">×</button>
          </span>
        `).join("")
      : `<span class="exempt-empty">${esc(L("暂未配置免转移用户", "No exempt users configured"))}</span>`;
    const people = state.ccs
      .filter((cc) => cc.business === state.ruleBusiness && cc.account !== "disabled")
      .slice()
      .sort((a, b) => {
        const ta = (TEAMS[a.business] || []).findIndex((x) => x.id === a.team);
        const tb = (TEAMS[b.business] || []).findIndex((x) => x.id === b.team);
        return ta - tb || a.name.localeCompare(b.name);
      });
    const selected = new Set(draft.people || []);
    const container = document.getElementById("rulePeople");
    if (!people.length) {
      container.innerHTML = `<div class="people-empty">${esc(L("当前业务线暂无可配置 CC", "No CCs are available for this business line"))}</div>`;
    } else {
      container.innerHTML = `
        <table class="rule-people-table">
          <thead><tr>
            <th class="checkbox-cell">${esc(L("选择", "Select"))}</th>
            <th>${esc(L("CC", "CC"))}</th>
            <th>${esc(L("承接团队", "Handoff Team"))}</th>
            <th>${esc(L("当前状态", "Current Status"))}</th>
            <th>${esc(L("系统梯度", "System Weight"))}</th>
            <th>${esc(L("生效权重", "Effective Weight"))}</th>
            <th>${esc(L("权重来源", "Weight Source"))}</th>
            <th>${esc(L("操作", "Actions"))}</th>
          </tr></thead>
          <tbody>
            ${people.map((cc) => {
              const isSelected = selected.has(cc.id);
              const manual = draft.manualWeights && Object.prototype.hasOwnProperty.call(draft.manualWeights, cc.id);
              const weightValue = manual ? draft.manualWeights[cc.id] : cc.weight;
              const leave = leaveForDate(cc, TODAY);
              let status = L("在岗", "Active");
              let badge = "success";
              if (cc.account === "disabled") { status = L("停用", "Disabled"); badge = "neutral"; }
              else if (leave) { status = L("休假", "On leave"); badge = "warning"; }
              else if (!isSelected) { status = L("未纳入", "Not selected"); badge = "neutral"; }
              else if (weightValue === "" || Number(weightValue) <= 0) { status = L("仅人工", "Manual only"); badge = "info"; }
              return `
                <tr class="${isSelected ? "" : "unselected"}">
                  <td class="checkbox-cell"><input type="checkbox" data-rule-person="${esc(cc.id)}" ${isSelected ? "checked" : ""} aria-label="${esc(L(`选择 ${cc.name}`, `Select ${cc.name}`))}"></td>
                  <td><span class="cell-primary">${esc(cc.name)}</span><span class="cell-sub">${esc(cc.id)}</span></td>
                  <td>${esc(teamName(cc.business, cc.team))}</td>
                  <td><span class="badge ${badge}">${esc(status)}</span></td>
                  <td><span class="badge ${cc.weight >= 3 ? "primary" : cc.weight === 0 ? "neutral" : "info"}">${cc.weight}</span></td>
                  <td>
                    <div class="weight-control">
                      <input class="weight-input" type="number" min="0" max="10" step="1" data-rule-weight="${esc(cc.id)}" value="${esc(weightValue)}" ${isSelected ? "" : "disabled"} aria-label="${esc(L(`${cc.name} 生效权重`, `${cc.name} effective weight`))}">
                    </div>
                  </td>
                  <td><span class="weight-source ${manual ? "manual" : "system"}">${esc(weightSourceLabel(manual ? "manual" : "system"))}</span></td>
                  <td>${manual && isSelected ? `<button class="reset-weight" type="button" data-reset-weight="${esc(cc.id)}">${esc(L("恢复系统", "Use system"))}</button>` : `<span class="muted">—</span>`}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      `;
    }
    document.getElementById("rulePeopleCount").textContent = L(`已选 ${selected.size} / ${people.length} 人`, `${selected.size} / ${people.length} selected`);
    document.getElementById("rulePeopleError").textContent = "";
    const dirtyText = document.getElementById("ruleDirtyState");
    dirtyText.textContent = state.rulesDirty ? L("有未保存的修改", "Unsaved changes") : L("已保存", "All changes saved");
    dirtyText.classList.toggle("dirty", state.rulesDirty);
    document.getElementById("ruleSave").disabled = !state.rulesDirty;
    document.getElementById("ruleReset").disabled = !state.rulesDirty;
  }

  function validateRuleDraft() {
    const draft = state.ruleDraft;
    const errors = [];
    const selectedIds = draft.people || [];
    if (draft.enabled && selectedIds.length === 0) {
      errors.push(L("启用自动承接时至少选择一名可承接人员", "Select at least one eligible person when automatic handoff is enabled"));
    }
    selectedIds.forEach((ccId) => {
      if (draft.manualWeights && Object.prototype.hasOwnProperty.call(draft.manualWeights, ccId)) {
        const value = draft.manualWeights[ccId];
        if (!Number.isInteger(value) || value < 0 || value > 10) {
          errors.push(L(`${ccName(ccId)} 的生效权重必须是 0–10 的整数`, `${ccName(ccId)} effective weight must be an integer from 0 to 10`));
        }
      }
    });
    if (draft.enabled && selectedIds.length > 0) {
      const available = state.ccs.filter((cc) => selectedIds.includes(cc.id) && cc.account !== "disabled" && effectiveWeightFor(cc, draft) > 0);
      if (available.length === 0) {
        errors.push(L("启用自动承接时至少一名已选人员的生效权重大于 0", "At least one selected person must have an effective weight greater than 0"));
      }
    }
    document.getElementById("rulePeopleError").textContent = errors.join(L("；", "; "));
    return errors.length === 0;
  }

  function validateAndOpenRuleConfirm() {
    syncRuleDraftFromForm();
    if (!validateRuleDraft()) {
      showToast(L("请修正规则设置中的错误", "Fix the rule settings errors first"), "error");
      return;
    }
    openModal("ruleConfirm", { draft: clone(state.ruleDraft), business: state.ruleBusiness });
  }

  function commitRule(draft, business) {
    const previous = state.rules[business];
    const numericVersion = Number(String(previous.version).replace(/[^\d.]/g, ""));
    const nextVersion = "v" + ((Number.isFinite(numericVersion) ? numericVersion : 1) + 0.1).toFixed(1);
    state.rules[business] = {
      ...clone(draft),
      version: nextVersion,
      updatedAt: fmtDateTime(simTime())
    };
    const previousPeople = new Set(previous.people || []);
    const nextPeople = new Set(draft.people || []);
    const added = [...nextPeople].filter((id) => !previousPeople.has(id)).map(ccName);
    const removed = [...previousPeople].filter((id) => !nextPeople.has(id)).map(ccName);
    const previousExempt = new Set(previous.exemptUsers || []);
    const nextExempt = new Set(draft.exemptUsers || []);
    const addedExempt = [...nextExempt].filter((id) => !previousExempt.has(id));
    const removedExempt = [...previousExempt].filter((id) => !nextExempt.has(id));
    const keys = new Set([...Object.keys(previous.manualWeights || {}), ...Object.keys(draft.manualWeights || {})]);
    const weightChanges = [...keys].filter((id) => JSON.stringify(previous.manualWeights?.[id]) !== JSON.stringify(draft.manualWeights?.[id]));
    const changedZh = [
      draft.enabled !== previous.enabled ? `自动承接 ${previous.enabled ? "开启" : "关闭"} → ${draft.enabled ? "开启" : "关闭"}` : "",
      addedExempt.length ? `新增免转移用户：${addedExempt.join("、")}` : "",
      removedExempt.length ? `移除免转移用户：${removedExempt.join("、")}` : "",
      added.length ? `新增可承接人员：${added.join("、")}` : "",
      removed.length ? `移出可承接人员：${removed.join("、")}` : "",
      ...weightChanges.map((id) => {
        const cc = state.ccs.find((item) => item.id === id);
        const before = Object.prototype.hasOwnProperty.call(previous.manualWeights || {}, id) ? `${previous.manualWeights[id]}（人工）` : `跟随系统 ${cc ? cc.weight : "—"}`;
        const after = Object.prototype.hasOwnProperty.call(draft.manualWeights || {}, id) ? `${draft.manualWeights[id]}（人工）` : `跟随系统 ${cc ? cc.weight : "—"}`;
        return `${ccName(id)} 权重 ${before} → ${after}`;
      })
    ].filter(Boolean);
    const changedEn = [
      draft.enabled !== previous.enabled ? `Auto handoff ${previous.enabled ? "on" : "off"} → ${draft.enabled ? "on" : "off"}` : "",
      addedExempt.length ? `Added exempt users: ${addedExempt.join(", ")}` : "",
      removedExempt.length ? `Removed exempt users: ${removedExempt.join(", ")}` : "",
      added.length ? `Added eligible people: ${added.join(", ")}` : "",
      removed.length ? `Removed eligible people: ${removed.join(", ")}` : "",
      ...weightChanges.map((id) => {
        const cc = state.ccs.find((item) => item.id === id);
        const before = Object.prototype.hasOwnProperty.call(previous.manualWeights || {}, id) ? `${previous.manualWeights[id]} (manual)` : `system ${cc ? cc.weight : "—"}`;
        const after = Object.prototype.hasOwnProperty.call(draft.manualWeights || {}, id) ? `${draft.manualWeights[id]} (manual)` : `system ${cc ? cc.weight : "—"}`;
        return `${ccName(id)} weight ${before} → ${after}`;
      })
    ].filter(Boolean);
    const summaryZh = changedZh.join("；") || "规则无变化";
    const summaryEn = changedEn.join("; ") || "No rule changes";
    addLog({
      ts: simTime(),
      business,
      appointmentId: "—",
      action: "ruleUpdate",
      operator: "huhaihao",
      beforeCC: "—",
      afterCC: "—",
      reasonZh: summaryZh,
      reasonEn: summaryEn,
      ruleVersion: nextVersion,
      snapshot: { titleZh: "规则修改", titleEn: "Rule update", before: previous, after: draft }
    });
    state.rulesDirty = false;
    state.ruleDraft = clone(state.rules[business]);
    closeModal();
    loadRuleForm(business);
    renderTasks();
    renderCapacity();
    renderLogs();
    showToast(L(`规则已保存，版本 ${nextVersion}`, `Rules saved as ${nextVersion}`), "success");
  }

  function openModal(type, payload) {
    state.modal = { type, payload: payload || {} };
    renderModal();
    document.getElementById("modalOverlay").hidden = false;
  }

  function closeModal() {
    state.modal = null;
    document.getElementById("modalOverlay").hidden = true;
    document.getElementById("modalDialog").innerHTML = "";
  }

  function openDrawer(type, payload) {
    state.drawer = { type, payload: payload || {} };
    renderDrawer();
    document.getElementById("drawerOverlay").hidden = false;
  }

  function closeDrawer() {
    state.drawer = null;
    document.getElementById("drawerOverlay").hidden = true;
    document.getElementById("detailDrawer").innerHTML = "";
  }

  function modalFrame(title, subtitle, body, footer) {
    return `
      <div class="modal-header">
        <div><h2 id="modalTitle">${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}</div>
        <button class="close-button" type="button" data-modal-close aria-label="${esc(L("关闭", "Close"))}">×</button>
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-footer">${footer}</div>
    `;
  }

  function renderModal() {
    if (!state.modal) return;
    const { type, payload } = state.modal;
    const dialog = document.getElementById("modalDialog");
    if (type === "assign") {
      const task = state.tasks.find((x) => x.id === payload.taskId);
      if (!task) return;
      const excludeCurrent = task.currentCC && state.ccs.some((cc) => cc.id === task.currentCC);
      const result = computeCandidates(task, { excludeCurrent, autoOnly: false });
      if (!state.modal.form) {
        state.modal.form = { candidateId: result.eligible[0] ? result.eligible[0].cc.id : "", reason: "", note: "" };
      }
      const form = state.modal.form;
      const reallocating = excludeCurrent || task.status === "exception";
      const title = reallocating ? L("重新分配预约", "Reassign appointment") : L("人工分配预约", "Assign appointment");
      const candidateHtml = result.eligible.length
        ? `<div class="candidate-list">${result.eligible.map((item) => `
            <label class="candidate">
              <input type="radio" name="handoffCandidate" value="${esc(item.cc.id)}" ${form.candidateId === item.cc.id ? "checked" : ""}>
              <span>
                <strong>${esc(item.cc.name)} · ${esc(teamName(item.cc.business, item.cc.team))}</strong>
                <small>${esc(L(`系统梯度 ${item.systemWeight} · 生效权重 ${item.weight} · ${item.weightSource === "manual" ? "人工调整" : "跟随系统"} · 当日已排 ${item.todayCount} 条`, `System ${item.systemWeight} · Effective ${item.weight} · ${item.weightSource === "manual" ? "Manual override" : "System default"} · ${item.todayCount} appointment(s) today`))}</small>
              </span>
              <span class="candidate-score"><strong>${item.score}</strong><small>${esc(L("生效权重", "Effective Weight"))}</small></span>
            </label>
          `).join("")}</div>`
        : `<div class="alert danger">${esc(L("当前没有满足可承接名单、休假和预约时间条件的 CC。请调整规则或休息信息后再试。", "No selected CC currently meets leave and appointment-time requirements. Adjust the rule or leave records and try again."))}</div>`;
      const body = `
        <div class="detail-grid" style="margin-bottom:14px">
          <div class="detail-item wide">
            <span>${esc(L("预约", "Appointment"))}</span>
            <strong>${esc(task.id)} · ${esc(task.student)} · ${esc(task.apptTs == null ? "—" : fmtDateTime(task.apptTs))}</strong>
          </div>
          <div class="detail-item"><span>${esc(L("当前 CC", "Current CC"))}</span><strong>${esc(task.currentCC)}</strong></div>
          <div class="detail-item"><span>${esc(L("规则版本", "Rule Version"))}</span><strong>${esc(getRule(task.business).version)}</strong></div>
        </div>
        <h3 style="font-size:14px;margin:0 0 7px">${esc(L("合格候选", "Eligible CCs"))}</h3>
        ${candidateHtml}
        <div class="form-field" style="margin-top:14px">
          <label for="assignReason">${esc(L("分配原因", "Assignment Reason"))}</label>
          <select id="assignReason">
            <option value="">${esc(L("请选择", "Select"))}</option>
            ${REASONS.map((item) => `<option value="${esc(item.id)}" ${form.reason === item.id ? "selected" : ""}>${esc(L(item.zh, item.en))}</option>`).join("")}
          </select>
          <div class="error" id="assignReasonError"></div>
        </div>
        <div class="form-field">
          <label for="assignNote">${esc(L("分配说明", "Assignment Note"))}</label>
          <textarea id="assignNote" placeholder="${esc(L("填写本次分配或改派的具体原因", "Describe the reason for this assignment or reassignment"))}">${esc(form.note)}</textarea>
          <div class="error" id="assignNoteError"></div>
        </div>
      `;
      const footer = `
        <span class="modal-note">${esc(L("成功后立即更新 current_cc，并再次校验目标预约时间冲突。", "Submitting immediately updates current_cc after rechecking appointment-time conflicts."))}</span>
        <button class="button ghost" type="button" data-modal-close>${esc(L("取消", "Cancel"))}</button>
        <button class="button primary" type="button" id="confirmAssign" ${result.eligible.length ? "" : "disabled"}>${esc(L("确认分配", "Confirm Assignment"))}</button>
      `;
      dialog.innerHTML = modalFrame(title, `${task.id} · ${task.student}`, body, footer);
      dialog.querySelectorAll('input[name="handoffCandidate"]').forEach((input) => {
        input.addEventListener("change", () => {
          state.modal.form.candidateId = input.value;
        });
      });
      document.getElementById("assignReason").addEventListener("change", (event) => {
        state.modal.form.reason = event.target.value;
      });
      document.getElementById("assignNote").addEventListener("input", (event) => {
        state.modal.form.note = event.target.value;
      });
      const confirmButton = document.getElementById("confirmAssign");
      if (confirmButton && !confirmButton.disabled) {
        confirmButton.addEventListener("click", () => submitAssignModal(task, result));
      }
      return;
    }

    if (type === "exemptUsers") {
      if (!state.modal.form) state.modal.form = { text: "" };
      const form = state.modal.form;
      const body = `
        <div class="alert info">${esc(L("每行或使用逗号输入一个客户用户 ID。保存规则后，名单只影响新预约确认和新改期，不回溯已有任务。", "Enter one customer User ID per line or separate IDs with commas. After saving, the list affects only new appointment confirmations and reschedules."))}</div>
        <div class="form-field">
          <label for="exemptUsersInput">${esc(L("客户用户 ID", "Customer User IDs"))}</label>
          <textarea id="exemptUsersInput" rows="7" placeholder="${esc(L("每行一个用户 ID\n213900000000000021\n213900000000000022", "One User ID per line\n213900000000000021\n213900000000000022"))}">${esc(form.text)}</textarea>
          <div class="error" id="exemptUsersError"></div>
        </div>
      `;
      const footer = `
        <button class="button ghost" type="button" data-modal-close>${esc(L("取消", "Cancel"))}</button>
        <button class="button primary" type="button" id="confirmExemptUsers">${esc(L("添加到名单", "Add to List"))}</button>
      `;
      dialog.innerHTML = modalFrame(L("添加免转移用户", "Add Exempt Users"), `${businessName(state.ruleBusiness)} · ${L(`${(state.ruleDraft.exemptUsers || []).length} 个已配置`, `${(state.ruleDraft.exemptUsers || []).length} configured`)}`, body, footer);
      const textarea = document.getElementById("exemptUsersInput");
      textarea.addEventListener("input", () => {
        state.modal.form.text = textarea.value;
      });
      document.getElementById("confirmExemptUsers").addEventListener("click", () => {
        const tokens = state.modal.form.text.split(/[\n,，;；\s]+/).map((value) => value.trim()).filter(Boolean);
        const invalid = tokens.filter((value) => !/^[0-9A-Za-z_-]+$/.test(value));
        const error = document.getElementById("exemptUsersError");
        if (!tokens.length) {
          error.textContent = L("请至少输入一个用户 ID", "Enter at least one User ID");
          return;
        }
        if (invalid.length) {
          error.textContent = L(`存在无效用户 ID：${invalid.join("、")}`, `Invalid User IDs: ${invalid.join(", ")}`);
          return;
        }
        const existing = new Set(state.ruleDraft.exemptUsers || []);
        const fresh = [...new Set(tokens)].filter((id) => !existing.has(id));
        if (!fresh.length) {
          error.textContent = L("输入的用户已在免转移名单中", "All entered users are already in the exempt list");
          return;
        }
        state.ruleDraft.exemptUsers = [...(state.ruleDraft.exemptUsers || []), ...fresh];
        state.rulesDirty = !rulesEqual(state.ruleDraft, state.rules[state.ruleBusiness]);
        closeModal();
        renderRuleChrome();
        showToast(L(`已添加 ${fresh.length} 个免转移用户，保存规则后生效`, `Added ${fresh.length} exempt user(s). Save the rule to apply.`), "success");
      });
      return;
    }

    if (type === "ruleConfirm") {
      const draft = payload.draft;
      const selectedCount = (draft.people || []).length;
      const positiveCount = state.ccs.filter((cc) => (draft.people || []).includes(cc.id) && cc.account !== "disabled" && effectiveWeightFor(cc, draft) > 0).length;
      const manualCount = Object.keys(draft.manualWeights || {}).filter((id) => (draft.people || []).includes(id)).length;
      const body = `
        <div class="alert info">${esc(L("保存后只影响之后产生的新分配和人工改派，不会重算已经成功分配且仍有效的任务。", "Saving only affects future automatic assignments and manual reassignments. Existing valid assignments are not reassigned."))}</div>
        <div class="impact-list">
          <div class="impact-item"><span>${esc(L("自动承接", "Automatic handoff"))}</span><strong>${esc(draft.enabled ? L("开启", "On") : L("关闭", "Off"))}</strong></div>
          <div class="impact-item"><span>${esc(L("免转移用户", "Exempt users"))}</span><strong>${esc(L(`${(draft.exemptUsers || []).length} 人`, `${(draft.exemptUsers || []).length} user(s)`))}</strong></div>
          <div class="impact-item"><span>${esc(L("可承接人员", "Eligible people"))}</span><strong>${esc(L(`${selectedCount} 人`, `${selectedCount} people`))}</strong></div>
          <div class="impact-item"><span>${esc(L("生效权重大于 0", "Effective weight above 0"))}</span><strong>${esc(L(`${positiveCount} 人`, `${positiveCount} people`))}</strong></div>
          <div class="impact-item"><span>${esc(L("人工调整权重", "Manual weight overrides"))}</span><strong>${esc(L(`${manualCount} 人`, `${manualCount} people`))}</strong></div>
        </div>
      `;
      const footer = `
        <button class="button ghost" type="button" data-modal-close>${esc(L("取消", "Cancel"))}</button>
        <button class="button primary" type="button" id="confirmRuleSave">${esc(L("确认保存", "Confirm Save"))}</button>
      `;
      dialog.innerHTML = modalFrame(L("确认保存规则", "Confirm Rule Changes"), businessName(payload.business), body, footer);
      document.getElementById("confirmRuleSave").addEventListener("click", () => commitRule(payload.draft, payload.business));
      return;
    }

    if (type === "discard") {
      const body = `<div class="alert">${esc(L("当前业务线有尚未保存的规则修改。放弃后，这些修改将无法恢复。", "This business line has unsaved rule changes. If you discard them, they cannot be restored."))}</div>`;
      const footer = `
        <button class="button ghost" type="button" data-modal-close>${esc(L("继续编辑", "Keep Editing"))}</button>
        <button class="button danger" type="button" id="confirmDiscard">${esc(L("放弃修改", "Discard Changes"))}</button>
      `;
      dialog.innerHTML = modalFrame(L("放弃未保存的修改？", "Discard unsaved changes?"), "", body, footer);
      document.getElementById("confirmDiscard").addEventListener("click", () => {
        const action = state.modal.payload.action;
        state.rulesDirty = false;
        closeModal();
        if (typeof action === "function") action();
      });
      return;
    }

    if (type === "logSnapshot") {
      const log = state.logs.find((x) => x.id === payload.logId);
      if (!log) return;
      dialog.innerHTML = modalFrame(L("规则与权重快照", "Rule and Weight Snapshot"), `${log.appointmentId} · ${logActionLabel(log.action)}`, renderSnapshotBody(log.snapshot), `<button class="button primary" type="button" data-modal-close>${esc(L("关闭", "Close"))}</button>`);
    }
  }

  function submitAssignModal(task, candidateResult) {
    const form = state.modal.form;
    const reasonOk = !!form.reason;
    const noteOk = form.note.trim().length > 0;
    document.getElementById("assignReasonError").textContent = reasonOk ? "" : L("请选择分配原因", "Select a reason");
    document.getElementById("assignNoteError").textContent = noteOk ? "" : L("请填写分配说明", "Enter an assignment note");
    if (!form.candidateId || !reasonOk || !noteOk) return;
    const candidate = candidateResult.eligible.find((item) => item.cc.id === form.candidateId);
    if (!candidate) return;
    const beforeCC = task.currentCC;
    const currentIsCC = state.ccs.some((cc) => cc.id === beforeCC);
    const mode = currentIsCC ? "manualReassign" : "manual";
    const ts = simTime();
    task.currentCC = candidate.cc.id;
    task.team = candidate.cc.team;
    task.status = "assigned";
    task.reason = null;
    task.mode = mode;
    task.lastAssignedTs = ts;
    task.history = task.history || [];
    task.history.push({
      ts,
      action: mode,
      actor: "huhaihao",
      beforeCC,
      afterCC: candidate.cc.id,
      noteZh: reasonOptionLabelIn(form.reason, "zh") + "：" + form.note.trim(),
      noteEn: reasonOptionLabelIn(form.reason, "en") + ": " + form.note.trim()
    });
    task.lastSnapshot = {
      titleZh: currentIsCC ? "人工改派" : "人工分配",
      titleEn: currentIsCC ? "Manual reassignment" : "Manual assignment",
      ruleVersion: getRule(task.business).version,
      candidates: candidateResult.eligible.map((item) => ({
        ccId: item.cc.id,
        name: item.cc.name,
        team: teamName(item.cc.business, item.cc.team),
        weight: item.weight,
        systemWeight: item.systemWeight,
        weightSource: item.weightSource,
        todayCount: item.todayCount,
        score: item.score
      }))
    };
    addLog({
      ts,
      business: task.business,
      appointmentId: task.id,
      action: currentIsCC ? "manualReassign" : "manualAssign",
      operator: "huhaihao",
      beforeCC,
      afterCC: candidate.cc.id,
      reasonZh: reasonOptionLabelIn(form.reason, "zh") + "：" + form.note.trim(),
      reasonEn: reasonOptionLabelIn(form.reason, "en") + ": " + form.note.trim(),
      ruleVersion: getRule(task.business).version,
      snapshot: task.lastSnapshot
    });
    closeModal();
    renderTasks();
    renderCapacity();
    renderLogs();
    showToast(L(`已将 ${task.id} 分配给 ${candidate.cc.name}`, `${task.id} assigned to ${candidate.cc.name}`), "success");
  }

  function handleRematch(taskId) {
    const task = state.tasks.find((x) => x.id === taskId);
    if (!task) return;
    const rule = getRule(task.business);
    if ((rule.exemptUsers || []).includes(String(task.userId))) {
      const ts = simTime();
      task.status = "exempt";
      task.reason = null;
      task.mode = "exempt";
      task.lastSnapshot = { titleZh: "命中免转移用户", titleEn: "Exempt user matched", ruleVersion: rule.version, candidates: [] };
      addLog({
        ts,
        business: task.business,
        appointmentId: task.id,
        action: "exempt",
        operator: "system",
        beforeCC: task.currentCC,
        afterCC: task.currentCC,
        reasonZh: "命中免转移用户名单，保持原 current_cc",
        reasonEn: "Matched the exempt-user list; current_cc retained",
        ruleVersion: rule.version,
        snapshot: task.lastSnapshot
      });
      renderTasks();
      renderLogs();
      showToast(L("命中免转移用户名单，保持原负责人", "Matched the exempt-user list; current CC retained"), "success");
      return;
    }
    if (!rule.enabled) {
      showToast(L("该业务线已关闭自动承接，请先启用规则", "Automatic handoff is off for this business line"), "warning");
      return;
    }
    if (task.apptTs == null) {
      task.status = "exception";
      task.reason = "missingTime";
      renderTasks();
      showToast(L("缺少销售预约时间，无法匹配", "Cannot match without a sales appointment time"), "error");
      return;
    }
    if (["leaveConflict", "staleResult", "invalidTime"].includes(task.reason)) {
      showToast(L("当前任务需要人工处理，不能自动重新匹配", "This task requires manual handling and cannot be rematched automatically"), "warning");
      return;
    }
    const result = computeCandidates(task, { excludeCurrent: false, autoOnly: true });
    const ts = simTime();
    if (!result.eligible.length) {
      task.status = "exception";
      task.reason = state.ccs.some((cc) => cc.id === task.currentCC) ? "reassignFailed" : "noCandidates";
      task.lastSnapshot = {
        titleZh: "重新匹配失败",
        titleEn: "Rematch failed",
        ruleVersion: rule.version,
        candidates: []
      };
      addLog({
        ts,
        business: task.business,
        appointmentId: task.id,
        action: "rematch",
        operator: "system",
        beforeCC: task.currentCC,
        afterCC: task.currentCC,
        reasonZh: "重新匹配失败：" + reasonLabel(task.reason),
        reasonEn: "Rematch failed: " + reasonLabel(task.reason),
        ruleVersion: rule.version,
        snapshot: task.lastSnapshot
      });
      renderTasks();
      renderLogs();
      showToast(L("重新匹配失败：当前没有合格候选", "Rematch failed: no eligible CC"), "error");
      return;
    }
    const chosen = result.eligible[0];
    const beforeCC = task.currentCC;
    const isReassignment = state.ccs.some((cc) => cc.id === beforeCC);
    const mode = isReassignment ? "autoReassign" : "auto";
    task.currentCC = chosen.cc.id;
    task.team = chosen.cc.team;
    task.status = "assigned";
    task.reason = null;
    task.mode = mode;
    task.lastAssignedTs = ts;
    task.history = task.history || [];
    task.history.push({
      ts,
      action: mode,
      actor: "system",
      beforeCC,
      afterCC: chosen.cc.id,
      noteZh: "重新匹配成功",
      noteEn: "Rematch succeeded"
    });
    task.lastSnapshot = {
      titleZh: "自动重新匹配",
      titleEn: "Automatic rematch",
      ruleVersion: rule.version,
      candidates: result.eligible.map((item) => ({
        ccId: item.cc.id,
        name: item.cc.name,
        team: teamName(item.cc.business, item.cc.team),
        weight: item.weight,
        systemWeight: item.systemWeight,
        weightSource: item.weightSource,
        todayCount: item.todayCount,
        score: item.score
      }))
    };
    addLog({
      ts,
      business: task.business,
      appointmentId: task.id,
      action: "rematch",
      operator: "system",
      beforeCC,
      afterCC: chosen.cc.id,
      reasonZh: "重新计算候选并自动分配",
      reasonEn: "Candidates recalculated and assigned automatically",
      ruleVersion: rule.version,
      snapshot: task.lastSnapshot
    });
    renderTasks();
    renderCapacity();
    renderLogs();
    showToast(L(`${task.id} 已重新匹配给 ${chosen.cc.name}`, `${task.id} rematched to ${chosen.cc.name}`), "success");
  }

  function ensureHistory(task) {
    if (!task.history || !task.history.length) {
      task.history = [
        {
          ts: task.createdTs,
          action: "trigger",
          actor: "system",
          beforeCC: task.originalCC,
          afterCC: task.originalCC,
          noteZh: "TMK 确认预约并创建承接任务",
          noteEn: "TMK confirmed the appointment and created the handoff task"
        }
      ];
      if (task.lastAssignedTs) {
        task.history.push({
          ts: task.lastAssignedTs,
          action: task.mode,
          actor: task.mode === "manualReassign" ? "huhaihao" : "system",
          beforeCC: task.originalCC,
          afterCC: task.currentCC,
          noteZh: task.reason ? reasonLabel(task.reason) : "分配成功",
          noteEn: task.reason ? reasonLabel(task.reason) : "Assignment succeeded"
        });
      }
      if (task.status === "exempt") {
        task.history.push({
          ts: task.createdTs + 60000,
          action: "exempt",
          actor: "system",
          beforeCC: task.currentCC,
          afterCC: task.currentCC,
          noteZh: "命中免转移用户名单，保持原 current_cc",
          noteEn: "Matched the exempt-user list; current_cc retained"
        });
      }
      if (task.reason === "leaveConflict") {
        task.history.push({
          ts: vnTs("2026-12-14", "18:50"),
          action: "flag",
          actor: "system",
          beforeCC: task.currentCC,
          afterCC: task.currentCC,
          noteZh: "新增休假后标记休息冲突，保留当前负责人等待人工改派",
          noteEn: "Leave conflict flagged after leave was added; current CC retained pending manual reassignment"
        });
      }
      if (task.reason === "appointmentConflict") {
        task.history.push({
          ts: vnTs("2026-12-14", "18:57"),
          action: "autoReassign",
          actor: "system",
          beforeCC: task.currentCC,
          afterCC: task.currentCC,
          noteZh: "检测到同一 CC 的预约时间冲突，等待重新分配",
          noteEn: "Appointment-time overlap detected for the same CC; waiting for reassignment"
        });
      }
    }
  }

  function escapeForAttribute(value) {
    return esc(value).replaceAll("\n", " ");
  }

  function renderTaskDrawer() {
    const task = state.tasks.find((x) => x.id === state.drawer.payload.taskId);
    const root = document.getElementById("detailDrawer");
    if (!task) return;
    ensureHistory(task);
    const candidates = task.lastSnapshot && task.lastSnapshot.candidates
      ? task.lastSnapshot.candidates
      : computeCandidates(task, { excludeCurrent: task.status === "assigned", autoOnly: false }).eligible.slice(0, 5).map((item) => ({
          ccId: item.cc.id,
          name: item.cc.name,
          team: teamName(item.cc.business, item.cc.team),
          weight: item.weight,
          systemWeight: item.systemWeight,
          weightSource: item.weightSource,
          todayCount: item.todayCount,
          score: item.score
        }));
    const traceRows = candidates.length
      ? candidates.map((item) => `<tr><td>${esc(item.name)}</td><td>${item.systemWeight ?? item.weight}</td><td>${item.weight}</td><td>${esc(item.weightSource === "manual" ? L("人工调整", "Manual") : L("跟随系统", "System"))}</td><td>${item.todayCount ?? "—"}</td><td>${Number(item.score)}</td></tr>`).join("")
      : `<tr><td colspan="6" class="muted">${esc(L("当前没有可展示的候选快照", "No candidate snapshot available"))}</td></tr>`;
    root.innerHTML = `
      <div class="drawer-header">
        <div><h2 id="drawerTitle">${esc(L("分配任务详情", "Assignment Task Details"))}</h2><p>${esc(task.id)} · ${esc(task.student)}</p></div>
        <button class="close-button" type="button" data-drawer-close aria-label="${esc(L("关闭", "Close"))}">×</button>
      </div>
      <div class="drawer-body">
        <div class="detail-section">
          <h3>${esc(L("任务信息", "Task Details"))}</h3>
          <div class="detail-grid">
            <div class="detail-item"><span>${esc(L("任务状态", "Task Status"))}</span><strong>${statusBadge(task.status)}</strong></div>
            <div class="detail-item"><span>${esc(L("需处理原因", "Attention Reason"))}</span><strong>${esc(task.reason ? reasonLabel(task.reason) : "—")}</strong></div>
            <div class="detail-item"><span>${esc(L("原 CC", "Original CC"))}</span><strong>${esc(task.originalCC)}</strong></div>
            <div class="detail-item"><span>${esc(L("当前 CC", "Current CC"))}</span><strong>${esc(task.currentCC)}</strong></div>
            <div class="detail-item"><span>${esc(L("销售预约时间", "Sales Appointment"))}</span><strong>${esc(task.apptTs == null ? "—" : fmtDateTime(task.apptTs))}</strong></div>
            <div class="detail-item"><span>${esc(L("分配方式", "Assignment Mode"))}</span><strong>${modeBadge(task.mode)}</strong></div>
            <div class="detail-item"><span>${esc(L("创建时间", "Created"))}</span><strong>${esc(fmtDateTime(task.createdTs))}</strong></div>
            <div class="detail-item"><span>${esc(L("最近分配时间", "Last Assigned"))}</span><strong>${esc(task.lastAssignedTs == null ? "—" : fmtDateTime(task.lastAssignedTs))}</strong></div>
          </div>
        </div>
        <div class="detail-section">
          <h3>${esc(L("候选排序快照", "Candidate Ranking Snapshot"))}</h3>
          <div class="candidate-trace">
            <table>
              <thead><tr><th>${esc(L("CC", "CC"))}</th><th>${esc(L("系统梯度", "System"))}</th><th>${esc(L("生效权重", "Effective"))}</th><th>${esc(L("权重来源", "Source"))}</th><th>${esc(L("当日已排", "Today"))}</th><th>${esc(L("优先级", "Priority"))}</th></tr></thead>
              <tbody>${traceRows}</tbody>
            </table>
          </div>
        </div>
        <div class="detail-section">
          <h3>${esc(L("处理记录", "Processing History"))}</h3>
          <div class="history-list">
            ${task.history.slice().reverse().map((item) => `
              <div class="history-item">
                <strong>${esc(historyActionLabel(item.action))} · ${esc(operatorName(item.actor))}</strong>
                <p>${esc(fmtDateTime(item.ts))} · ${esc(item.beforeCC || "—")} → ${esc(item.afterCC || "—")}</p>
                <p>${esc(state.lang === "zh" ? item.noteZh : item.noteEn)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderScheduleDrawer() {
    const { ccId } = state.drawer.payload;
    const cc = state.ccs.find((x) => x.id === ccId);
    if (!cc) return;
    const date = state.capacityFilters.date || TODAY;
    const stats = ccLoadStats(cc, date);
    const tasks = activeTasksForCC(cc.id, date, null)
      .filter((x) => x.apptTs != null && x.apptEndTs != null)
      .slice()
      .sort((a, b) => a.apptTs - b.apptTs);
    const conflictIds = new Set();
    tasks.forEach((task, index) => {
      const interval = intervalForTask(task);
      if (tasks.some((other, otherIndex) => otherIndex !== index && overlaps(interval, intervalForTask(other)))) {
        conflictIds.add(task.id);
      }
    });
    const scheduleRows = tasks.map((task) => {
      const start = localParts(task.apptTs);
      const end = localParts(task.apptEndTs);
      const conflict = conflictIds.has(task.id);
      return `
        <div class="schedule-row ${conflict ? "conflict" : ""}">
          <div class="schedule-time">${esc(start.time)}–${esc(end.time)}</div>
          <div class="schedule-main">
            <strong>${esc(task.student)} · ${esc(task.userId)}</strong>
            <small>${esc(task.id)}</small>
          </div>
          <div>${conflict ? `<span class="badge danger">${esc(L("预约时间冲突", "Time conflict"))}</span>` : statusBadge(task.status)}</div>
        </div>
      `;
    }).join("");
    const leaveText = stats.leave ? L(stats.leave.zh, stats.leave.en) : "";
    const root = document.getElementById("detailDrawer");
    root.innerHTML = `
      <div class="drawer-header">
        <div><h2 id="drawerTitle">${esc(cc.name)} · ${esc(L("当日排期", "Daily Schedule"))}</h2><p>${esc(teamName(cc.business, cc.team))} · ${esc(date)}</p></div>
        <button class="close-button" type="button" data-drawer-close aria-label="${esc(L("关闭", "Close"))}">×</button>
      </div>
      <div class="drawer-body">
        <div class="detail-grid" style="margin-bottom:16px">
          <div class="detail-item"><span>${esc(L("承接状态", "Handoff Status"))}</span><strong>${capacityStatusBadge(stats.status)}</strong></div>
          <div class="detail-item"><span>${esc(L("生效权重", "Effective Weight"))}</span><strong>${stats.effectiveWeight} · ${esc(weightSourceLabel(stats.weightSource))}</strong></div>
          <div class="detail-item"><span>${esc(L("系统梯度", "System Weight"))}</span><strong>${stats.systemWeight}</strong></div>
          <div class="detail-item"><span>${esc(L("当日有效预约", "Appointments Today"))}</span><strong>${stats.appointmentCount}</strong></div>
          <div class="detail-item"><span>${esc(L("预约时间冲突", "Time Conflicts"))}</span><strong>${stats.conflictCount}</strong></div>
          <div class="detail-item"><span>${esc(L("当日已占用", "Occupied Today"))}</span><strong>${stats.occupied} ${esc(L("分钟", "min"))}</strong></div>
        </div>
        ${stats.leave ? `<div class="leave-banner">${esc(L("休假：", "Leave: "))}${esc(leaveText)}</div>` : ""}
        <h3 style="font-size:14px;margin:0 0 10px">${esc(L("当日预约", "Appointments Today"))}</h3>
        <div class="schedule-list">${scheduleRows || `<div class="people-empty">${esc(L("当日暂无有效预约", "No active appointments today"))}</div>`}</div>
      </div>
    `;
  }

  function renderDrawer() {
    if (!state.drawer) return;
    if (state.drawer.type === "task") renderTaskDrawer();
    else if (state.drawer.type === "schedule") renderScheduleDrawer();
  }

  function actionLabel(action) {
    return logActionLabel(action);
  }

  function addLog(entry) {
    state.logs.push({
      id: "LOG-" + String(state.logs.length + 1).padStart(4, "0"),
      ...entry
    });
  }

  function seedLogs() {
    const add = (ts, business, appointmentId, action, operator, beforeCC, afterCC, reasonZh, reasonEn, version, snapshot) => {
      addLog({ ts, business, appointmentId, action, operator, beforeCC, afterCC, reasonZh, reasonEn, ruleVersion: version, snapshot });
    };
    add(vnTs("2026-12-14", "18:55"), "vietnam", "AP-20261214-017", "autoReassign", "system", "trixie.ta", "trixie.ta", "检测到同一 CC 的预约时间冲突，自动改派失败", "Appointment-time overlap detected for the same CC; automatic reassignment failed", "v2.3", { titleZh: "自动改派失败", titleEn: "Automatic reassignment failed", candidates: [] });
    add(vnTs("2026-12-14", "18:40"), "vietnam", "AP-20261214-005", "autoReassign", "system", "jun.vo", "mia.nguyen", "原承接人不可用，按生效权重与同日预约数改派", "Original CC unavailable; reassigned by effective weight and same-day load", "v2.3", { titleZh: "自动改派", titleEn: "Automatic reassignment", candidates: [{ ccId: "mia.nguyen", name: "Mia Nguyen", team: "VNCC Team 1 (Macie)", weight: 4, systemWeight: 4, weightSource: "system", todayCount: 0, score: 4 }] });
    add(vnTs("2026-12-14", "18:04"), "vietnam", "AP-20261214-004", "autoAssign", "system", "minh.thu", "thomas.than", "自动分配成功", "Automatic assignment succeeded", "v2.3", { titleZh: "自动分配", titleEn: "Automatic assignment", candidates: [{ ccId: "thomas.than", name: "Thomas Than", team: "VNCC Team 1 (Macie)", weight: 4, systemWeight: 4, weightSource: "system", todayCount: 0, score: 4 }] });
    add(vnTs("2026-12-14", "17:26"), "vietnam", "AP-20261214-018", "manualReassign", "huhaihao", "minh.thu", "anna.nguyen", "业务指定：客户需要晚间高阶课程说明", "Business request: customer needs advanced evening consult", "v2.3", { titleZh: "人工改派", titleEn: "Manual reassignment", candidates: [{ ccId: "anna.nguyen", name: "Anna Nguyen", team: "VNCC Team 1 (Macie)", weight: 4, systemWeight: 4, weightSource: "system", todayCount: 0, score: 4 }] });
    add(vnTs("2026-12-14", "17:12"), "vietnam", "AP-20261214-007", "autoAssign", "system", "minh.thu", "ciara.le", "自动分配成功", "Automatic assignment succeeded", "v2.3", { titleZh: "自动分配", titleEn: "Automatic assignment", candidates: [{ ccId: "ciara.le", name: "Ciara Le", team: "VNCC Team 1 (Macie)", weight: 2, systemWeight: 1, weightSource: "manual", todayCount: 0, score: 2 }] });
    add(vnTs("2026-12-14", "19:02"), "vietnam", "AP-20261214-021", "exempt", "system", "minh.thu", "minh.thu", "命中免转移用户名单，保持原 current_cc", "Matched the exempt-user list; current_cc retained", "v2.3", { titleZh: "无需转移", titleEn: "No handoff", candidates: [] });
    add(vnTs("2026-12-14", "09:00"), "vietnam", "—", "ruleUpdate", "huhaihao", "—", "—", "设置越南可承接人员并将 Ciara Le 生效权重人工调整为 2", "Updated eligible people for Vietnam and manually set Ciara Le effective weight to 2", "v2.3", { titleZh: "规则修改", titleEn: "Rule update", before: { enabled: false, people: [], manualWeights: {} }, after: state.rules.vietnam });
    add(vnTs("2026-12-13", "19:10"), "vietnam", "AP-20261214-008", "autoAssign", "system", "jun.vo", "tracy.dang", "自动分配成功", "Automatic assignment succeeded", "v2.2", { titleZh: "自动分配", titleEn: "Automatic assignment", candidates: [{ ccId: "tracy.dang", name: "Tracy Dang", team: "VNCC Team 1 (Macie)", weight: 1, systemWeight: 1, weightSource: "system", todayCount: 0, score: 1 }] });
  }

  function filteredLogs() {
    const f = state.logFilters;
    return state.logs
      .filter((log) => f.business === "all" || log.business === f.business)
      .filter((log) => f.action === "all" || log.action === f.action)
      .filter((log) => f.operator === "all" || log.operator === f.operator)
      .filter((log) => !f.date || fmtDate(log.ts) === f.date)
      .filter((log) => {
        const keyword = f.search.trim().toLowerCase();
        if (!keyword) return true;
        return [log.appointmentId, log.beforeCC, log.afterCC, log.reasonZh, log.reasonEn].some((value) => String(value || "").toLowerCase().includes(keyword));
      })
      .sort((a, b) => b.ts - a.ts);
  }

  function renderLogs() {
    const rows = filteredLogs();
    const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
    if (state.logPage > totalPages) state.logPage = totalPages;
    const start = (state.logPage - 1) * PAGE_SIZE;
    const pageRows = rows.slice(start, start + PAGE_SIZE);
    const wrap = document.getElementById("logTableWrap");
    if (!rows.length) {
      wrap.innerHTML = emptyState(L("没有符合条件的操作记录", "No matching activity logs"), L("调整筛选条件后重试。", "Adjust the filters and try again."), false);
      document.getElementById("logPagination").innerHTML = "";
      return;
    }
    wrap.innerHTML = `
      <table>
        <thead><tr>
          <th>${esc(L("操作时间", "Time"))}</th>
          <th>${esc(L("业务线", "Business Line"))}</th>
          <th>${esc(L("预约编号", "Appointment ID"))}</th>
          <th>${esc(L("操作类型", "Action"))}</th>
          <th>${esc(L("操作人", "Operator"))}</th>
          <th>${esc(L("变更前 CC", "Before CC"))}</th>
          <th>${esc(L("变更后 CC", "After CC"))}</th>
          <th>${esc(L("原因", "Reason"))}</th>
          <th>${esc(L("规则版本", "Rule Version"))}</th>
          <th>${esc(L("操作", "Actions"))}</th>
        </tr></thead>
        <tbody>
          ${pageRows.map((log) => `
            <tr>
              <td class="nowrap">${esc(fmtDateTime(log.ts))}</td>
              <td>${esc(businessName(log.business))}</td>
              <td>${esc(log.appointmentId)}</td>
              <td><span class="badge ${log.action === "ruleUpdate" ? "info" : log.action === "export" ? "neutral" : log.action === "exempt" ? "warning" : "primary"}">${esc(logActionLabel(log.action))}</span></td>
              <td>${esc(operatorName(log.operator))}</td>
              <td>${esc(log.beforeCC)}</td>
              <td>${esc(log.afterCC)}</td>
              <td><span class="reason-text">${esc(state.lang === "zh" ? log.reasonZh : log.reasonEn)}</span></td>
              <td>${esc(log.ruleVersion)}</td>
              <td><button class="button text small" type="button" data-log-view="${esc(log.id)}">${esc(L("查看快照", "View snapshot"))}</button></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
    renderPagination("logPagination", rows.length, state.logPage, totalPages, "logs");
  }

  function renderSnapshotBody(snapshot) {
    if (!snapshot) return `<div class="muted">${esc(L("没有可展示的快照", "No snapshot available"))}</div>`;
    if (snapshot.candidates) {
      if (!snapshot.candidates.length) return `<div class="alert">${esc(L("本次没有合格候选。", "There were no eligible candidates for this action."))}</div>`;
      return `
        <div class="candidate-trace">
          <table>
            <thead><tr><th>${esc(L("CC", "CC"))}</th><th>${esc(L("系统梯度", "System"))}</th><th>${esc(L("生效权重", "Effective"))}</th><th>${esc(L("来源", "Source"))}</th><th>${esc(L("当日已排", "Today"))}</th><th>${esc(L("优先级", "Priority"))}</th></tr></thead>
            <tbody>${snapshot.candidates.map((item) => `<tr><td>${esc(item.name || item.ccId)}</td><td>${item.systemWeight ?? item.weight}</td><td>${item.weight}</td><td>${esc(item.weightSource === "manual" ? L("人工调整", "Manual") : L("跟随系统", "System"))}</td><td>${item.todayCount ?? "—"}</td><td>${Number(item.score)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      `;
    }
    if (snapshot.before && snapshot.after) {
      return `
        <div class="impact-list">
          <div class="impact-item"><span>${esc(L("修改前", "Before"))}</span><strong>${esc(JSON.stringify(snapshot.before))}</strong></div>
          <div class="impact-item"><span>${esc(L("修改后", "After"))}</span><strong>${esc(JSON.stringify(snapshot.after))}</strong></div>
        </div>
      `;
    }
    return `<div class="muted">${esc(L("没有可展示的快照", "No snapshot available"))}</div>`;
  }

  function downloadXls(filename, headers, rows) {
    const headerHtml = headers.map((cell) => `<th>${esc(cell)}</th>`).join("");
    const bodyHtml = rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("");
    const html = `<html><head><meta charset="utf-8"></head><body><table><thead><tr>${headerHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></body></html>`;
    const blob = new Blob(["\ufeff", html], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename.endsWith(".xls") ? filename : filename + ".xls";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function logExport(typeZh, typeEn, business, count, filters) {
    addLog({
      ts: simTime(),
      business: business === "all" ? "vietnam" : business,
      appointmentId: "—",
      action: "export",
      operator: "huhaihao",
      beforeCC: "—",
      afterCC: "—",
      reasonZh: `导出${typeZh}，共 ${count} 条`,
      reasonEn: `Exported ${typeEn}, ${count} rows`,
      ruleVersion: getRule(business === "all" ? "vietnam" : business).version,
      snapshot: { titleZh: "导出", titleEn: "Export", filters }
    });
    renderLogs();
  }

  function exportTasks() {
    const rows = filteredTasks();
    const headers = [
      L("预约编号", "Appointment ID"), L("用户 ID", "User ID"), L("学生姓名", "Student"), L("业务线", "Business Line"),
      L("承接团队", "Handoff Team"), L("原 CC", "Original CC"), L("当前 CC", "Current CC"), L("销售预约时间", "Sales Appointment"),
      L("任务状态", "Task Status"), L("需处理原因", "Attention Reason"), L("分配方式", "Assignment Mode"), L("最近分配时间", "Last Assigned")
    ];
    const data = rows.map((task) => [
      task.id, task.userId, task.student, businessName(task.business), teamName(task.business, task.team), task.originalCC, task.currentCC,
      task.apptTs == null ? "" : fmtDateTime(task.apptTs), statusLabel(task.status), task.reason ? reasonLabel(task.reason) : "",
      modeLabel(task.mode), task.lastAssignedTs == null ? "" : fmtDateTime(task.lastAssignedTs)
    ]);
    downloadXls(`appointment_handoff_tasks_${state.taskFilters.business}_20261214.xls`, headers, data);
    logExport("分配任务", "assignment tasks", state.taskFilters.business, rows.length, state.taskFilters);
    showToast(L(`已导出 ${rows.length} 条分配任务`, `Exported ${rows.length} assignment tasks`), "success");
  }

  function exportCapacity() {
    const rows = filteredCCs();
    const headers = [
      L("日期", "Date"), L("业务线", "Business Line"), L("CC", "CC"), L("承接团队", "Handoff Team"), L("承接状态", "Status"),
      L("系统梯度", "System Weight"), L("生效权重", "Effective Weight"), L("权重来源", "Weight Source"), L("休假区间", "Leave"),
      L("当日有效预约", "Appointments Today"), L("预约时间冲突", "Time Conflicts"), L("当日已占用分钟", "Occupied Minutes"), L("未来 7 日预约", "Next 7 Days")
    ];
    const data = rows.map(({ cc, stats }) => [
      state.capacityFilters.date, businessName(cc.business), cc.name, teamName(cc.business, cc.team), capacityStatusLabel(stats.status),
      String(stats.systemWeight), String(stats.effectiveWeight), weightSourceLabel(stats.weightSource), stats.leave ? L(stats.leave.zh, stats.leave.en) : "",
      String(stats.appointmentCount), String(stats.conflictCount), String(stats.occupied), String(futureSevenCount(cc.id))
    ]);
    downloadXls(`appointment_handoff_cc_status_${state.capacityFilters.business}_${state.capacityFilters.date}.xls`, headers, data);
    logExport("CC 承接情况", "CC handoff status", state.capacityFilters.business, rows.length, state.capacityFilters);
    showToast(L(`已导出 ${rows.length} 名 CC 的承接情况`, `Exported handoff status for ${rows.length} CCs`), "success");
  }

  function exportLogs() {
    const rows = filteredLogs();
    const headers = [
      L("操作时间", "Time"), L("业务线", "Business Line"), L("预约编号", "Appointment ID"), L("操作类型", "Action"),
      L("操作人", "Operator"), L("变更前 CC", "Before CC"), L("变更后 CC", "After CC"), L("原因", "Reason"), L("规则版本", "Rule Version")
    ];
    const data = rows.map((log) => [
      fmtDateTime(log.ts), businessName(log.business), log.appointmentId, logActionLabel(log.action), operatorName(log.operator),
      log.beforeCC, log.afterCC, state.lang === "zh" ? log.reasonZh : log.reasonEn, log.ruleVersion
    ]);
    downloadXls(`appointment_handoff_activity_20261214.xls`, headers, data);
    logExport("操作记录", "activity log", state.logFilters.business, rows.length, state.logFilters);
    showToast(L(`已导出 ${rows.length} 条操作记录`, `Exported ${rows.length} activity logs`), "success");
  }

  function switchTab(tab, skipDirtyCheck) {
    if (!skipDirtyCheck && state.tab === "rules" && tab !== "rules" && state.rulesDirty) {
      openModal("discard", { action: () => switchTab(tab, true) });
      return;
    }
    state.tab = tab;
    document.querySelectorAll(".tab").forEach((button) => {
      const active = button.dataset.tab === tab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".panel").forEach((panel) => panel.classList.toggle("active", panel.id === `panel-${tab}`));
    if (tab === "tasks") renderTasks();
    if (tab === "capacity") renderCapacity();
    if (tab === "rules") {
      if (!state.ruleDraft) loadRuleForm(state.ruleBusiness);
      else renderRuleChrome();
    }
    if (tab === "logs") renderLogs();
  }

  function resetTaskFilters() {
    state.taskFilters = { business: "vietnam", team: "all", status: "all", mode: "all", dateFrom: "", dateTo: "", search: "" };
    state.taskPage = 1;
    populateAllSelects();
    renderTasks();
  }

  function resetLogFilters() {
    state.logFilters = { business: "all", action: "all", operator: "all", date: "", search: "" };
    state.logPage = 1;
    populateAllSelects();
    renderLogs();
  }

  function readTaskFilters() {
    state.taskFilters.business = document.getElementById("taskBusiness").value;
    state.taskFilters.team = document.getElementById("taskTeam").value;
    state.taskFilters.status = document.getElementById("taskStatus").value;
    state.taskFilters.mode = document.getElementById("taskMode").value;
    state.taskFilters.dateFrom = document.getElementById("taskDateFrom").value;
    state.taskFilters.dateTo = document.getElementById("taskDateTo").value;
    state.taskFilters.search = document.getElementById("taskSearch").value;
  }

  function readCapacityFilters() {
    state.capacityFilters.business = document.getElementById("capacityBusiness").value;
    state.capacityFilters.team = document.getElementById("capacityTeam").value;
    state.capacityFilters.date = document.getElementById("capacityDate").value || TODAY;
  }

  function readLogFilters() {
    state.logFilters.business = document.getElementById("logBusiness").value;
    state.logFilters.action = document.getElementById("logAction").value;
    state.logFilters.operator = document.getElementById("logOperator").value;
    state.logFilters.date = document.getElementById("logDate").value;
    state.logFilters.search = document.getElementById("logSearch").value;
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "zh";
    localStorage.setItem(LANGUAGE_KEY, state.lang);
    document.getElementById("toastRegion").innerHTML = "";
    applyStaticLanguage();
    populateAllSelects();
    renderTasks();
    renderCapacity();
    if (state.tab === "rules") renderRuleChrome();
    renderLogs();
    if (state.drawer) renderDrawer();
    if (state.modal) renderModal();
    document.getElementById("taskMetrics").setAttribute("lang", state.lang === "zh" ? "zh-CN" : "en");
  }

  function bindEvents() {
    document.querySelectorAll(".lang-button").forEach((button) => {
      button.addEventListener("click", () => applyLanguage(button.dataset.lang));
    });
    document.querySelectorAll(".tab").forEach((button) => {
      button.addEventListener("click", () => switchTab(button.dataset.tab, false));
    });

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const mobileBackdrop = document.getElementById("mobileBackdrop");
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      mobileBackdrop.classList.toggle("show", sidebar.classList.contains("open"));
    });
    mobileBackdrop.addEventListener("click", () => {
      sidebar.classList.remove("open");
      mobileBackdrop.classList.remove("show");
    });
    document.getElementById("currentNav").addEventListener("click", () => {
      sidebar.classList.remove("open");
      mobileBackdrop.classList.remove("show");
    });

    document.getElementById("taskBusiness").addEventListener("change", (event) => {
      state.taskFilters.business = event.target.value;
      state.taskFilters.team = "all";
      state.taskPage = 1;
      setSelectOptions(document.getElementById("taskTeam"), teamOptions(state.taskFilters.business, true), "all");
      readTaskFilters();
      renderTasks();
    });
    ["taskTeam", "taskStatus", "taskMode"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        readTaskFilters();
        state.taskPage = 1;
        renderTasks();
      });
    });
    ["taskDateFrom", "taskDateTo", "taskSearch"].forEach((id) => {
      document.getElementById(id).addEventListener(id === "taskSearch" ? "input" : "change", () => {
        readTaskFilters();
        state.taskPage = 1;
        renderTasks();
      });
    });
    document.getElementById("resetTaskFilters").addEventListener("click", resetTaskFilters);
    document.getElementById("exportTasks").addEventListener("click", exportTasks);

    document.getElementById("capacityBusiness").addEventListener("change", (event) => {
      state.capacityFilters.business = event.target.value;
      state.capacityFilters.team = "all";
      setSelectOptions(document.getElementById("capacityTeam"), teamOptions(state.capacityFilters.business, true), "all");
      readCapacityFilters();
      renderCapacity();
    });
    document.getElementById("capacityTeam").addEventListener("change", () => {
      readCapacityFilters();
      renderCapacity();
    });
    document.getElementById("capacityDate").addEventListener("change", () => {
      readCapacityFilters();
      renderCapacity();
    });
    document.getElementById("exportCapacity").addEventListener("click", exportCapacity);

    document.getElementById("ruleBusiness").addEventListener("change", (event) => {
      const target = event.target.value;
      const apply = () => {
        setSelectOptions(document.getElementById("ruleBusiness"), businessOptions(false), target);
        loadRuleForm(target);
      };
      if (state.rulesDirty) {
        event.target.value = state.ruleBusiness;
        openModal("discard", { action: apply });
      } else {
        loadRuleForm(target);
      }
    });
    document.getElementById("ruleEnabled").addEventListener("change", syncRuleDraftFromForm);
    document.getElementById("addExemptUsers").addEventListener("click", () => openModal("exemptUsers", {}));
    document.getElementById("ruleExemptList").addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-exempt]");
      if (!button) return;
      const userId = button.dataset.removeExempt;
      state.ruleDraft.exemptUsers = (state.ruleDraft.exemptUsers || []).filter((id) => id !== userId);
      state.rulesDirty = !rulesEqual(state.ruleDraft, state.rules[state.ruleBusiness]);
      renderRuleChrome();
    });
    document.getElementById("rulePeople").addEventListener("change", (event) => {
      if (event.target.matches("[data-rule-person]")) {
        state.ruleDraft.people = Array.from(document.querySelectorAll('[data-rule-person]:checked')).map((input) => input.dataset.rulePerson);
        Object.keys(state.ruleDraft.manualWeights).forEach((id) => {
          if (!state.ruleDraft.people.includes(id)) delete state.ruleDraft.manualWeights[id];
        });
        state.rulesDirty = !rulesEqual(state.ruleDraft, state.rules[state.ruleBusiness]);
        renderRuleChrome();
        return;
      }
      if (event.target.matches("[data-rule-weight]")) {
        const ccId = event.target.dataset.ruleWeight;
        const raw = event.target.value.trim();
        state.ruleDraft.manualWeights[ccId] = raw === "" ? "" : Number(raw);
        state.rulesDirty = !rulesEqual(state.ruleDraft, state.rules[state.ruleBusiness]);
        renderRuleChrome();
      }
    });
    document.getElementById("rulePeople").addEventListener("input", (event) => {
      if (!event.target.matches("[data-rule-weight]")) return;
      const ccId = event.target.dataset.ruleWeight;
      const raw = event.target.value.trim();
      state.ruleDraft.manualWeights[ccId] = raw === "" ? "" : Number(raw);
      state.rulesDirty = !rulesEqual(state.ruleDraft, state.rules[state.ruleBusiness]);
      const dirtyText = document.getElementById("ruleDirtyState");
      dirtyText.textContent = state.rulesDirty ? L("有未保存的修改", "Unsaved changes") : L("已保存", "All changes saved");
      dirtyText.classList.toggle("dirty", state.rulesDirty);
      document.getElementById("ruleSave").disabled = !state.rulesDirty;
      document.getElementById("ruleReset").disabled = !state.rulesDirty;
    });
    document.getElementById("rulePeople").addEventListener("click", (event) => {
      const button = event.target.closest("[data-reset-weight]");
      if (!button) return;
      delete state.ruleDraft.manualWeights[button.dataset.resetWeight];
      state.rulesDirty = !rulesEqual(state.ruleDraft, state.rules[state.ruleBusiness]);
      renderRuleChrome();
    });
    document.getElementById("ruleReset").addEventListener("click", () => {
      loadRuleForm(state.ruleBusiness);
      showToast(L("已恢复为当前保存的规则", "Restored the saved rules"), "success");
    });
    document.getElementById("ruleSave").addEventListener("click", validateAndOpenRuleConfirm);

    document.getElementById("logBusiness").addEventListener("change", () => {
      readLogFilters();
      state.logPage = 1;
      renderLogs();
    });
    ["logAction", "logOperator"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        readLogFilters();
        state.logPage = 1;
        renderLogs();
      });
    });
    ["logDate", "logSearch"].forEach((id) => {
      document.getElementById(id).addEventListener(id === "logSearch" ? "input" : "change", () => {
        readLogFilters();
        state.logPage = 1;
        renderLogs();
      });
    });
    document.getElementById("resetLogFilters").addEventListener("click", resetLogFilters);
    document.getElementById("exportLogs").addEventListener("click", exportLogs);

    document.getElementById("taskTableWrap").addEventListener("click", (event) => {
      const target = event.target.closest("[data-task-action]");
      if (target) {
        const taskId = target.dataset.id;
        const action = target.dataset.taskAction;
        if (action === "view") openDrawer("task", { taskId });
        if (action === "assign") openModal("assign", { taskId });
        if (action === "rematch") handleRematch(taskId);
        return;
      }
      if (event.target.closest('[data-empty-reset="tasks"]')) resetTaskFilters();
    });
    document.getElementById("taskPagination").addEventListener("click", (event) => {
      const button = event.target.closest("[data-page]");
      if (!button || button.disabled) return;
      state.taskPage = Number(button.dataset.page);
      renderTasks();
    });
    document.getElementById("capacityTableWrap").addEventListener("click", (event) => {
      const target = event.target.closest("[data-cc-view]");
      if (target) openDrawer("schedule", { ccId: target.dataset.ccView });
    });
    document.getElementById("logTableWrap").addEventListener("click", (event) => {
      const target = event.target.closest("[data-log-view]");
      if (target) openModal("logSnapshot", { logId: target.dataset.logView });
    });
    document.getElementById("logPagination").addEventListener("click", (event) => {
      const button = event.target.closest("[data-page]");
      if (!button || button.disabled) return;
      state.logPage = Number(button.dataset.page);
      renderLogs();
    });

    document.querySelectorAll("[data-close='drawer']").forEach((el) => el.addEventListener("click", closeDrawer));
    document.querySelectorAll("[data-close='modal']").forEach((el) => el.addEventListener("click", closeModal));
    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-drawer-close]")) closeDrawer();
      if (event.target.closest("[data-modal-close]")) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (state.modal) closeModal();
      else if (state.drawer) closeDrawer();
      else {
        sidebar.classList.remove("open");
        mobileBackdrop.classList.remove("show");
      }
    });
  }

  function init() {
    seedLogs();
    state.tasks.forEach(ensureHistory);
    state.ccs.forEach((cc) => {
      if (cc.id === "thomas.than") cc.leave = null;
    });
    state.ruleDraft = clone(state.rules[state.ruleBusiness]);
    populateAllSelects();
    loadRuleForm(state.ruleBusiness);
    bindEvents();
    applyLanguage(state.lang);
    renderTasks();
    renderCapacity();
    renderLogs();
  }

  init();
})();
