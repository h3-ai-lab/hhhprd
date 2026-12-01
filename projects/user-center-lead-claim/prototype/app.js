const CURRENT_USER = {
  zh: "林嘉",
  en: "Lin Jia"
};

let people = [
  {
    id: "2122186303201611778", name: "Linh An", phone: "+84 908 326 118", userStatus: "unpaid_new",
    payTime: "", consult: "requested", appointment: "2026-12-02T10:30:00+07:00", userType: "formal",
    age: "6–8", level: "Level 2", regSource: "Ad", regMethod: "Phone", login: "+84 908 326 118",
    otp: "••••", landing: "facebook_LF (VN_Dec)", channelCode: "VN-FB-1024", appSource: "—",
    adChannel: "Facebook", campaign: "VN_Dec_Lead", adGroup: "Interest_AI", ad: "Video_A",
    business: "vn", registered: "2026-12-01", expiry: "—", promo: "—", owner: "", modified: "Admin"
  },
  {
    id: "2122112568339942019", name: "Arjun Lee", phone: "+60 17 483 2290", userStatus: "trial",
    payTime: "", consult: "not_requested", appointment: "", userType: "formal",
    age: "3–5", level: "Level 1", regSource: "Organic", regMethod: "Phone", login: "+60 17 483 2290",
    otp: "••••", landing: "google_Search_MY", channelCode: "MY-GG-2088", appSource: "—",
    adChannel: "Google", campaign: "MY_AlwaysOn", adGroup: "Brand_EN", ad: "Search_A",
    business: "my", registered: "2026-12-01", expiry: "—", promo: "TRIAL7", owner: "", modified: "Admin"
  },
  {
    id: "2122098177544161184", name: "Mia Wong", phone: "", userStatus: "unpaid_new",
    payTime: "", consult: "not_requested", appointment: "", userType: "guest",
    age: "3–5", level: "—", regSource: "Referral", regMethod: "Apple", login: "—",
    otp: "—", landing: "referral_member", channelCode: "MY-REF-001", appSource: "App Store",
    adChannel: "—", campaign: "—", adGroup: "—", ad: "—",
    business: "my", registered: "2026-11-30", expiry: "—", promo: "—", owner: "", modified: "System"
  },
  {
    id: "2121987655431120081", name: "Sarah Tan", phone: "+65 8123 6702", userStatus: "paid",
    payTime: "2026-11-28 18:04", consult: "requested", appointment: "2026-11-27T15:00:00+08:00",
    userType: "formal", age: "9–12", level: "Level 3", regSource: "Ad", regMethod: "Phone",
    login: "+65 8123 6702", otp: "••••", landing: "tiktok_Leads_HK", channelCode: "HK-TT-7710",
    appSource: "—", adChannel: "TikTok", campaign: "HK_Thanksgiving", adGroup: "Parents", ad: "Spark_2",
    business: "hk", registered: "2026-11-26", expiry: "2027-11-28", promo: "BF2026",
    owner: "陈敏", modified: "Rose"
  },
  {
    id: "2121875542218807390", name: "Nok P.", phone: "+66 92 554 2108", userStatus: "unpaid_new",
    payTime: "", consult: "not_requested", appointment: "", userType: "formal",
    age: "6–8", level: "Level 1", regSource: "Ad", regMethod: "Phone", login: "+66 92 554 2108",
    otp: "••••", landing: "line_Lead_TH", channelCode: "TH-LN-0031", appSource: "—",
    adChannel: "LINE", campaign: "TH_Winter", adGroup: "New_Parents", ad: "Chat_Lead",
    business: "th", registered: "2026-11-30", expiry: "—", promo: "—", owner: "", modified: "Admin",
    conflictOnClaim: true, conflictOwner: "赵晴"
  },
  {
    id: "2121764419072451562", name: "Hana Kim", phone: "+82 10 4821 7066", userStatus: "paid",
    payTime: "2026-11-25 09:44", consult: "requested", appointment: "2026-11-24T19:30:00+09:00",
    userType: "formal", age: "6–8", level: "Level 2", regSource: "Organic", regMethod: "Google",
    login: "hana.kim@example.com", otp: "—", landing: "—", channelCode: "—", appSource: "Google Play",
    adChannel: "—", campaign: "—", adGroup: "—", ad: "—",
    business: "kr", registered: "2026-11-20", expiry: "2027-05-25", promo: "WELCOME10",
    owner: "me", modified: "Lin"
  },
  {
    id: "2121653388410061226", name: "David Tan", phone: "+60 12 771 6058", userStatus: "unpaid_new",
    payTime: "", consult: "not_requested", appointment: "", userType: "guest",
    age: "9–12", level: "—", regSource: "Organic", regMethod: "Phone", login: "—",
    otp: "—", landing: "—", channelCode: "—", appSource: "Web",
    adChannel: "—", campaign: "—", adGroup: "—", ad: "—",
    business: "my", registered: "2026-11-29", expiry: "—", promo: "—", owner: "", modified: "System",
    hasLead: false
  },
  {
    id: "2121521198764400054", name: "Aisha Rahman", phone: "+62 812 5531 994", userStatus: "trial",
    payTime: "", consult: "requested", appointment: "2026-12-03T14:00:00+07:00", userType: "formal",
    age: "3–5", level: "Level 1", regSource: "Ad", regMethod: "Phone", login: "+62 812 5531 994",
    otp: "••••", landing: "instagram_Lead_ID", channelCode: "ID-IG-3201", appSource: "—",
    adChannel: "Instagram", campaign: "ID_December", adGroup: "Young_Learners", ad: "Reels_B",
    business: "id", registered: "2026-11-29", expiry: "—", promo: "TRIAL7", owner: "", modified: "Admin"
  },
  {
    id: "2121410087632209348", name: "Minh Tran", phone: "+84 901 224 663", userStatus: "unpaid_new",
    payTime: "", consult: "not_requested", appointment: "", userType: "formal",
    age: "6–8", level: "Level 2", regSource: "Ad", regMethod: "Phone", login: "+84 901 224 663",
    otp: "••••", landing: "tiktok_Leads_VN", channelCode: "VN-TT-8811", appSource: "—",
    adChannel: "TikTok", campaign: "VN_December_Prospecting", adGroup: "Parents_25_44", ad: "UGC_C",
    business: "vn", registered: "2026-11-28", expiry: "—", promo: "—", owner: "", modified: "Admin"
  },
  {
    id: "2121399875140037683", name: "Kavya Nair", phone: "+65 9011 8820", userStatus: "paid",
    payTime: "2026-11-20 12:18", consult: "not_requested", appointment: "", userType: "formal",
    age: "9–12", level: "Level 3", regSource: "Organic", regMethod: "Google", login: "kavya.n@example.com",
    otp: "—", landing: "—", channelCode: "—", appSource: "Web",
    adChannel: "—", campaign: "—", adGroup: "—", ad: "—",
    business: "hk", registered: "2026-11-12", expiry: "2027-02-20", promo: "—",
    owner: "周颖", modified: "Rose"
  }
];

const messages = {
  zh: {
    brandSub: "客户经营工作台", customerOps: "客户经营", userManagement: "用户管理", userList: "用户列表",
    mainMenu: "主菜单", language: "语言",
    userCenter: "用户中心", accountRole: "销售专员", online: "系统运行正常",
    search: "查询", searchPlaceholder: "用户 ID / 姓名 / 登录账号", all: "全部",
    userType: "用户类型", formal: "正式用户", guest: "游客用户",
    regMethod: "注册方式", phoneMethod: "手机号", google: "Google", apple: "Apple", email: "邮箱",
    regSource: "注册来源", organic: "自然流量", ad: "广告", referral: "推荐",
    landing: "渠道来源-落地页", appSource: "渠道来源-App", adChannel: "广告渠道",
    campaign: "活动", adGroup: "广告组", ad: "广告", business: "业务线",
    vn: "越南", my: "马来西亚", hk: "香港", id: "印度尼西亚", th: "泰国", kr: "韩国",
    userStatus: "用户状态", unpaidNew: "未付费未体验", trial: "未付费体验中", paid: "已付费", disabledStatus: "已停用",
    consultation: "用户咨询预约", requested: "已预约", notRequested: "未预约",
    registrationTime: "注册时间", startDate: "开始日期", endDate: "结束日期",
    export: "导出", batchClaim: "批量领取", selectedN: "已选 {count} 条", selectEligible: "选择本页可领取记录",
    userListTitle: "用户列表", totalN: "共 {count} 条", filtersApplied: "筛选即时生效",
    userId: "用户 ID", studentName: "学生姓名", phone: "手机号", paymentTime: "支付时间",
    appointmentTime: "用户预约时间", age: "年龄段", level: "课程等级", login: "登录账号",
    smsCode: "短信验证码", channelCode: "渠道code", expiryTime: "到期时间", promoCode: "优惠码",
    cc: "CC", lastModified: "最近修改人", action: "操作", select: "选择",
    notAssigned: "未分配", self: "本人", claim: "领取", claiming: "领取中…", claimed: "已领取",
    unavailable: "不可领取", noValue: "—", noPhoneShort: "无手机号",
    noPhoneTip: "该用户没有手机号，无法领取", noLeadTip: "该用户没有关联线索",
    claimedOtherTip: "该线索已有负责人，无法重复领取", mineTip: "该线索已归属本人",
    claimSuccess: "领取成功，线索已归属当前操作人。", claimConflict: "线索已被领取，当前负责人已更新。",
    batchTitle: "批量领取线索", batchIntro: "领取后将归属当前操作人。",
    selectedCount: "已选择 {count} 条可领取线索", claimant: "领取人：{name}",
    batchHint: "系统将逐条校验；已被其他成员领取的线索会跳过并显示原因。",
    cancel: "取消", confirmClaim: "确认领取", processing: "正在领取…",
    resultTitle: "领取结果", resultSuccess: "成功", resultFailed: "失败",
    batchDone: "已处理 {count} 条记录。", close: "关闭",
    failureAlreadyClaimed: "已被 {name} 领取", failureNoPhone: "手机号已为空",
    failureNoLongerEligible: "已不符合领取条件", currentFilters: "当前筛选",
    filterCount: "{count} 个条件", emptyTitle: "暂无符合条件的用户",
    emptyText: "请调整筛选条件后重试。", previousPage: "上一页", nextPage: "下一页",
    pageInfo: "第 {page} / {pages} 页，共 {total} 条", rowsPerPage: "条/页",
    exportDone: "已生成当前筛选结果的 .xls 文件。"
  },
  en: {
    brandSub: "Customer Operations", customerOps: "CUSTOMER OPERATIONS", userManagement: "User Management", userList: "Users",
    mainMenu: "Main menu", language: "Language",
    userCenter: "User Center", accountRole: "Sales Representative", online: "All systems operational",
    search: "Search", searchPlaceholder: "User ID / name / login", all: "All",
    userType: "User Type", formal: "Formal", guest: "Guest",
    regMethod: "Registration Method", phoneMethod: "Phone", google: "Google", apple: "Apple", email: "Email",
    regSource: "Registration Source", organic: "Organic", ad: "Ad", referral: "Referral",
    landing: "Channel Source – Landing Page", appSource: "Channel Source – App", adChannel: "Ad Channel",
    campaign: "Campaign", adGroup: "Ad Group", ad: "Ad", business: "Business Line",
    vn: "Vietnam", my: "Malaysia", hk: "Hong Kong", id: "Indonesia", th: "Thailand", kr: "South Korea",
    userStatus: "User Status", unpaidNew: "Unpaid, not started", trial: "Unpaid, in trial", paid: "Paid", disabledStatus: "Disabled",
    consultation: "Consultation Request", requested: "Requested", notRequested: "Not requested",
    registrationTime: "Registration Time", startDate: "Start date", endDate: "End date",
    export: "Export", batchClaim: "Batch claim", selectedN: "{count} selected", selectEligible: "Select eligible leads on this page",
    userListTitle: "Users", totalN: "{count} records", filtersApplied: "Filters apply immediately",
    userId: "User ID", studentName: "Student Name", phone: "Phone", paymentTime: "Payment Time",
    appointmentTime: "Appointment Time", age: "Age Range", level: "Course Level", login: "Login Account",
    smsCode: "SMS Code", channelCode: "Channel Code", expiryTime: "Expiry Time", promoCode: "Promo Code",
    cc: "CC", lastModified: "Last Modified By", action: "Actions", select: "Select",
    notAssigned: "Unassigned", self: "You", claim: "Claim", claiming: "Claiming…", claimed: "Claimed",
    unavailable: "Unavailable", noValue: "—", noPhoneShort: "No phone",
    noPhoneTip: "This user has no phone number and cannot be claimed", noLeadTip: "This user has no associated lead",
    claimedOtherTip: "This lead already has an owner and cannot be claimed", mineTip: "This lead already belongs to you",
    claimSuccess: "Lead claimed successfully and assigned to you.", claimConflict: "The lead was claimed by someone else. The current owner has been updated.",
    batchTitle: "Batch Claim Leads", batchIntro: "Claimed leads will be assigned to the current operator.",
    selectedCount: "{count} eligible leads selected", claimant: "Claimed by: {name}",
    batchHint: "Each lead is checked separately. Leads claimed by another person will be skipped with a reason.",
    cancel: "Cancel", confirmClaim: "Confirm claim", processing: "Claiming…",
    resultTitle: "Claim Results", resultSuccess: "Succeeded", resultFailed: "Failed",
    batchDone: "{count} records processed.", close: "Close",
    failureAlreadyClaimed: "Claimed by {name}", failureNoPhone: "Phone is no longer available",
    failureNoLongerEligible: "No longer eligible", currentFilters: "Current filters",
    filterCount: "{count} filters", emptyTitle: "No matching users",
    emptyText: "Adjust the filters and try again.", previousPage: "Previous page", nextPage: "Next page",
    pageInfo: "Page {page} of {pages}, {total} records", rowsPerPage: "per page",
    exportDone: "The .xls export for the current results is ready."
  }
};

const state = {
  lang: localStorage.getItem("user_center_claim_lang") === "en" ? "en" : "zh",
  filters: {
    search: "", userType: "all", regMethod: "all", regSource: "all", landing: "all",
    appSource: "all", adChannel: "all", campaign: "all", adGroup: "all", ad: "all",
    business: "all", userStatus: "all", consultation: "all", dateStart: "", dateEnd: ""
  },
  page: 1,
  pageSize: 10,
  selected: new Set(),
  busyId: null,
  modal: null
};

const $ = selector => document.querySelector(selector);
const t = (key, values = {}) => {
  let text = messages[state.lang][key] || key;
  Object.entries(values).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, value);
  });
  return text;
};
const currentName = () => CURRENT_USER[state.lang];
const escapeHtml = value => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

function setStaticText() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = `Dino CRM · ${t("userCenter")}`;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  $("#account-name").textContent = currentName();
  $("#side-nav").setAttribute("aria-label", t("mainMenu"));
  $("#language-switch").setAttribute("aria-label", t("language"));
  document.querySelectorAll(".lang-btn").forEach(button => {
    button.classList.toggle("is-active", button.dataset.lang === state.lang);
  });
}

const options = {
  userType: [["formal", "formal"], ["guest", "guest"]],
  regMethod: [["Phone", "phoneMethod"], ["Google", "google"], ["Apple", "apple"], ["Email", "email"]],
  regSource: [["Organic", "organic"], ["Ad", "ad"], ["Referral", "referral"]],
  business: [["vn", "vn"], ["my", "my"], ["hk", "hk"], ["id", "id"], ["th", "th"], ["kr", "kr"]],
  userStatus: [["unpaid_new", "unpaidNew"], ["trial", "trial"], ["paid", "paid"], ["disabled", "disabledStatus"]],
  consultation: [["requested", "requested"], ["not_requested", "notRequested"]]
};
const rawFilterFields = ["landing", "appSource", "adChannel", "campaign", "adGroup", "ad"];

function optionMarkup(items, selected) {
  return `<option value="all">${escapeHtml(t("all"))}</option>` + items.map(([value, labelKey]) =>
    `<option value="${escapeHtml(value)}" ${selected === value ? "selected" : ""}>${escapeHtml(t(labelKey))}</option>`
  ).join("");
}

function dataOptionMarkup(field, selected) {
  const values = [...new Set(people.map(person => person[field]).filter(value => value && value !== "—"))].sort();
  return `<option value="all">${escapeHtml(t("all"))}</option>` + values.map(value =>
    `<option value="${escapeHtml(value)}" ${selected === value ? "selected" : ""}>${escapeHtml(value)}</option>`
  ).join("");
}

function selectField(label, id, content) {
  return `<div class="field"><label for="${id}">${escapeHtml(label)}</label><div class="select-wrap">
    <select class="control" id="${id}">${content}</select><svg><use href="#i-chevron"></use></svg>
  </div></div>`;
}

function filterMarkup() {
  const f = state.filters;
  return `<section class="filter-card">
    <div class="filter-grid">
      <div class="field"><label for="filter-search">${escapeHtml(t("search"))}</label><div class="input-wrap">
        <svg><use href="#i-search"></use></svg><input class="control" id="filter-search" value="${escapeHtml(f.search)}" placeholder="${escapeHtml(t("searchPlaceholder"))}">
      </div></div>
      ${selectField(t("userType"), "filter-userType", optionMarkup(options.userType, f.userType))}
      ${selectField(t("regMethod"), "filter-regMethod", optionMarkup(options.regMethod, f.regMethod))}
      ${selectField(t("regSource"), "filter-regSource", optionMarkup(options.regSource, f.regSource))}
      ${selectField(t("landing"), "filter-landing", dataOptionMarkup("landing", f.landing))}
      ${selectField(t("appSource"), "filter-appSource", dataOptionMarkup("appSource", f.appSource))}
      ${selectField(t("adChannel"), "filter-adChannel", dataOptionMarkup("adChannel", f.adChannel))}
      ${selectField(t("campaign"), "filter-campaign", dataOptionMarkup("campaign", f.campaign))}
      ${selectField(t("adGroup"), "filter-adGroup", dataOptionMarkup("adGroup", f.adGroup))}
      ${selectField(t("ad"), "filter-ad", dataOptionMarkup("ad", f.ad))}
      ${selectField(t("business"), "filter-business", optionMarkup(options.business, f.business))}
      ${selectField(t("userStatus"), "filter-userStatus", optionMarkup(options.userStatus, f.userStatus))}
      ${selectField(t("consultation"), "filter-consultation", optionMarkup(options.consultation, f.consultation))}
      <div class="field date-field"><label>${escapeHtml(t("registrationTime"))}</label><div class="date-range">
        <input class="control" type="date" id="filter-dateStart" value="${escapeHtml(f.dateStart)}" aria-label="${escapeHtml(t("startDate"))}">
        <input class="control" type="date" id="filter-dateEnd" value="${escapeHtml(f.dateEnd)}" aria-label="${escapeHtml(t("endDate"))}">
      </div></div>
    </div>
    <div class="filter-foot"><div class="active-filters" id="active-filters"></div><span class="filter-summary">${escapeHtml(t("filtersApplied"))}</span></div>
  </section>`;
}

function userStatusMarkup(person) {
  const classMap = { unpaid_new: "unpaid", trial: "trial", paid: "paid", disabled: "disabled" };
  const keyMap = { unpaid_new: "unpaidNew", trial: "trial", paid: "paid", disabled: "disabledStatus" };
  return `<span class="status ${classMap[person.userStatus] || "unpaid"}">${escapeHtml(t(keyMap[person.userStatus] || "unpaidNew"))}</span>`;
}

function businessLabel(value) {
  return options.business.find(([key]) => key === value) ? t(value) : value;
}

function registrationMethodLabel(value) {
  if (value === "Phone") return t("phoneMethod");
  return t(String(value).toLowerCase());
}

function ownerMarkup(person) {
  if (person.owner === "me") return `<span class="owner-chip mine">${escapeHtml(t("self"))}</span>`;
  if (person.owner) return `<span class="owner-chip">${escapeHtml(person.owner)}</span>`;
  return `<span class="muted">${escapeHtml(t("notAssigned"))}</span>`;
}

function eligibility(person) {
  if (person.hasLead === false) return "noLead";
  if (!person.phone) return "noPhone";
  if (person.owner === "me") return "mine";
  if (person.owner) return "claimed";
  return "eligible";
}

function actionMarkup(person) {
  const status = eligibility(person);
  if (status === "eligible") {
    const busy = state.busyId === person.id;
    return `<button class="claim-btn" type="button" data-claim="${escapeHtml(person.id)}" ${busy ? "disabled" : ""}>${escapeHtml(t(busy ? "claiming" : "claim"))}</button>`;
  }
  if (status === "mine") return `<span class="owner-chip mine" title="${escapeHtml(t("mineTip"))}">${escapeHtml(t("claimed"))}</span>`;
  const label = status === "noPhone" ? "noPhoneShort" : "unavailable";
  const tip = status === "noPhone" ? "noPhoneTip" : status === "noLead" ? "noLeadTip" : "claimedOtherTip";
  return `<span class="disabled-action" title="${escapeHtml(t(tip))}">${escapeHtml(t(label))}</span>`;
}

function rowMarkup(person) {
  const status = eligibility(person);
  const checked = state.selected.has(person.id);
  const selectable = status === "eligible";
  const checkboxTip = selectable ? t("select") : t(status === "noPhone" ? "noPhoneTip" : status === "noLead" ? "noLeadTip" : "claimedOtherTip");
  return `<tr>
    <td class="check-col"><input class="checkbox js-row-check" type="checkbox" value="${escapeHtml(person.id)}" aria-label="${escapeHtml(checkboxTip)}" ${checked ? "checked" : ""} ${selectable ? "" : "disabled"}></td>
    <td><span class="mono">${escapeHtml(person.id)}</span></td>
    <td>${escapeHtml(person.name)}</td>
    <td>${person.phone ? escapeHtml(person.phone) : `<span class="muted">${escapeHtml(t("noValue"))}</span>`}</td>
    <td>${userStatusMarkup(person)}</td>
    <td>${person.payTime ? escapeHtml(person.payTime) : `<span class="muted">${escapeHtml(t("noValue"))}</span>`}</td>
    <td><span class="tag ${person.consult === "requested" ? "booked" : ""}">${escapeHtml(t(person.consult === "requested" ? "requested" : "notRequested"))}</span></td>
    <td>${person.appointment ? escapeHtml(person.appointment.replace("T", " ").slice(0, 16)) : `<span class="muted">${escapeHtml(t("noValue"))}</span>`}</td>
    <td>${escapeHtml(t(person.userType))}</td>
    <td>${escapeHtml(person.age)}</td>
    <td>${escapeHtml(person.level)}</td>
    <td>${escapeHtml(t(person.regSource.toLowerCase()))}</td>
    <td>${escapeHtml(registrationMethodLabel(person.regMethod))}</td>
    <td>${escapeHtml(person.login)}</td>
    <td>${escapeHtml(person.otp)}</td>
    <td>${escapeHtml(person.landing)}</td>
    <td>${escapeHtml(person.channelCode)}</td>
    <td>${escapeHtml(person.appSource)}</td>
    <td>${escapeHtml(person.adChannel)}</td>
    <td>${escapeHtml(person.campaign)}</td>
    <td>${escapeHtml(person.adGroup)}</td>
    <td>${escapeHtml(person.ad)}</td>
    <td>${escapeHtml(businessLabel(person.business))}</td>
    <td>${escapeHtml(person.registered)}</td>
    <td>${escapeHtml(person.expiry)}</td>
    <td>${escapeHtml(person.promo)}</td>
    <td>${ownerMarkup(person)}</td>
    <td>${escapeHtml(person.modified)}</td>
    <td>${actionMarkup(person)}</td>
  </tr>`;
}

function filteredPeople() {
  const f = state.filters;
  return people.filter(person => {
    const searchText = `${person.id} ${person.name} ${person.login}`.toLowerCase();
    if (f.search && !searchText.includes(f.search.toLowerCase())) return false;
    for (const field of ["userType", "regMethod", "regSource", "landing", "appSource", "adChannel", "campaign", "adGroup", "ad", "business", "userStatus"]) {
      if (f[field] !== "all" && person[field] !== f[field]) return false;
    }
    if (f.consultation !== "all" && person.consult !== f.consultation) return false;
    if (f.dateStart && person.registered < f.dateStart) return false;
    if (f.dateEnd && person.registered > f.dateEnd) return false;
    return true;
  });
}

function visiblePageRows(rows = filteredPeople()) {
  const start = (state.page - 1) * state.pageSize;
  return rows.slice(start, start + state.pageSize);
}

function tableMarkup() {
  const allRows = filteredPeople();
  const totalPages = Math.max(1, Math.ceil(allRows.length / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;
  const rows = visiblePageRows(allRows);
  const eligible = rows.filter(person => eligibility(person) === "eligible");
  const selectedOnPage = eligible.filter(person => state.selected.has(person.id));
  const allSelected = eligible.length > 0 && selectedOnPage.length === eligible.length;
  const someSelected = selectedOnPage.length > 0 && !allSelected;
  const headers = [
    "", "userId", "studentName", "phone", "userStatus", "paymentTime", "consultation", "appointmentTime",
    "userType", "age", "level", "regSource", "regMethod", "login", "smsCode", "landing", "channelCode",
    "appSource", "adChannel", "campaign", "adGroup", "ad", "business", "registrationTime", "expiryTime",
    "promoCode", "cc", "lastModified", "action"
  ];
  const body = rows.length ? rows.map(rowMarkup).join("") : `<tr><td colspan="${headers.length}">
    <div class="empty-state"><div><svg><use href="#i-users"></use></svg><h3>${escapeHtml(t("emptyTitle"))}</h3><p>${escapeHtml(t("emptyText"))}</p></div></div>
  </td></tr>`;
  return `<div class="table-card">
    <div class="table-scroll"><table>
      <thead><tr>${headers.map((key, index) => index === 0
        ? `<th class="check-col"><input class="checkbox" id="select-page" type="checkbox" aria-label="${escapeHtml(t("selectEligible"))}" ${allSelected ? "checked" : ""} ${eligible.length ? "" : "disabled"}></th>`
        : `<th>${escapeHtml(t(key))}</th>`).join("")}</tr></thead>
      <tbody>${body}</tbody>
    </table></div>
    <div class="pagination">
      <span class="page-info">${escapeHtml(t("pageInfo", { page: state.page, pages: totalPages, total: allRows.length }))}</span>
      <div class="pager">
        <select class="page-size" id="page-size" aria-label="${escapeHtml(t("rowsPerPage"))}">
          ${[10, 20, 50].map(size => `<option value="${size}" ${state.pageSize === size ? "selected" : ""}>${size} ${escapeHtml(t("rowsPerPage"))}</option>`).join("")}
        </select>
        <button class="page-btn" type="button" id="prev-page" aria-label="${escapeHtml(t("previousPage"))}" ${state.page <= 1 ? "disabled" : ""}>‹</button>
        <button class="page-btn is-active" type="button">${state.page}</button>
        <button class="page-btn" type="button" id="next-page" aria-label="${escapeHtml(t("nextPage"))}" ${state.page >= totalPages ? "disabled" : ""}>›</button>
      </div>
    </div>
  </div>`;
}

function activeFilterMarkup() {
  const entries = [];
  const labels = {
    search: "search", userType: "userType", regMethod: "regMethod", regSource: "regSource", landing: "landing",
    appSource: "appSource", adChannel: "adChannel", campaign: "campaign", adGroup: "adGroup", ad: "ad",
    business: "business", userStatus: "userStatus", consultation: "consultation", dateStart: "registrationTime", dateEnd: "registrationTime"
  };
  Object.entries(state.filters).forEach(([key, value]) => {
    if (!value || value === "all") return;
    let shown = value;
    if (options[key]) {
      const item = options[key].find(([optionValue]) => optionValue === value);
      shown = item ? t(item[1]) : value;
    } else if (key === "regMethod") {
      shown = t(value.toLowerCase());
    } else if (key === "regSource") {
      shown = t(value.toLowerCase());
    }
    entries.push(`${t(labels[key])}: ${shown}`);
  });
  if (!entries.length) return "";
  return entries.slice(0, 4).map(entry => `<span class="filter-chip">${escapeHtml(entry)}</span>`).join("") +
    (entries.length > 4 ? `<span class="filter-chip">+${entries.length - 4}</span>` : "");
}

function syncResults() {
  const rows = filteredPeople();
  $("#result-count").textContent = t("totalN", { count: rows.length });
  $("#active-filters").innerHTML = activeFilterMarkup();
  $("#table-region").innerHTML = tableMarkup();
  const selectedCount = state.selected.size;
  $("#batch-button").disabled = selectedCount === 0;
  $("#batch-button").textContent = `${t("batchClaim")}${selectedCount ? ` (${selectedCount})` : ""}`;
  $("#selection-note").textContent = selectedCount ? t("selectedN", { count: selectedCount }) : t("selectEligible");
  bindTableEvents();
  const header = $("#select-page");
  if (header) {
    const eligible = visiblePageRows(rows).filter(person => eligibility(person) === "eligible");
    const chosen = eligible.filter(person => state.selected.has(person.id));
    header.indeterminate = chosen.length > 0 && chosen.length < eligible.length;
  }
}

function renderPage() {
  setStaticText();
  $("#content").innerHTML = `${filterMarkup()}
    <div class="page-strip">
      <div class="strip-copy"><h2>${escapeHtml(t("userListTitle"))}</h2><span id="result-count"></span></div>
      <div class="strip-actions">
        <span class="selection-note" id="selection-note"></span>
        <button class="button primary claim-batch" type="button" id="batch-button" disabled></button>
        <button class="button" type="button" id="export-button"><svg><use href="#i-download"></use></svg>${escapeHtml(t("export"))}</button>
      </div>
    </div>
    <div id="table-region"></div>`;
  bindFilterEvents();
  $("#batch-button").addEventListener("click", openBatchConfirm);
  $("#export-button").addEventListener("click", exportXls);
  syncResults();
}

function updateFilter(field, value) {
  state.filters[field] = value;
  state.page = 1;
  state.selected.clear();
  syncResults();
}

function bindFilterEvents() {
  $("#filter-search").addEventListener("input", event => updateFilter("search", event.target.value));
  [
    "userType", "regMethod", "regSource", "landing", "appSource", "adChannel", "campaign",
    "adGroup", "ad", "business", "userStatus", "consultation", "dateStart", "dateEnd"
  ].forEach(field => {
    $(`#filter-${field}`).addEventListener("change", event => updateFilter(field, event.target.value));
  });
}

function bindTableEvents() {
  document.querySelectorAll(".js-row-check").forEach(checkbox => {
    checkbox.addEventListener("change", event => {
      if (event.target.checked) state.selected.add(event.target.value);
      else state.selected.delete(event.target.value);
      syncResults();
    });
  });
  $("#select-page")?.addEventListener("change", event => {
    const eligible = visiblePageRows().filter(person => eligibility(person) === "eligible");
    if (event.target.checked) eligible.forEach(person => state.selected.add(person.id));
    else eligible.forEach(person => state.selected.delete(person.id));
    syncResults();
  });
  document.querySelectorAll("[data-claim]").forEach(button => {
    button.addEventListener("click", () => claimOne(button.dataset.claim));
  });
  $("#page-size")?.addEventListener("change", event => {
    state.pageSize = Number(event.target.value);
    state.page = 1;
    state.selected.clear();
    syncResults();
  });
  $("#prev-page")?.addEventListener("click", () => {
    if (state.page > 1) state.page -= 1;
    state.selected.clear();
    syncResults();
  });
  $("#next-page")?.addEventListener("click", () => {
    const pages = Math.max(1, Math.ceil(filteredPeople().length / state.pageSize));
    if (state.page < pages) state.page += 1;
    state.selected.clear();
    syncResults();
  });
}

async function claimOne(id) {
  if (state.busyId) return;
  const person = people.find(item => item.id === id);
  if (!person || eligibility(person) !== "eligible") return;
  state.busyId = id;
  syncResults();
  await delay(480);
  if (person.conflictOnClaim) {
    person.owner = person.conflictOwner || "其他成员";
    person.conflictOnClaim = false;
    showToast(t("claimConflict"), true);
  } else {
    person.owner = "me";
    person.modified = currentName();
    showToast(t("claimSuccess"));
  }
  state.busyId = null;
  syncResults();
}

function openBatchConfirm() {
  if (!state.selected.size) return;
  state.modal = { type: "batchConfirm", ids: [...state.selected] };
  renderModal();
}

function renderModal() {
  const layer = $("#modal-layer");
  const modal = $("#modal");
  if (!state.modal) {
    layer.classList.remove("is-open");
    layer.setAttribute("aria-hidden", "true");
    modal.innerHTML = "";
    return;
  }
  layer.classList.add("is-open");
  layer.setAttribute("aria-hidden", "false");
  if (state.modal.type === "batchConfirm") {
    const count = state.modal.ids.length;
    modal.innerHTML = `<div class="modal-head"><h2 id="modal-title">${escapeHtml(t("batchTitle"))}</h2>
      <button class="icon-button" type="button" id="modal-close" aria-label="${escapeHtml(t("close"))}"><svg><use href="#i-close"></use></svg></button></div>
      <div class="modal-body"><div class="claim-summary"><strong>${escapeHtml(t("selectedCount", { count }))}</strong>
        <span>${escapeHtml(t("claimant", { name: currentName() }))}</span></div>
        <p>${escapeHtml(t("batchIntro"))}</p><p class="muted">${escapeHtml(t("batchHint"))}</p></div>
      <div class="modal-foot"><button class="button" type="button" id="modal-cancel">${escapeHtml(t("cancel"))}</button>
        <button class="button primary" type="button" id="modal-confirm">${escapeHtml(t("confirmClaim"))}</button></div>`;
    $("#modal-close").addEventListener("click", closeModal);
    $("#modal-cancel").addEventListener("click", closeModal);
    $("#modal-confirm").addEventListener("click", () => processBatch(state.modal.ids));
    return;
  }
  if (state.modal.type === "batchLoading") {
    modal.innerHTML = `<div class="modal-head"><h2 id="modal-title">${escapeHtml(t("batchTitle"))}</h2></div>
      <div class="modal-body"><p>${escapeHtml(t("processing"))}</p></div>
      <div class="modal-foot"><button class="button primary" type="button" disabled>${escapeHtml(t("processing"))}</button></div>`;
    return;
  }
  if (state.modal.type === "batchResult") {
    const { success, failures } = state.modal;
    modal.innerHTML = `<div class="modal-head"><h2 id="modal-title">${escapeHtml(t("resultTitle"))}</h2>
      <button class="icon-button" type="button" id="modal-close" aria-label="${escapeHtml(t("close"))}"><svg><use href="#i-close"></use></svg></button></div>
      <div class="modal-body">
        <p>${escapeHtml(t("batchDone", { count: success.length + failures.length }))}</p>
        <div class="result-counts">
          <div class="result-count success"><strong>${success.length}</strong><span>${escapeHtml(t("resultSuccess"))}</span></div>
          <div class="result-count failed"><strong>${failures.length}</strong><span>${escapeHtml(t("resultFailed"))}</span></div>
        </div>
        ${failures.length ? `<ul class="failure-list">${failures.map(item =>
          `<li><span>${escapeHtml(item.name)}</span><span>${escapeHtml(item.reasonKey ? t(item.reasonKey, item.reasonValues || {}) : item.reason)}</span></li>`
        ).join("")}</ul>` : ""}
      </div>
      <div class="modal-foot"><button class="button primary" type="button" id="modal-close-finish">${escapeHtml(t("close"))}</button></div>`;
    $("#modal-close").addEventListener("click", closeModal);
    $("#modal-close-finish").addEventListener("click", closeModal);
  }
}

function closeModal() {
  state.modal = null;
  renderModal();
  $("#batch-button").focus({ preventScroll: true });
}

async function processBatch(ids) {
  state.modal = { type: "batchLoading" };
  renderModal();
  await delay(650);
  const success = [];
  const failures = [];
  ids.forEach(id => {
    const person = people.find(item => item.id === id);
    if (!person || eligibility(person) !== "eligible") {
      failures.push({ name: person?.name || id, reasonKey: "failureNoLongerEligible" });
      return;
    }
    if (person.conflictOnClaim) {
      person.owner = person.conflictOwner || "其他成员";
      person.conflictOnClaim = false;
      failures.push({ name: person.name, reasonKey: "failureAlreadyClaimed", reasonValues: { name: person.owner } });
      return;
    }
    person.owner = "me";
    person.modified = currentName();
    success.push(id);
  });
  state.selected.clear();
  state.modal = { type: "batchResult", success, failures };
  syncResults();
  renderModal();
}

function showToast(message, error = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("is-error", error);
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function exportXls() {
  const rows = filteredPeople();
  const headers = [
    "userId", "studentName", "phone", "userStatus", "paymentTime", "consultation", "appointmentTime",
    "userType", "age", "level", "regSource", "regMethod", "login", "smsCode", "landing", "channelCode",
    "appSource", "adChannel", "campaign", "adGroup", "ad", "business", "registrationTime", "expiryTime",
    "promoCode", "cc", "lastModified"
  ];
  const bodyRows = rows.map(person => [
    person.id, person.name, person.phone, t({ unpaid_new: "unpaidNew", trial: "trial", paid: "paid", disabled: "disabledStatus" }[person.userStatus]),
    person.payTime, t(person.consult === "requested" ? "requested" : "notRequested"), person.appointment,
    t(person.userType), person.age, person.level, t(person.regSource.toLowerCase()), registrationMethodLabel(person.regMethod),
    person.login, person.otp, person.landing, person.channelCode, person.appSource, person.adChannel,
    person.campaign, person.adGroup, person.ad, businessLabel(person.business), person.registered,
    person.expiry, person.promo, person.owner === "me" ? currentName() : person.owner || t("notAssigned"), person.modified
  ]);
  const table = `<table><thead><tr>${headers.map(key => `<th>${escapeHtml(t(key))}</th>`).join("")}</tr></thead>
    <tbody>${bodyRows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const workbook = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head><meta charset="UTF-8"></head><body>${table}</body></html>`;
  const blob = new Blob(["\ufeff", workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `user-center-${new Date().toISOString().slice(0, 10)}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(t("exportDone"));
}

document.querySelectorAll(".lang-btn").forEach(button => {
  button.addEventListener("click", () => {
    state.lang = button.dataset.lang;
    localStorage.setItem("user_center_claim_lang", state.lang);
    renderPage();
    renderModal();
  });
});
$("#modal-scrim").addEventListener("click", closeModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && state.modal) closeModal();
});

renderPage();
renderModal();
