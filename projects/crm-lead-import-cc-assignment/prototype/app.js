const translations = {
  zh: {
    crmWorkspace: "客户经营工作台",
    dashboard: "管理看板",
    customers: "用户管理",
    orders: "订单管理",
    sales: "销售管理",
    marketing: "营销中心",
    system: "系统管理",
    allBusinessLines: "全部已授权业务线",
    allCC: "全部 CC",
    salesCenter: "销售中心",
    salesLead: "销售组长",
    pageSubtitle: "管理待领取、跟进中、已付费及通话记录",
    importLeads: "导入 leads",
    leadPool: "公海",
    myFollowups: "我的跟进",
    paid: "已付费",
    callRecords: "通话记录",
    searchLead: "搜索手机号 / 用户ID / 姓名",
    reset: "重置",
    search: "查询",
    leadList: "线索列表",
    downloadData: "下载数据",
    userID: "用户ID",
    studentName: "学生姓名",
    businessLine: "业务线",
    phone: "手机号",
    currentCC: "当前 CC",
    followStage: "跟进阶段",
    registeredAt: "注册时间",
    lastFollowup: "最后跟进时间",
    noResults: "没有符合条件的线索",
    adjustFilters: "请调整筛选条件后重试",
    uploadLeads: "上传 Leads",
    uploadSubtitle: "按模板填写后上传，系统将逐行分配接收 CC",
    stepUpload: "上传文件",
    stepReview: "校验结果",
    stepDone: "导入完成",
    supportedFiles: "支持 CSV 或 Excel（.xlsx / .xls）",
    uploadLimit: "单个文件最多 2,000 条记录，文件大小不超过 10MB",
    uploadRule: "系统按手机区号自动映射业务线，重复手机号会自动跳过",
    templateTitle: "导入模板",
    templateHint: "新增 CC Email 为选填列，用于指定接收员工",
    downloadTemplate: "下载模板",
    optional: "选填",
    dropTitle: "拖动文件到此处，或点击选择文件",
    dropHint: "上传后将先校验表头、手机号、渠道和 CC Email",
    removeFile: "移除",
    reviewSubtitle: "请确认每行的接收 CC；未匹配行将沿用现有分配规则",
    readyToImport: "校验通过",
    assignmentMethod: "分配方式",
    result: "结果",
    legendDirect: "指定 CC：邮箱命中可接收员工",
    legendExisting: "现有分配：空值、无效或未匹配",
    importComplete: "线索导入完成",
    completeNote: "返回销售中心后，可在“我的跟进”查看已分配线索",
    cancel: "取消",
    backToUpload: "返回修改文件",
    upload: "上传",
    confirmImport: "确认导入",
    returnSalesCenter: "返回销售中心",
    noPermissionTitle: "暂无导入权限",
    noPermissionCopy: "当前账号不能导入线索，请联系管理员分配销售中心线索导入权限。",
    close: "关闭",
    closeImport: "关闭导入弹窗",
    openNavigation: "展开导航",
    language: "界面语言",
    templateColumns: "模板列",
    mainNavigation: "CRM navigation",
    saudiArabia: "沙特",
    singapore: "新加坡",
    vietnam: "越南",
    malaysia: "马来西亚",
    hongKong: "香港",
    totalRows: "总行数",
    directRows: "指定 CC",
    fallbackRows: "现有分配",
    skippedRows: "已跳过",
    failedRows: "失败",
    directAssign: "指定 CC",
    existingAssign: "现有分配",
    skipped: "已跳过",
    failed: "失败",
    directResult: "指定给匹配员工",
    existingResult: "按现有规则分配",
    skippedResult: "手机号已存在，跳过",
    failedResult: "手机号或渠道校验失败",
    line: "第 {row} 行",
    fileRequired: "请先选择要导入的文件",
    invalidType: "仅支持 CSV、XLS 或 XLSX 文件",
    tooLarge: "文件超过 10MB，请拆分后重新上传",
    tooManyRows: "文件超过 2,000 条记录，请拆分后重新上传",
    missingHeaders: "模板缺少必要表头，请下载最新模板后重试",
    processing: "正在校验文件…",
    parsed: "文件读取成功",
    previewReady: "校验完成，请确认导入结果",
    uploaded: "导入成功：{count} 条线索已处理",
    existingNoMatch: "未匹配",
    directMatched: "已指定",
    completedCopy: "共处理 {total} 行，其中 {direct} 条已指定 CC，{fallback} 条按现有规则分配。",
    downloadStarted: "模板下载已开始",
    dataDownloadStarted: "线索数据下载已开始",
    searchReset: "筛选条件已重置",
    fileRemoved: "已移除文件",
    noImportPermission: "当前账号暂无导入权限",
    fallbackReasons: {
      blank: "未填写",
      invalid: "邮箱无效",
      missing: "员工不存在",
      inactive: "员工已停用",
      businessLine: "无当前业务线权限",
      duplicate: "员工邮箱重复"
    },
    paymentStatus: {
      unpaid: "未付费未体验",
      paid: "已付费"
    },
    stages: {
      pending: "待外呼",
      contacted: "跟进中",
      renewed: "续费跟进"
    },
    closeMenu: "关闭导航",
    leadCount: "共 {count} 条"
  },
  en: {
    crmWorkspace: "Customer Operations",
    dashboard: "Dashboard",
    customers: "Customers",
    orders: "Orders",
    sales: "Sales",
    marketing: "Marketing",
    system: "System",
    allBusinessLines: "All authorized business lines",
    allCC: "All CC",
    salesCenter: "Sales Center",
    salesLead: "Sales Lead",
    pageSubtitle: "Manage lead pool, follow-ups, paid users and call records",
    importLeads: "Import Leads",
    leadPool: "Lead Pool",
    myFollowups: "My Follow-ups",
    paid: "Paid",
    callRecords: "Call Records",
    searchLead: "Search phone / user ID / name",
    reset: "Reset",
    search: "Search",
    leadList: "Lead List",
    downloadData: "Download Data",
    userID: "User ID",
    studentName: "Student Name",
    businessLine: "Business Line",
    phone: "Phone",
    currentCC: "Current CC",
    followStage: "Follow-up Stage",
    registeredAt: "Registered At",
    lastFollowup: "Last Follow-up",
    noResults: "No matching leads",
    adjustFilters: "Adjust the filters and try again",
    uploadLeads: "Upload Leads",
    uploadSubtitle: "Use the template and upload a file to assign a receiving CC row by row",
    stepUpload: "Upload File",
    stepReview: "Review Results",
    stepDone: "Completed",
    supportedFiles: "Supports CSV or Excel (.xlsx / .xls)",
    uploadLimit: "Up to 2,000 records and 10MB per file",
    uploadRule: "Business line is mapped from the phone country code; duplicate phone numbers are skipped",
    templateTitle: "Import Template",
    templateHint: "CC Email is optional and identifies the receiving employee",
    downloadTemplate: "Download Template",
    optional: "Optional",
    dropTitle: "Drop a file here or click to choose",
    dropHint: "Headers, phone numbers, channels and CC Email will be validated first",
    removeFile: "Remove",
    reviewSubtitle: "Confirm each receiving CC. Unmatched rows use the existing allocation rules.",
    readyToImport: "Validated",
    assignmentMethod: "Assignment",
    result: "Result",
    legendDirect: "Assigned CC: email matched an eligible employee",
    legendExisting: "Existing allocation: blank, invalid or unmatched",
    importComplete: "Leads Imported",
    completeNote: "Return to Sales Center and open My Follow-ups to review assigned leads",
    cancel: "Cancel",
    backToUpload: "Change File",
    upload: "Upload",
    confirmImport: "Confirm Import",
    returnSalesCenter: "Return to Sales Center",
    noPermissionTitle: "No Import Permission",
    noPermissionCopy: "This account cannot import leads. Contact an administrator to grant lead import access.",
    close: "Close",
    closeImport: "Close import dialog",
    openNavigation: "Open navigation",
    language: "Interface language",
    templateColumns: "Template columns",
    mainNavigation: "CRM navigation",
    saudiArabia: "Saudi Arabia",
    singapore: "Singapore",
    vietnam: "Vietnam",
    malaysia: "Malaysia",
    hongKong: "Hong Kong",
    totalRows: "Total Rows",
    directRows: "Assigned CC",
    fallbackRows: "Existing Allocation",
    skippedRows: "Skipped",
    failedRows: "Failed",
    directAssign: "Assigned CC",
    existingAssign: "Existing Allocation",
    skipped: "Skipped",
    failed: "Failed",
    directResult: "Assign to matched employee",
    existingResult: "Assigned by existing rules",
    skippedResult: "Duplicate phone number",
    failedResult: "Phone or channel validation failed",
    line: "Row {row}",
    fileRequired: "Choose a file before uploading",
    invalidType: "Only CSV, XLS or XLSX files are supported",
    tooLarge: "The file exceeds 10MB. Split it and upload again.",
    tooManyRows: "The file exceeds 2,000 records. Split it and upload again.",
    missingHeaders: "Required headers are missing. Download the latest template and try again.",
    processing: "Validating the file…",
    parsed: "File loaded",
    previewReady: "Validation complete. Review the assignments.",
    uploaded: "Import complete: {count} leads processed",
    existingNoMatch: "No match",
    directMatched: "Matched",
    completedCopy: "{total} rows processed: {direct} assigned by CC and {fallback} assigned by existing rules.",
    downloadStarted: "Template download started",
    dataDownloadStarted: "Lead data download started",
    searchReset: "Filters reset",
    fileRemoved: "File removed",
    noImportPermission: "This account cannot import leads",
    fallbackReasons: {
      blank: "Blank",
      invalid: "Invalid email",
      missing: "Employee not found",
      inactive: "Employee inactive",
      businessLine: "No business line access",
      duplicate: "Duplicate employee email"
    },
    paymentStatus: {
      unpaid: "Unpaid / No trial",
      paid: "Paid"
    },
    stages: {
      pending: "To call",
      contacted: "Following up",
      renewed: "Renewal follow-up"
    },
    closeMenu: "Close navigation",
    leadCount: "{count} leads"
  }
};

const state = {
  lang: localStorage.getItem("crm-import-cc-lang") || "zh",
  step: 1,
  selectedFile: null,
  parsedRows: [],
  previewRows: [],
  importedRows: [],
  activeTab: "mine",
  sort: { key: "registeredAt", direction: "desc" },
  menuOpen: false,
  toast: null
};

const employeeDirectory = [
  { email: "maya.chen@dinoai.ai", name: "Maya Chen", active: true, businessLines: ["Saudi Arabia", "Singapore", "Malaysia"] },
  { email: "linh.pham@dinoai.ai", name: "Linh Pham", active: true, businessLines: ["Vietnam", "Singapore", "Malaysia"] },
  { email: "basmah.mohamed@dinoai.ai", name: "Basmah Mohamed", active: true, businessLines: ["Saudi Arabia"] },
  { email: "inactive.cc@dinoai.ai", name: "Inactive CC", active: false, businessLines: ["Saudi Arabia"] },
  { email: "hong.kong@dinoai.ai", name: "Wing Chan", active: true, businessLines: ["Hong Kong"] }
];

const countryMap = {
  "966": "Saudi Arabia",
  "65": "Singapore",
  "84": "Vietnam",
  "60": "Malaysia",
  "852": "Hong Kong"
};

let leads = [
  { userID: "2127619698963275778", name: "إياد المالكي", businessLine: "Saudi Arabia", phone: "+966 556997791", cc: "Basmah Mohamed", stage: "pending", registeredAt: "2026-12-01 12:24", lastFollowup: "2026-12-01 12:24", status: "unpaid" },
  { userID: "2127594533365768194", name: "ننوش", businessLine: "Saudi Arabia", phone: "+966 542559447", cc: "Basmah Mohamed", stage: "pending", registeredAt: "2026-12-01 10:44", lastFollowup: "2026-12-01 10:44", status: "unpaid" },
  { userID: "2127562320968441858", name: "أميره سعد", businessLine: "Saudi Arabia", phone: "+966 539635044", cc: "Basmah Mohamed", stage: "pending", registeredAt: "2026-12-01 08:36", lastFollowup: "2026-12-01 08:36", status: "unpaid" },
  { userID: "2127547724719218689", name: "مسفر الحارثي", businessLine: "Saudi Arabia", phone: "+966 504575244", cc: "Basmah Mohamed", stage: "contacted", registeredAt: "2026-12-01 07:38", lastFollowup: "2026-12-01 09:10", status: "unpaid" }
];

const el = {
  layer: document.querySelector("#import-layer"),
  modal: document.querySelector(".import-modal"),
  fileInput: document.querySelector("#file-input"),
  dropZone: document.querySelector("#drop-zone"),
  selectedFile: document.querySelector("#selected-file"),
  fileName: document.querySelector("#file-name"),
  fileSize: document.querySelector("#file-size"),
  fileError: document.querySelector("#file-error"),
  uploadButton: document.querySelector("#upload-button"),
  backButton: document.querySelector("#back-to-upload"),
  confirmButton: document.querySelector("#confirm-import"),
  finishButton: document.querySelector("#finish-import"),
  footerCancel: document.querySelector("#footer-cancel"),
  resultSummary: document.querySelector("#result-summary"),
  completeSummary: document.querySelector("#complete-summary"),
  previewBody: document.querySelector("#preview-body"),
  resultFileName: document.querySelector("#result-file-name"),
  completeCopy: document.querySelector("#complete-copy"),
  toast: document.querySelector("#toast"),
  leadBody: document.querySelector("#lead-table-body"),
  leadEmpty: document.querySelector("#lead-empty"),
  recordCount: document.querySelector("#record-count")
};

function t(key, vars = {}) {
  let value = translations[state.lang][key] ?? key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replaceAll(`{${name}}`, String(replacement));
  });
  return value;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function normalizeHeader(value) {
  return String(value ?? "").trim().toLowerCase().replace(/[\s_-]+/g, " ");
}

function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

function showToast(key, vars = {}) {
  state.toast = { key, vars };
  el.toast.textContent = t(key, vars);
  el.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => el.toast.classList.remove("show"), 2600);
}

function getBusinessLine(countryCode) {
  return countryMap[String(countryCode ?? "").replace(/\D/g, "")] || "Saudi Arabia";
}

function evaluateEmail(email, businessLine) {
  const normalized = normalizeEmail(email);
  if (!normalized) return { type: "fallback", reason: "blank" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return { type: "fallback", reason: "invalid" };
  const matches = employeeDirectory.filter((employee) => normalizeEmail(employee.email) === normalized);
  if (!matches.length) return { type: "fallback", reason: "missing" };
  if (matches.length > 1) return { type: "fallback", reason: "duplicate" };
  const employee = matches[0];
  if (!employee.active) return { type: "fallback", reason: "inactive" };
  if (!employee.businessLines.includes(businessLine)) return { type: "fallback", reason: "businessLine" };
  return { type: "direct", employee };
}

function setStep(step) {
  state.step = step;
  document.querySelectorAll(".step-panel").forEach((panel) => {
    panel.classList.toggle("active", Number(panel.dataset.step) === step);
  });
  document.querySelectorAll("[data-step-indicator]").forEach((indicator) => {
    const value = Number(indicator.dataset.stepIndicator);
    indicator.classList.toggle("active", value === step);
    indicator.classList.toggle("done", value < step);
  });
  el.uploadButton.hidden = step !== 1;
  el.footerCancel.hidden = step !== 1;
  el.backButton.hidden = step !== 2;
  el.confirmButton.hidden = step !== 2;
  el.finishButton.hidden = step !== 3;
  el.uploadButton.disabled = !state.selectedFile;
  requestAnimationFrame(() => {
    const active = document.querySelector(".step-panel.active");
    if (active) active.closest(".modal-body")?.scrollTo({ top: 0, behavior: "instant" });
  });
}

function openImport() {
  if (new URLSearchParams(location.search).get("permission") === "denied") {
    showToast("noImportPermission");
    return;
  }
  el.layer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  setStep(1);
  el.fileInput.focus({ preventScroll: true });
}

function closeImport() {
  el.layer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  document.querySelector("#open-import").focus({ preventScroll: true });
}

function resetFileError() {
  el.fileError.hidden = true;
  el.fileError.textContent = "";
}

function setFile(file) {
  resetFileError();
  if (!file) return;
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (!["csv", "xls", "xlsx"].includes(extension)) {
    el.fileError.textContent = t("invalidType");
    el.fileError.hidden = false;
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    el.fileError.textContent = t("tooLarge");
    el.fileError.hidden = false;
    return;
  }
  state.selectedFile = file;
  state.parsedRows = [];
  state.previewRows = [];
  el.selectedFile.hidden = false;
  el.fileName.textContent = file.name;
  el.fileSize.textContent = `${formatBytes(file.size)} · ${t("uploadLimit")}`;
  el.uploadButton.disabled = false;
}

function removeFile() {
  state.selectedFile = null;
  state.parsedRows = [];
  state.previewRows = [];
  el.fileInput.value = "";
  el.selectedFile.hidden = true;
  el.uploadButton.disabled = true;
  resetFileError();
  showToast("fileRemoved");
}

async function readWorkbook(file) {
  if (typeof XLSX === "undefined") {
    throw new Error("Spreadsheet reader unavailable");
  }
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array", cellDates: false });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!sheet) throw new Error("No worksheet");
  const rawRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "", raw: false });
  if (!rawRows.length) return [];
  const headers = rawRows[0].map(normalizeHeader);
  const required = ["phone number", "phone country code", "channel code"];
  if (required.some((header) => !headers.includes(header))) {
    throw new Error(t("missingHeaders"));
  }
  const indexes = {
    phone: headers.indexOf("phone number"),
    country: headers.indexOf("phone country code"),
    channel: headers.indexOf("channel code"),
    remark: headers.indexOf("follow remark"),
    ccEmail: headers.indexOf("cc email")
  };
  return rawRows.slice(1)
    .filter((row) => row.some((cell) => String(cell ?? "").trim()))
    .map((row, index) => ({
      sourceRow: index + 2,
      phone: String(row[indexes.phone] ?? "").trim(),
      countryCode: String(row[indexes.country] ?? "").trim(),
      channel: String(row[indexes.channel] ?? "").trim(),
      remark: indexes.remark >= 0 ? String(row[indexes.remark] ?? "").trim() : "",
      ccEmail: indexes.ccEmail >= 0 ? String(row[indexes.ccEmail] ?? "").trim() : ""
    }));
}

function buildPreview(rows) {
  const seenPhones = new Set(leads.map((lead) => lead.phone.replace(/\D/g, "")));
  return rows.map((row) => {
    const businessLine = getBusinessLine(row.countryCode);
    const normalizedPhone = String(row.phone).replace(/\D/g, "");
    if (!row.phone || !row.channel) {
      return { ...row, businessLine, type: "failed", reason: "validation" };
    }
    if (seenPhones.has(normalizedPhone)) {
      return { ...row, businessLine, type: "skipped", reason: "duplicatePhone" };
    }
    seenPhones.add(normalizedPhone);
    const evaluation = evaluateEmail(row.ccEmail, businessLine);
    return { ...row, businessLine, ...evaluation };
  });
}

function summaryMarkup(rows) {
  const counts = {
    total: rows.length,
    direct: rows.filter((row) => row.type === "direct").length,
    fallback: rows.filter((row) => row.type === "fallback").length,
    skipped: rows.filter((row) => row.type === "skipped").length,
    failed: rows.filter((row) => row.type === "failed").length
  };
  return [
    ["totalRows", counts.total, "total"],
    ["directRows", counts.direct, "direct"],
    ["fallbackRows", counts.fallback, "fallback"],
    ["skippedRows", counts.skipped, "skipped"],
    ["failedRows", counts.failed, "failed"]
  ].map(([label, value, className]) => `
    <div class="summary-card ${className}">
      <span>${t(label)}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
}

function methodLabel(row) {
  if (row.type === "direct") return `<span class="method direct"><i></i>${t("directAssign")}</span>`;
  if (row.type === "skipped") return `<span class="method skipped"><i></i>${t("skipped")}</span>`;
  if (row.type === "failed") return `<span class="method failed"><i></i>${t("failed")}</span>`;
  return `<span class="method fallback"><i></i>${t("existingAssign")}</span>`;
}

function resultText(row) {
  if (row.type === "direct") return t("directResult");
  if (row.type === "skipped") return t("skippedResult");
  if (row.type === "failed") return t("failedResult");
  return `${t("existingResult")} · ${t("fallbackReasons")[row.reason] || t("existingNoMatch")}`;
}

function renderPreview() {
  el.resultFileName.textContent = state.selectedFile?.name || "";
  el.resultSummary.innerHTML = summaryMarkup(state.previewRows);
  el.previewBody.innerHTML = state.previewRows.map((row) => `
    <tr>
      <td>${row.sourceRow}</td>
      <td>${escapeHtml(row.phone)}</td>
      <td>${escapeHtml(row.countryCode)}</td>
      <td>${escapeHtml(row.channel)}</td>
      <td>${escapeHtml(row.ccEmail || "—")}</td>
      <td>${methodLabel(row)}</td>
      <td>${escapeHtml(resultText(row))}</td>
    </tr>
  `).join("");
}

async function processUpload() {
  if (!state.selectedFile) {
    showToast("fileRequired");
    return;
  }
  resetFileError();
  el.uploadButton.disabled = true;
  const original = el.uploadButton.querySelector("span");
  const previousText = original.textContent;
  original.textContent = t("processing");
  try {
    const rows = await readWorkbook(state.selectedFile);
    if (!rows.length) throw new Error(t("missingHeaders"));
    if (rows.length > 2000) throw new Error(t("tooManyRows"));
    state.parsedRows = rows;
    state.previewRows = buildPreview(rows);
    renderPreview();
    setStep(2);
    showToast("previewReady");
  } catch (error) {
    el.fileError.textContent = error?.message || t("missingHeaders");
    el.fileError.hidden = false;
  } finally {
    original.textContent = previousText;
    el.uploadButton.disabled = !state.selectedFile;
  }
}

function confirmImport() {
  const successful = state.previewRows.filter((row) => row.type === "direct" || row.type === "fallback");
  state.importedRows = successful.map((row, index) => {
    const owner = row.type === "direct" ? row.employee.name : fallbackOwner(row.businessLine);
    return {
      userID: `IMP-${Date.now().toString().slice(-5)}${String(index + 1).padStart(2, "0")}`,
      name: row.phone,
      businessLine: row.businessLine,
      phone: row.phone,
      cc: owner,
      stage: "pending",
      registeredAt: "2026-12-01 13:42",
      lastFollowup: "2026-12-01 13:42",
      status: "unpaid"
    };
  });
  leads = [...state.importedRows, ...leads];
  const counts = {
    total: state.previewRows.length,
    direct: state.previewRows.filter((row) => row.type === "direct").length,
    fallback: state.previewRows.filter((row) => row.type === "fallback").length
  };
  el.completeCopy.textContent = t("completedCopy", counts);
  el.completeSummary.innerHTML = [
    [t("totalRows"), counts.total],
    [t("directRows"), counts.direct],
    [t("fallbackRows"), counts.fallback]
  ].map(([label, value]) => `<div class="summary-card"><span>${label}</span><strong>${value}</strong></div>`).join("");
  setStep(3);
  renderLeads();
  showToast("uploaded", { count: counts.total });
}

function fallbackOwner(businessLine) {
  if (businessLine === "Vietnam") return "Linh Pham";
  if (businessLine === "Singapore") return "Maya Chen";
  if (businessLine === "Hong Kong") return "Wing Chan";
  return "Basmah Mohamed";
}

function renderLeads() {
  const search = document.querySelector("#lead-search").value.trim().toLowerCase();
  const businessLine = document.querySelector("#business-line-filter").value;
  const cc = document.querySelector("#cc-filter").value;
  const filtered = leads.filter((lead) => {
    const matchesSearch = !search || [lead.userID, lead.name, lead.phone].some((value) => String(value).toLowerCase().includes(search));
    const matchesLine = businessLine === "all" || lead.businessLine === businessLine;
    const matchesCc = cc === "all" || lead.cc === cc;
    return matchesSearch && matchesLine && matchesCc;
  }).sort((a, b) => {
    const direction = state.sort.direction === "asc" ? 1 : -1;
    return String(a[state.sort.key]).localeCompare(String(b[state.sort.key])) * direction;
  });

  el.recordCount.textContent = t("leadCount", { count: filtered.length });
  el.leadEmpty.hidden = filtered.length > 0;
  el.leadBody.innerHTML = filtered.map((lead) => `
    <tr>
      <td>${escapeHtml(lead.userID)}</td>
      <td>${escapeHtml(lead.name)}</td>
      <td>${t(businessLineKey(lead.businessLine))}</td>
      <td>${escapeHtml(lead.phone)}</td>
      <td><span class="cc-pill">${escapeHtml(lead.cc)}</span></td>
      <td><span class="stage-pill">${t("stages")[lead.stage]}</span></td>
      <td>${escapeHtml(lead.registeredAt)}</td>
      <td>${escapeHtml(lead.lastFollowup)}</td>
    </tr>
  `).join("");
}

function businessLineKey(value) {
  return {
    "Saudi Arabia": "saudiArabia",
    "Singapore": "singapore",
    "Vietnam": "vietnam",
    "Malaysia": "malaysia",
    "Hong Kong": "hongKong"
  }[value] || value;
}

function applyLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("crm-import-cc-lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
  document.querySelectorAll(".language-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  const menuToggle = document.querySelector("#menu-toggle");
  menuToggle.setAttribute("aria-label", t(state.menuOpen ? "closeMenu" : "openNavigation"));
  renderLeads();
  if (state.step === 2) renderPreview();
  if (state.step === 3 && state.previewRows.length) {
    const counts = {
      total: state.previewRows.length,
      direct: state.previewRows.filter((row) => row.type === "direct").length,
      fallback: state.previewRows.filter((row) => row.type === "fallback").length
    };
    el.completeCopy.textContent = t("completedCopy", counts);
    el.completeSummary.innerHTML = [
      [t("totalRows"), counts.total],
      [t("directRows"), counts.direct],
      [t("fallbackRows"), counts.fallback]
    ].map(([label, value]) => `<div class="summary-card"><span>${label}</span><strong>${value}</strong></div>`).join("");
  }
  if (state.toast && el.toast.classList.contains("show")) {
    el.toast.textContent = t(state.toast.key, state.toast.vars);
  }
}

function downloadTemplate() {
  if (typeof XLSX === "undefined") {
    showToast("processing");
    return;
  }
  const data = [
    ["Phone Number", "Phone Country Code", "Channel Code", "FOLLOW Remark", "CC Email"],
    ["81234567", "65", "SG000Fq", "follow remark", "maya.chen@dinoai.ai"]
  ];
  const worksheet = XLSX.utils.aoa_to_sheet(data);
  worksheet["!cols"] = [{ wch: 24 }, { wch: 21 }, { wch: 18 }, { wch: 30 }, { wch: 28 }];
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  XLSX.writeFile(workbook, "leads_import_template.xlsx");
  showToast("downloadStarted");
}

function downloadLeadData() {
  const headers = ["User ID", "Student Name", "Business Line", "Phone", "Current CC", "Follow-up Stage", "Registered At", "Last Follow-up"];
  const rows = leads.map((lead) => [lead.userID, lead.name, lead.businessLine, lead.phone, lead.cc, t("stages")[lead.stage], lead.registeredAt, lead.lastFollowup]);
  const table = `<table><thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const blob = new Blob([`<!doctype html><meta charset="utf-8">${table}`], { type: "application/vnd.ms-excel;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "sales_leads.xls";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  showToast("dataDownloadStarted");
}

function bindEvents() {
  document.querySelectorAll(".language-button").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.lang));
  });
  document.querySelectorAll("[data-action='open-import']").forEach((button) => button.addEventListener("click", openImport));
  document.querySelectorAll("[data-action='close-import']").forEach((button) => button.addEventListener("click", closeImport));
  el.dropZone.addEventListener("click", () => el.fileInput.click());
  el.fileInput.addEventListener("change", () => setFile(el.fileInput.files?.[0]));
  document.querySelector("#remove-file").addEventListener("click", removeFile);
  el.uploadButton.addEventListener("click", processUpload);
  el.backButton.addEventListener("click", () => setStep(1));
  el.confirmButton.addEventListener("click", confirmImport);
  el.finishButton.addEventListener("click", closeImport);
  document.querySelector("#download-template").addEventListener("click", downloadTemplate);
  document.querySelector("#download-data").addEventListener("click", downloadLeadData);
  document.querySelector("#query-leads").addEventListener("click", renderLeads);
  document.querySelector("#reset-filters").addEventListener("click", () => {
    document.querySelector("#lead-search").value = "";
    document.querySelector("#business-line-filter").value = "all";
    document.querySelector("#cc-filter").value = "all";
    renderLeads();
    showToast("searchReset");
  });
  document.querySelectorAll("[data-tab]").forEach((tab) => tab.addEventListener("click", () => {
    state.activeTab = tab.dataset.tab;
    document.querySelectorAll("[data-tab]").forEach((item) => item.classList.toggle("active", item === tab));
    renderLeads();
  }));
  document.querySelectorAll(".sort-button").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.sort;
    state.sort = {
      key,
      direction: state.sort.key === key && state.sort.direction === "desc" ? "asc" : "desc"
    };
    renderLeads();
  }));
  document.querySelector("#menu-toggle").addEventListener("click", () => {
    state.menuOpen = !state.menuOpen;
    document.querySelector("#sidebar").classList.toggle("open", state.menuOpen);
    document.querySelector("#menu-toggle").setAttribute("aria-label", t(state.menuOpen ? "closeMenu" : "openNavigation"));
  });
  document.querySelectorAll(".nav-item").forEach((item) => item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((node) => node.classList.toggle("active", node === item));
    if (window.innerWidth <= 720) {
      state.menuOpen = false;
      document.querySelector("#sidebar").classList.remove("open");
    }
  }));
  ["dragenter", "dragover"].forEach((eventName) => el.dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    el.dropZone.classList.add("dragging");
  }));
  ["dragleave", "drop"].forEach((eventName) => el.dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    el.dropZone.classList.remove("dragging");
  }));
  el.dropZone.addEventListener("drop", (event) => setFile(event.dataTransfer?.files?.[0]));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && el.layer.getAttribute("aria-hidden") === "false") closeImport();
  });
}

function init() {
  bindEvents();
  applyLanguage(state.lang);
  renderLeads();
  if (new URLSearchParams(location.search).get("permission") === "denied") {
    document.querySelector("#permission-state").hidden = false;
    el.layer.setAttribute("aria-hidden", "true");
  } else {
    setStep(1);
  }
}

init();
