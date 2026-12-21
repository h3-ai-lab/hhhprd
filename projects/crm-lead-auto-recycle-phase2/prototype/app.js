(() => {
  const T = window.RECOVERY_I18N;
  const DATA = window.RECOVERY_DATA;
  const STORAGE_CONFIG = "dino-lead-recovery-configs-v1";
  const STORAGE_LANG = "dino-lead-recovery-lang-v1";
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const esc = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

  const content = document.querySelector("#content");
  const overlay = document.querySelector("#overlay");
  const toast = document.querySelector("#toast");
  const sidebar = document.querySelector("#sidebar");

  const initialLanguage = (() => {
    try {
      return localStorage.getItem(STORAGE_LANG) === "en" ? "en" : "zh";
    } catch {
      return "zh";
    }
  })();

  function normalizeConfigs(source) {
    const output = {};
    for (const line of DATA.businessLines) {
      const saved = source?.[line] || {};
      const merged = { ...clone(DATA.configs[line]), ...saved };
      if (saved.enabled !== undefined && saved.unbookedEnabled === undefined) {
        merged.unbookedEnabled = Boolean(saved.enabled);
        merged.bookedEnabled = Boolean(saved.enabled);
        merged.paymentEnabled = Boolean(saved.enabled);
      }
      delete merged.enabled;
      output[line] = merged;
    }
    return output;
  }

  const initialConfigs = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_CONFIG) || "null");
      return saved && saved.thailand ? normalizeConfigs(saved) : normalizeConfigs(DATA.configs);
    } catch {
      return normalizeConfigs(DATA.configs);
    }
  })();

  const initialView = (() => {
    const requested = new URLSearchParams(window.location.search).get("view");
    return ["sales", "rules", "locks"].includes(requested) ? requested : "rules";
  })();

  const state = {
    language: initialLanguage,
    view: initialView,
    line: "thailand",
    saved: clone(initialConfigs),
    drafts: clone(initialConfigs),
    modal: null,
    preview: { query: "", filter: "all" },
    lockQuery: "",
    lockLine: "thailand",
    locks: clone(DATA.locks)
  };

  const t = (key) => T[state.language][key] ?? key;
  const tf = (key, values = {}) => t(key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? `{${name}}`);
  const lineLabel = (line) => t(`line${line[0].toUpperCase()}${line.slice(1)}`);
  const currentConfig = () => state.drafts[state.line];
  const savedConfig = () => state.saved[state.line];
  const isDirty = () => JSON.stringify(currentConfig()) !== JSON.stringify(savedConfig());
  const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const badge = (text, kind = "") => `<span class="badge ${kind}">${esc(text)}</span>`;
  const nextRunForLine = (line = state.line) => `${t("today")} 00:05 · ${lineLabel(line)}`;

  function persistConfigs() {
    try {
      localStorage.setItem(STORAGE_CONFIG, JSON.stringify(state.saved));
    } catch {
      // The prototype continues to work in memory when storage is unavailable.
    }
  }

  function nowText() {
    const date = new Date();
    const pad = (number) => String(number).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function applyChrome() {
    document.documentElement.lang = state.language === "zh" ? "zh-CN" : "en";
    const salesView = state.view === "sales";
    document.body.classList.toggle("sales-mode", salesView);
    document.title = `Dino CRM · ${t(salesView ? "salesPageTitle" : "pageTitle")}`;
    document.querySelector("#brand-subtitle").textContent = t(salesView ? "brandSales" : "brandSubtitle");
    document.querySelector("#nav-settings-label").textContent = t("navSettings");
    document.querySelector("#nav-sales").textContent = t("navSales");
    document.querySelector("#nav-rules").textContent = t("navRules");
    document.querySelector("#nav-locks").textContent = t("navLocks");
    document.querySelector("#nav-note-title").textContent = t("navNoteTitle");
    document.querySelector("#nav-note-copy").textContent = t("navNoteCopy");
    document.querySelector("#breadcrumb").textContent = t(salesView ? "salesCrumb" : "breadcrumb");
    document.querySelector("#page-title").textContent = t(salesView ? "salesPageTitle" : "pageTitle");
    document.querySelector("#account-name").textContent = salesView ? t("accountNameSales") : "Kelly Wu";
    document.querySelector("#account-role").textContent = t(salesView ? "accountRoleSales" : "accountRole");
    document.querySelector("#menu-toggle").setAttribute("aria-label", t("menu"));
    document.querySelector("#lang-switch").setAttribute("aria-label", state.language === "zh" ? "Switch to English" : "切换到中文");
    document.querySelectorAll("#lang-switch span").forEach((element) => {
      element.classList.toggle("active", element.dataset.lang === (state.language === "zh" ? "zh" : "en"));
    });
    document.querySelectorAll(".nav-item").forEach((button) => {
      button.classList.toggle("active", button.dataset.view === state.view);
    });
  }

  function pageIntro(eyebrow, title, copy, actions = "") {
    return `<div class="page-intro">
      <div>
        <p class="eyebrow">${esc(t(eyebrow))}</p>
        <h2>${esc(t(title))}</h2>
        <p>${esc(t(copy))}</p>
      </div>
      ${actions ? `<div class="intro-actions">${actions}</div>` : ""}
    </div>`;
  }

  function ruleCountPill(count) {
    return `<span class="status-pill ${count ? "" : "off"}">${esc(tf("rulesOnCount", { count }))}</span>`;
  }

  function ruleText(config) {
    const stateText = (enabled, value, prefix = "") => enabled ? `${prefix}${value}${t("daysShort")}` : t("offShort");
    const recovery = [
      `${t("unbookedTitle")} ${stateText(config.unbookedEnabled, config.unbookedDays)}`,
      `${t("bookedTitle")} ${stateText(config.bookedEnabled, config.bookedDays)}`,
      `${t("paymentTitle")} ${stateText(config.paymentEnabled, config.paymentDays, "+")}`
    ].join(" · ");
    const reassign = config.firstOutboundEnabled
      ? `${config.firstOutboundHours}${t("hoursUnit")} / ${config.maxAutoReassign}${t("timesUnit")}`
      : t("offShort");
    const unfreeze = config.autoUnfreezeEnabled ? `${config.autoUnfreezeDays}${t("daysShort")}` : t("offShort");
    return `${recovery} · ${t("reassignTitle")} ${reassign} · ${t("autoUnfreezeTitle")} ${unfreeze}`;
  }

  function activeRuleCount(config) {
    return [config.unbookedEnabled, config.bookedEnabled, config.paymentEnabled].filter(Boolean).length;
  }

  function linePreviewRows(line = state.line) {
    return DATA.previews.filter((row) => row.line === line);
  }

  function previewCounts(line = state.line) {
    const rows = linePreviewRows(line);
    const config = state.drafts[line];
    const effectiveRows = rows.map((row) => ({ ...row, effectiveStatus: effectivePreviewStatus(row, config) }));
    return {
      eligible: effectiveRows.filter((row) => row.effectiveStatus === "eligible").length,
      protected: effectiveRows.filter((row) => row.effectiveStatus === "protected").length,
      unknown: effectiveRows.filter((row) => row.effectiveStatus === "unknown").length,
      disabled: effectiveRows.filter((row) => row.effectiveStatus === "disabled").length,
      total: rows.length
    };
  }

  function effectivePreviewStatus(row, config) {
    if (row.status !== "eligible") return row.status;
    if (row.reason === "ruleUnbookedTimeout" && !config.unbookedEnabled) return "disabled";
    if (row.reason === "ruleBookedTimeout" && !config.bookedEnabled) return "disabled";
    return "eligible";
  }

  function numberInput(name, value, label, suffix, min, max, disabled) {
    const invalid = !disabled && (value === "" || Number(value) < min || Number(value) > max || !Number.isInteger(Number(value)));
    const errorKey = name === "favoriteQuota" ? "invalidQuota"
      : name === "paymentDays" ? "invalidPayment"
        : name === "firstOutboundHours" ? "invalidHours"
          : name === "maxAutoReassign" ? "invalidReassignCount" : "invalidDays";
    return `<div class="duration-field ${invalid ? "has-error" : ""}">
      <label for="field-${name}">${esc(t(label))}</label>
      <input id="field-${name}" type="number" inputmode="numeric" min="${min}" max="${max}" step="1" value="${esc(value)}" data-rule-field="${name}" ${disabled ? "disabled" : ""}>
      <span>${esc(t(suffix))}</span>
    </div>${invalid ? `<div class="field-error">${esc(t(errorKey))}</div>` : ""}`;
  }

  function renderRules() {
    const config = currentConfig();
    const counts = previewCounts();
    const enabledRules = activeRuleCount(config);
    const reassignImpact = tf("reassignImpact", { hours: config.firstOutboundHours, max: config.maxAutoReassign });
    const unfreezeImpact = tf("autoUnfreezeImpact", { days: config.autoUnfreezeDays });
    const ruleCards = [
      {
        key: "unbooked", title: "unbookedTitle", copy: "unbookedCopy", label: "unbookedLabel",
        field: "unbookedDays", value: config.unbookedDays, icon: "clock", index: "01", min: 1, max: 180,
        enabledField: "unbookedEnabled", enabled: config.unbookedEnabled,
        impact: tf("impactNeverBooked", { days: config.unbookedDays })
      },
      {
        key: "booked", title: "bookedTitle", copy: "bookedCopy", label: "bookedLabel",
        field: "bookedDays", value: config.bookedDays, icon: "calendar", index: "02", min: 1, max: 180,
        enabledField: "bookedEnabled", enabled: config.bookedEnabled,
        impact: tf("impactBooked", { days: config.bookedDays })
      },
      {
        key: "payment", title: "paymentTitle", copy: "paymentCopy", label: "paymentLabel",
        field: "paymentDays", value: config.paymentDays, icon: "link", index: "03", min: 0, max: 30,
        enabledField: "paymentEnabled", enabled: config.paymentEnabled,
        impact: config.paymentDays === 0
          ? t("impactPaymentZero")
          : tf("impactPayment", { days: config.paymentDays })
      }
    ];

    content.innerHTML = `<section class="page-section" data-screen-label="Recovery rules">
      ${pageIntro("rulesEyebrow", "rulesTitle", "rulesDescription", `<button class="btn" data-action="reset">${icon("refresh")}${esc(t("resetChanges"))}</button>`)}
      <div class="line-selector-card">
        <div>
          <label class="field-label" for="business-line">${esc(t("businessLine"))}</label>
          <div class="select-wrap">
            <select id="business-line" data-action="change-line">
              ${DATA.businessLines.map((line) => `<option value="${line}" ${line === state.line ? "selected" : ""}>${esc(lineLabel(line))}</option>`).join("")}
            </select>
            ${icon("chevron")}
          </div>
        </div>
        <div class="line-facts">
          <div class="line-fact">
            <span>${esc(t("ruleSummary"))}</span>
            <div>${ruleCountPill(enabledRules)}</div>
          </div>
          <div class="line-fact"><span>${esc(t("ruleVersion"))}</span><strong>${esc(config.version)}</strong></div>
          <div class="line-fact"><span>${esc(t("nextRun"))}</span><strong>${esc(nextRunForLine())}</strong></div>
          <div class="line-fact"><span>${esc(t("lastSaved"))}</span><strong>${esc(config.savedAt)}</strong></div>
        </div>
      </div>

      <div class="rule-layout">
        <div class="rule-layout-head">
          <div>
            <h3>${esc(t("lifecycleUnbooked"))} → ${esc(t("lifecycleBooked"))} → ${esc(t("lifecyclePayment"))}</h3>
            <p>${esc(nextRunForLine())} · ${esc(t("independentHint"))}</p>
          </div>
          <div class="rule-mode-note">${icon("sliders")}<span>${esc(t("independentHint"))}</span></div>
        </div>

        <div class="lifecycle-rail" aria-label="${esc(t("ruleSummary"))}">
          <div class="rail-item is-end"><span class="rail-dot">${icon("user")}</span><span>${esc(t("lifecycleAssigned"))}</span></div>
          <div class="rail-item is-rule"><span class="rail-dot">1</span><span>${esc(t("lifecycleUnbooked"))}</span></div>
          <div class="rail-item is-rule"><span class="rail-dot">2</span><span>${esc(t("lifecycleBooked"))}</span></div>
          <div class="rail-item is-rule"><span class="rail-dot">3</span><span>${esc(t("lifecyclePayment"))}</span></div>
          <div class="rail-item is-end"><span class="rail-dot">${icon("shield")}</span><span>${esc(t("lifecyclePaid"))}</span></div>
        </div>

        <div class="decision-panel">
          <div class="decision-head">
            <div>
              <h4>${esc(t("priorityTitle"))}</h4>
              <p>${esc(t("priorityCopy"))}</p>
            </div>
            <span class="decision-result">${esc(t("priorityResult"))}</span>
          </div>
          <div class="decision-steps">
            <div class="decision-step"><b>1</b><span>${esc(t("priorityPaid"))}</span></div>
            <div class="decision-step"><b>2</b><span>${esc(t("priorityLocked"))}</span></div>
            <div class="decision-step"><b>3</b><span>${esc(t("priorityPayment"))}</span></div>
            <div class="decision-step"><b>4</b><span>${esc(t("priorityBooking"))}</span></div>
            <div class="decision-step is-reassign"><b>5</b><span>${esc(t("priorityReassign"))}</span></div>
            <div class="decision-step is-recovery"><b>6</b><span>${esc(t("priorityTimers"))}</span></div>
          </div>
        </div>

        <div class="config-grid">
          ${ruleCards.map((card) => `<article class="rule-card ${card.key === "payment" ? "is-payment" : ""} ${card.enabled ? "" : "is-off"}">
            <div class="rule-card-head">
              <span class="rule-icon ${card.key}">${icon(card.icon)}</span>
              <div class="rule-card-controls">
                <label class="rule-toggle">
                  <span>${esc(t("enableThisRule"))}</span>
                  <span class="switch">
                    <input type="checkbox" data-rule-field="${card.enabledField}" ${card.enabled ? "checked" : ""} aria-label="${esc(t("enableThisRule"))}: ${esc(t(card.title))}">
                    <i></i>
                  </span>
                </label>
                <span class="rule-index">${card.index}</span>
              </div>
            </div>
            <h4>${esc(t(card.title))}</h4>
            <p>${esc(t(card.copy))}</p>
            ${numberInput(card.field, card.value, card.label, "daysShort", card.min, card.max, !card.enabled)}
            <div class="impact-box ${card.enabled ? "" : "is-off"}">
              <span>${esc(t("ruleImpact"))}</span>
              <p>${esc(card.enabled ? card.impact : t("ruleOffImpact"))}</p>
            </div>
          </article>`).join("")}
        </div>

        <div class="automation-section">
          <div class="automation-section-title">
            <div>
              <h4>${esc(t("reassignTitle"))} · ${esc(t("autoUnfreezeTitle"))}</h4>
              <p>${esc(t("independentHint"))}</p>
            </div>
          </div>
          <div class="automation-grid">
            <article class="rule-card automation-card ${config.firstOutboundEnabled ? "" : "is-off"}">
              <div class="rule-card-head">
                <span class="rule-icon reassign">${icon("phone")}</span>
                <div class="rule-card-controls">
                  <label class="rule-toggle">
                    <span>${esc(t("enableThisRule"))}</span>
                    <span class="switch">
                      <input type="checkbox" data-rule-field="firstOutboundEnabled" ${config.firstOutboundEnabled ? "checked" : ""} aria-label="${esc(t("enableThisRule"))}: ${esc(t("reassignTitle"))}">
                      <i></i>
                    </span>
                  </label>
                  <span class="rule-index">04</span>
                </div>
              </div>
              <h4>${esc(t("reassignTitle"))}</h4>
              <p>${esc(t("reassignCopy"))}</p>
              <div class="automation-inputs">
                ${numberInput("firstOutboundHours", config.firstOutboundHours, "reassignLabel", "hoursUnit", 1, 24, !config.firstOutboundEnabled)}
                ${numberInput("maxAutoReassign", config.maxAutoReassign, "maxReassignLabel", "timesUnit", 1, 10, !config.firstOutboundEnabled)}
              </div>
              <div class="work-time-note">${icon("clock")}<span>${esc(t("workTimeNote"))}</span></div>
              <div class="impact-box ${config.firstOutboundEnabled ? "" : "is-off"}">
                <span>${esc(t("ruleImpact"))}</span>
                <p>${esc(config.firstOutboundEnabled ? reassignImpact : t("ruleOffImpact"))}</p>
              </div>
            </article>

            <article class="rule-card automation-card ${config.autoUnfreezeEnabled ? "" : "is-off"}">
              <div class="rule-card-head">
                <span class="rule-icon unfreeze">${icon("lock")}</span>
                <div class="rule-card-controls">
                  <label class="rule-toggle">
                    <span>${esc(t("enableThisRule"))}</span>
                    <span class="switch">
                      <input type="checkbox" data-rule-field="autoUnfreezeEnabled" ${config.autoUnfreezeEnabled ? "checked" : ""} aria-label="${esc(t("enableThisRule"))}: ${esc(t("autoUnfreezeTitle"))}">
                      <i></i>
                    </span>
                  </label>
                  <span class="rule-index">05</span>
                </div>
              </div>
              <h4>${esc(t("autoUnfreezeTitle"))}</h4>
              <p>${esc(t("autoUnfreezeCopy"))}</p>
              <div class="automation-inputs single">
                ${numberInput("autoUnfreezeDays", config.autoUnfreezeDays, "autoUnfreezeDaysLabel", "daysShort", 1, 180, !config.autoUnfreezeEnabled)}
              </div>
              <div class="impact-box ${config.autoUnfreezeEnabled ? "" : "is-off"}">
                <span>${esc(t("ruleImpact"))}</span>
                <p>${esc(config.autoUnfreezeEnabled ? unfreezeImpact : t("autoUnfreezeOffImpact"))}</p>
              </div>
            </article>
          </div>
        </div>

        <div class="protection-panel">
          <div>
            <h4>${esc(t("protectionTitle"))}</h4>
            <p>${esc(t("protectionCopy"))}</p>
            <div class="quota-setting">
              <span>${esc(t("quotaSetting"))}</span>
              <p>${esc(t("quotaSettingCopy"))}</p>
              ${numberInput("favoriteQuota", config.favoriteQuota, "favoriteQuota", "quotaPerCc", 0, 200, false)}
            </div>
          </div>
          <div class="protection-list">
            <div class="protection-item is-paid">${icon("shield")}<div><strong>${esc(t("paidProtection"))}</strong><span>${esc(t("paidProtectionCopy"))}</span></div></div>
            <div class="protection-item">${icon("calendar")}<div><strong>${esc(t("activeBooking"))}</strong><span>${esc(t("activeBookingCopy"))}</span></div></div>
            <div class="protection-item">${icon("link")}<div><strong>${esc(t("paymentLock"))}</strong><span>${esc(t("paymentLockCopy"))}</span></div></div>
            <div class="protection-item">${icon("lock")}<div><strong>${esc(t("lockedLead"))}</strong><span>${esc(t("lockedLeadCopy"))}</span></div></div>
          </div>
        </div>

        <div class="settings-footer">
          <span class="dirty-note ${isDirty() ? "is-dirty" : ""}"><i></i>${esc(t(isDirty() ? "unsaved" : "savedState"))}</span>
          <div class="footer-actions">
            <button class="btn" data-action="preview">${icon("eye")}${esc(t("previewImpact"))} · ${counts.eligible}</button>
            <button class="btn primary" data-action="save">${esc(t("saveRules"))}</button>
          </div>
        </div>
      </div>
    </section>`;
  }

  function recordReason(row) {
    if (row.reason === "manualReturn") return t("manualReturn");
    return t(row.reason);
  }

  function statusInfo(row) {
    if (row.status === "paid") return [t("paid"), "green"];
    if (row.status === "reassigned") return [t("reassigned"), "blue"];
    return [t("poolPending"), "amber"];
  }

  function filteredRecords() {
    const filters = state.recordFilters;
    return DATA.records.filter((row) => {
      if (filters.line !== "all" && row.line !== filters.line) return false;
      if (filters.reason !== "all" && row.reason !== filters.reason) return false;
      if (filters.status !== "all" && row.status !== filters.status) return false;
      if (filters.query) {
        const haystack = `${row.leadId} ${row.formerCc} ${row.attributionCc}`.toLowerCase();
        if (!haystack.includes(filters.query.toLowerCase())) return false;
      }
      return true;
    });
  }

  function renderRecords() {
    const rows = filteredRecords();
    const recoveredUnique = new Set(rows.map((row) => row.leadId)).size;
    const attributed = rows.filter((row) => row.attributionCc !== "—").length;
    const scopeLabel = state.recordFilters.line === "all" ? t("allLines") : lineLabel(state.recordFilters.line);
    content.innerHTML = `<section class="page-section" data-screen-label="Recovery records">
      ${pageIntro("recordsEyebrow", "recordsTitle", "recordsDescription", `<button class="btn primary" data-action="export-records">${icon("download")}${esc(t("exportXls"))}</button>`)}
      <div class="metrics">
        <div class="metric-card accent"><span>${esc(t("monthRecovered"))}</span><strong>${recoveredUnique}</strong><small>${esc(scopeLabel)}</small></div>
        <div class="metric-card"><span>${esc(t("attributed"))}</span><strong>${attributed}</strong><small>${esc(t("metricHint"))}</small></div>
        <div class="metric-card"><span>${esc(t("poolPending"))}</span><strong>${rows.filter((row) => row.status === "poolPending").length}</strong><small>${esc(scopeLabel)}</small></div>
        <div class="metric-card"><span>${esc(t("reassigned"))}</span><strong>${rows.filter((row) => row.status === "reassigned").length}</strong><small>${esc(scopeLabel)}</small></div>
      </div>
      <div class="panel">
        <div class="panel-head">
          <div class="panel-title"><strong>${esc(t("recordsTitle"))}</strong><span>${rows.length}</span></div>
          <span class="badge blue">${icon("shield")}&nbsp; ${esc(t("paymentLock"))}</span>
        </div>
        <div class="filter-row">
          <div class="search-box">${icon("search")}<input value="${esc(state.recordFilters.query)}" data-filter="query" placeholder="${esc(t("queryRecord"))}" aria-label="${esc(t("queryRecord"))}"></div>
          <select data-filter="line" aria-label="${esc(t("businessLine"))}">
            <option value="all">${esc(t("filterLine"))}</option>
            ${DATA.businessLines.map((line) => `<option value="${line}" ${state.recordFilters.line === line ? "selected" : ""}>${esc(lineLabel(line))}</option>`).join("")}
          </select>
          <select data-filter="reason" aria-label="${esc(t("reason"))}">
            <option value="all">${esc(t("filterReason"))}</option>
            <option value="ruleUnbookedTimeout" ${state.recordFilters.reason === "ruleUnbookedTimeout" ? "selected" : ""}>${esc(t("ruleUnbookedTimeout"))}</option>
            <option value="ruleBookedTimeout" ${state.recordFilters.reason === "ruleBookedTimeout" ? "selected" : ""}>${esc(t("ruleBookedTimeout"))}</option>
            <option value="manualReturn" ${state.recordFilters.reason === "manualReturn" ? "selected" : ""}>${esc(t("manualReturn"))}</option>
          </select>
          <select data-filter="status" aria-label="${esc(t("currentStatus"))}">
            <option value="all">${esc(t("filterStatus"))}</option>
            <option value="poolPending" ${state.recordFilters.status === "poolPending" ? "selected" : ""}>${esc(t("poolPending"))}</option>
            <option value="reassigned" ${state.recordFilters.status === "reassigned" ? "selected" : ""}>${esc(t("reassigned"))}</option>
            <option value="paid" ${state.recordFilters.status === "paid" ? "selected" : ""}>${esc(t("paid"))}</option>
          </select>
        </div>
        ${rows.length ? `<div class="table-wrap"><table>
          <thead><tr>
            <th>${esc(t("recoveredAt"))}</th><th>${esc(t("leadId"))}</th><th>${esc(t("businessLine"))}</th><th>${esc(t("reason"))}</th><th>${esc(t("originalCc"))}</th><th>${esc(t("currentStatus"))}</th><th>${esc(t("attributionCc"))}</th><th>${esc(t("ruleVersionShort"))}</th><th></th>
          </tr></thead>
          <tbody>${rows.map((row) => {
            const info = statusInfo(row);
            return `<tr>
              <td>${esc(row.time)}</td>
              <td class="mono">${esc(row.leadId)}</td>
              <td>${badge(lineLabel(row.line), "blue")}</td>
              <td>${esc(recordReason(row))}</td>
              <td>${esc(row.formerCc)}</td>
              <td>${badge(info[0], info[1])}</td>
              <td>${esc(row.attributionCc)}</td>
              <td class="mono">${esc(row.version)}</td>
              <td><button class="link-button" data-action="record-detail" data-id="${esc(row.id)}">${esc(t("viewDetails"))}</button></td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>` : emptyState("recordEmpty", "clear-filters")}
        <div class="pagination"><span>${rows.length} / ${DATA.records.length}</span><span>${esc(t("ruleVersionShort"))} ${esc(currentConfig().version)}</span></div>
      </div>
    </section>`;
  }

  function emptyState(message, action = "") {
    return `<div class="empty-state">${icon("alert")}<strong>${esc(t(message))}</strong>
      ${action ? `<button class="btn" data-action="${action}">${esc(t("clearFilters"))}</button>` : "<span>—</span>"}
    </div>`;
  }

  function matchedLocks() {
    if (!state.lockQuery) return state.locks;
    return state.locks.filter((row) => row.cc.toLowerCase().includes(state.lockQuery.toLowerCase()));
  }

  function renderLocks() {
    const line = state.lockLine;
    const lineRows = state.locks.filter((row) => row.line === line);
    const rows = matchedLocks().filter((row) => row.line === line);
    const quota = state.saved[line].favoriteQuota;
    const activeRows = lineRows.filter((row) => row.active);
    const used = activeRows.reduce((sum, row) => sum + row.used, 0);
    const capacity = activeRows.length * quota;
    const rate = capacity ? `${(used / capacity * 100).toFixed(1)}%` : "—";
    content.innerHTML = `<section class="page-section" data-screen-label="Lead locks">
      ${pageIntro("locksEyebrow", "locksTitle", "locksDescription")}
      <div class="metrics">
        <div class="metric-card accent"><span>${esc(t("currentLocks"))}</span><strong>${used}</strong><small>${esc(lineLabel(line))}</small></div>
        <div class="metric-card"><span>${esc(t("quotaUse"))}</span><strong>${rate}</strong><small>${used} / ${capacity}</small></div>
        <div class="metric-card"><span>${esc(t("ccCount"))}</span><strong>${activeRows.length}</strong><small>${esc(t("active"))}</small></div>
        <div class="metric-card"><span>${esc(t("quotaSetting"))}</span><strong>${quota}</strong><small>${esc(t("quotaPerCc"))}</small></div>
      </div>
      <div class="panel">
        <div class="panel-head">
          <div class="panel-title"><strong>${esc(t("locksTitle"))}</strong><span>${rows.length}</span></div>
          <button class="btn primary" data-action="adjust-quota" data-line="${esc(line)}">${esc(t("adjustGlobalQuota"))}</button>
        </div>
        <div class="filter-row">
          <div class="search-box">${icon("search")}<input id="lock-search" value="${esc(state.lockQuery)}" data-filter="lock-query" placeholder="${esc(t("searchLocks"))}" aria-label="${esc(t("searchLocks"))}"></div>
          <div class="select-wrap lock-line-select">
            <select id="lock-line" data-lock-line aria-label="${esc(t("businessLine"))}">
              ${DATA.businessLines.map((item) => `<option value="${item}" ${item === line ? "selected" : ""}>${esc(lineLabel(item))}</option>`).join("")}
            </select>
            ${icon("chevron")}
          </div>
          <span class="formula-note">${esc(t("globalQuotaEffective"))}</span>
        </div>
        ${rows.length ? `<div class="table-wrap"><table>
          <thead><tr><th>${esc(t("cc"))}</th><th>${esc(t("businessLine"))}</th><th class="quota-cell">${esc(t("quotaUse"))}</th><th>${esc(t("latestLock"))}</th><th>${esc(t("accountStatus"))}</th><th></th></tr></thead>
          <tbody>${rows.map((row) => {
            const load = quota ? row.used / quota * 100 : (row.used ? 101 : 0);
            const tone = load >= 100 ? "full" : load >= 90 ? "warn" : "";
            return `<tr>
              <td><div class="cell-primary"><strong>${esc(row.cc)}</strong><span>${esc(lineLabel(row.line))}</span></div></td>
              <td>${badge(lineLabel(row.line), "blue")}</td>
              <td class="quota-cell"><div class="quota-text"><span>${row.used} / ${quota}</span><span>${row.used > quota ? esc(t("overQuota")) : `${Math.round(load)}%`}</span></div><div class="quota-track"><i class="${tone}" style="width:${Math.min(100, load)}%"></i></div></td>
              <td>${esc(row.latest)}</td>
              <td>${badge(t(row.active ? "active" : "inactive"), row.active ? "green" : "")}</td>
              <td><div class="footer-actions">
                <button class="link-button" data-action="release-locks" data-cc="${esc(row.cc)}" ${row.used === 0 || !row.active ? "disabled" : ""}>${esc(t("releaseLock"))}</button>
              </div></td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>` : emptyState("tableEmpty")}
        <div class="pagination"><span>${rows.length} / ${lineRows.length}</span><span>${esc(t("quotaSetting"))}: ${quota} ${esc(t("quotaPerCc"))}</span></div>
      </div>
    </section>`;
  }

  function render() {
    applyChrome();
    if (state.view === "sales" && window.SalesCenter) {
      window.SalesCenter.render({
        t,
        esc,
        icon,
        lineLabel,
        showToast,
        locks: state.locks,
        quotaLimit: state.saved.thailand.favoriteQuota,
        autoUnfreezeEnabled: state.saved.thailand.autoUnfreezeEnabled,
        autoUnfreezeDays: state.saved.thailand.autoUnfreezeDays,
        navigate: navigateTo,
        toggleLanguage
      });
    }
    else if (state.view === "records") renderRecords();
    else if (state.view === "locks") renderLocks();
    else renderRules();
  }

  function navigateTo(view) {
    if (state.view === "sales" && window.SalesCenter) window.SalesCenter.closeOverlay();
    state.view = view;
    sidebar.classList.remove("open");
    render();
  }

  function toggleLanguage() {
    state.language = state.language === "zh" ? "en" : "zh";
    try { localStorage.setItem(STORAGE_LANG, state.language); } catch {}
    render();
    if (state.view !== "sales") renderOverlay();
  }

  function renderPreviewList() {
    const config = currentConfig();
    const rows = linePreviewRows().map((row) => ({ ...row, effectiveStatus: effectivePreviewStatus(row, config) })).filter((row) => {
      if (state.preview.filter !== "all" && row.effectiveStatus !== state.preview.filter) return false;
      if (state.preview.query) {
        const haystack = `${row.leadId} ${row.name} ${row.cc}`.toLowerCase();
        if (!haystack.includes(state.preview.query.toLowerCase())) return false;
      }
      return true;
    });
    if (!rows.length) return `<div class="preview-list">${emptyState("previewEmpty")}</div>`;
    return `<div class="preview-list">${rows.map((row) => {
      const result = row.effectiveStatus === "eligible" ? t("eligible")
        : row.effectiveStatus === "protected" ? t("protected")
          : row.effectiveStatus === "disabled" ? t("ruleDisabledResult") : t("unknown");
      const kind = row.effectiveStatus === "eligible" ? "amber"
        : row.effectiveStatus === "protected" ? "green"
          : row.effectiveStatus === "disabled" ? "" : "red";
      return `<div class="preview-row">
        <div class="cell-primary"><strong>${esc(row.name)}</strong><span class="mono">${esc(row.leadId)}</span></div>
        <div class="cell-primary"><strong>${esc(row.cc)}</strong><span>${esc(t(row.stage === "never" ? "stageNeverBooked" : row.stage === "booked" ? "stageBooked" : "stagePayment"))}</span></div>
        <div>${badge(result, kind)}<div class="preview-reason">${esc(row.effectiveStatus === "disabled" ? t("ruleOffImpact") : t(row.reason))}</div></div>
        <div>${esc(row.next)}</div>
      </div>`;
    }).join("")}</div>`;
  }

  function modalShell(title, copy, body, foot, type = "") {
    return `<div class="modal ${type}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-head"><div><h3 id="modal-title">${esc(title)}</h3><p>${esc(copy)}</p></div>
        <button class="close-button" data-action="close-modal" aria-label="${esc(t("close"))}">${icon("close")}</button>
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-foot">${foot}</div>
    </div>`;
  }

  function renderOverlay() {
    const modal = state.modal;
    if (!modal) {
      overlay.className = "overlay";
      overlay.innerHTML = "";
      overlay.setAttribute("aria-hidden", "true");
      return;
    }
    overlay.setAttribute("aria-hidden", "false");
    if (modal.type === "preview" || modal.type === "record") {
      overlay.className = "overlay open drawer-overlay";
      overlay.innerHTML = modal.type === "preview" ? previewDrawer() : recordDrawer(modal.record);
      return;
    }
    overlay.className = "overlay open";
    if (modal.type === "save") {
      const config = currentConfig();
      const counts = previewCounts();
      overlay.innerHTML = modalShell(t("confirmTitle"), t("confirmCopy"),
        `<div class="confirm-summary">
          <div class="confirm-row"><span>${esc(t("confirmLine"))}</span><strong>${esc(lineLabel(state.line))}</strong></div>
          <div class="confirm-row"><span>${esc(t("confirmRule"))}</span><strong>${esc(ruleText(config))}</strong></div>
          <div class="confirm-row"><span>${esc(t("confirmImpact"))}</span><strong>${counts.eligible}</strong></div>
          <div class="confirm-row"><span>${esc(t("confirmVersion"))}</span><strong>${nextVersion(config.version)}</strong></div>
        </div><p class="formula-note">${esc(nextRunForLine(state.line))}</p>`,
        `<button class="btn" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn primary" data-action="confirm-save">${esc(t("confirmSave"))}</button>`);
      return;
    }
    if (modal.type === "switch") {
      overlay.innerHTML = modalShell(t("switchDiscardTitle"), t("switchDiscardCopy"), "",
        `<button class="btn" data-action="close-modal">${esc(t("keepEditing"))}</button><button class="btn primary" data-action="discard-switch">${esc(t("discardSwitch"))}</button>`);
      return;
    }
    if (modal.type === "quota") {
      const line = modal.line;
      const currentQuota = state.saved[line].favoriteQuota;
      overlay.innerHTML = modalShell(t("globalQuotaTitle"), `${lineLabel(line)} · ${t("globalQuotaEffective")}`,
        `<div class="form-field"><label for="quota-input">${esc(t("globalQuotaField"))}</label>
          <input id="quota-input" type="number" min="0" max="200" step="1" value="${currentQuota}">
        </div>
        <div class="form-field"><label for="quota-reason">${esc(t("quotaReason"))}</label>
          <textarea id="quota-reason" placeholder="${esc(t("quotaPlaceholder"))}"></textarea>
        </div>
        <p class="formula-note">${esc(t("globalQuotaBelowNote"))}</p>`,
        `<button class="btn" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn primary" data-action="confirm-quota">${esc(t("confirmAdjust"))}</button>`);
      window.setTimeout(() => document.querySelector("#quota-input")?.focus(), 0);
      return;
    }
    if (modal.type === "release") {
      const row = state.locks.find((item) => item.cc === modal.cc);
      overlay.innerHTML = modalShell(t("releaseTitle"), `${row.cc} · ${row.used} ${t("used")}`,
        `<p class="formula-note">${esc(t("releaseCopy"))}</p>
        <div class="form-field"><label for="release-reason">${esc(t("releaseReason"))}</label>
          <textarea id="release-reason" placeholder="${esc(t("quotaPlaceholder"))}"></textarea>
        </div>`,
        `<button class="btn" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn danger" data-action="confirm-release">${esc(t("releaseLock"))}</button>`);
      window.setTimeout(() => document.querySelector("#release-reason")?.focus(), 0);
    }
  }

  function previewDrawer() {
    const counts = previewCounts();
    return `<aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="drawer-head"><div><h3 id="drawer-title">${esc(t("previewTitle"))}</h3>
        <p>${esc(lineLabel(state.line))} · ${esc(t("previewHint"))}</p></div>
        <button class="close-button" data-action="close-modal" aria-label="${esc(t("close"))}">${icon("close")}</button>
      </div>
      <div class="drawer-body">
        <div class="preview-metrics">
          <div class="preview-metric"><span>${esc(t("eligible"))}</span><strong>${counts.eligible}</strong></div>
          <div class="preview-metric"><span>${esc(t("protected"))}</span><strong>${counts.protected}</strong></div>
          <div class="preview-metric"><span>${esc(t("ruleDisabledResult"))}</span><strong>${counts.disabled}</strong></div>
          <div class="preview-metric"><span>${esc(t("unknown"))}</span><strong>${counts.unknown}</strong></div>
          <div class="preview-metric"><span>${esc(t("total"))}</span><strong>${counts.total}</strong></div>
        </div>
        <div class="preview-toolbar">
          <div class="search-box">${icon("search")}<input id="preview-search" value="${esc(state.preview.query)}" data-filter="preview-query" placeholder="${esc(t("searchLeads"))}" aria-label="${esc(t("searchLeads"))}"></div>
          <select data-filter="preview-status" aria-label="${esc(t("result"))}">
            <option value="all" ${state.preview.filter === "all" ? "selected" : ""}>${esc(t("includeInPreview"))}</option>
            <option value="eligible" ${state.preview.filter === "eligible" ? "selected" : ""}>${esc(t("eligible"))}</option>
            <option value="protected" ${state.preview.filter === "protected" ? "selected" : ""}>${esc(t("protected"))}</option>
            <option value="disabled" ${state.preview.filter === "disabled" ? "selected" : ""}>${esc(t("ruleDisabledResult"))}</option>
            <option value="unknown" ${state.preview.filter === "unknown" ? "selected" : ""}>${esc(t("unknown"))}</option>
          </select>
        </div>
        <div id="preview-list">${renderPreviewList()}</div>
        <p class="formula-note">${esc(t("previewNoSave"))}</p>
      </div>
    </aside>`;
  }

  function recordDrawer(record) {
    const info = statusInfo(record);
    return `<aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="drawer-head"><div><h3 id="drawer-title">${esc(t("detailTitle"))}</h3>
        <p class="mono">${esc(record.leadId)} · ${esc(record.id)}</p></div>
        <button class="close-button" data-action="close-modal" aria-label="${esc(t("close"))}">${icon("close")}</button>
      </div>
      <div class="drawer-body">
        <div class="detail-grid">
          <div class="detail-card"><span>${esc(t("originalOwner"))}</span><strong>${esc(record.formerCc)}</strong></div>
          <div class="detail-card"><span>${esc(t("originalOrg"))}</span><strong>${esc(record.org)}</strong></div>
          <div class="detail-card"><span>${esc(t("returnedTo"))}</span><strong>${esc(record.returnedTo)}</strong></div>
          <div class="detail-card"><span>${esc(t("currentStatus"))}</span><strong>${esc(info[0])}${record.newCc !== "—" ? ` · ${esc(record.newCc)}` : ""}</strong></div>
          <div class="detail-card"><span>${esc(t("attribution"))}</span><strong>${esc(record.attributionCc)}</strong></div>
          <div class="detail-card"><span>${esc(t("reasonCode"))}</span><strong class="mono">${esc(record.code)}</strong></div>
        </div>
        <h4 style="margin:20px 0 0;font-size:12px">${esc(t("eventTrail"))}</h4>
        <ol class="timeline">
          <li><strong>${esc(record.time)}</strong><span>${esc(recordReason(record))} · ${esc(record.version)}</span></li>
          <li><strong>${esc(record.returnedTo)}</strong><span>${esc(record.org)}</span></li>
          <li><strong>${esc(record.next)}</strong><span>${esc(record.attributionCc !== "—" ? `${t("attribution")}: ${record.attributionCc}` : t("paymentLock"))}</span></li>
        </ol>
      </div>
    </aside>`;
  }

  function validateConfig(config) {
    const validInt = (value, min, max) => Number.isInteger(Number(value)) && Number(value) >= min && Number(value) <= max;
    return (!config.unbookedEnabled || validInt(config.unbookedDays, 1, 180))
      && (!config.bookedEnabled || validInt(config.bookedDays, 1, 180))
      && (!config.paymentEnabled || validInt(config.paymentDays, 0, 30))
      && (!config.firstOutboundEnabled || (validInt(config.firstOutboundHours, 1, 24) && validInt(config.maxAutoReassign, 1, 10)))
      && (!config.autoUnfreezeEnabled || validInt(config.autoUnfreezeDays, 1, 180))
      && validInt(config.favoriteQuota, 0, 200);
  }

  function nextVersion(version) {
    const match = String(version).match(/^v(\d+)\.(\d+)$/);
    return match ? `v${match[1]}.${Number(match[2]) + 1}` : "v1.0";
  }

  function closeModal() {
    state.modal = null;
    renderOverlay();
  }

  function exportRecords() {
    const rows = filteredRecords();
    if (!rows.length) {
      showToast(t("noExportRows"));
      return;
    }
    const headers = [t("recoveredAt"), t("leadId"), t("businessLine"), t("reason"), t("originalCc"), t("currentStatus"), t("attributionCc"), t("ruleVersionShort")];
    const body = rows.map((row) => [
      row.time, row.leadId, lineLabel(row.line), recordReason(row), row.formerCc, statusInfo(row)[0], row.attributionCc, row.version
    ]);
    const table = `<table><thead><tr>${headers.map((item) => `<th>${esc(item)}</th>`).join("")}</tr></thead><tbody>${body.map((cells) => `<tr>${cells.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const blob = new Blob([`<html><head><meta charset="utf-8"></head><body>${table}</body></html>`], { type: "application/vnd.ms-excel" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `lead-recovery-records-${new Date().toISOString().slice(0, 10)}.xls`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(t("recordsExportDone"));
  }

  function updateRuleField(field, element) {
    const config = currentConfig();
    if (field.endsWith("Enabled")) config[field] = element.checked;
    else config[field] = element.value === "" ? "" : Number(element.value);
    render();
  }

  function handleAction(action, target) {
    if (action === "preview") {
      state.preview = { query: "", filter: "all" };
      state.modal = { type: "preview" };
      renderOverlay();
      return;
    }
    if (action === "save") {
      if (!validateConfig(currentConfig())) {
        render();
        return;
      }
      state.modal = { type: "save" };
      renderOverlay();
      return;
    }
    if (action === "confirm-save") {
      const config = currentConfig();
      if (!validateConfig(config)) {
        closeModal();
        render();
        return;
      }
      config.version = nextVersion(savedConfig().version);
      config.savedAt = nowText();
      state.saved[state.line] = clone(config);
      state.drafts[state.line] = clone(config);
      persistConfigs();
      closeModal();
      render();
      showToast(t("saveSuccess"));
      return;
    }
    if (action === "reset") {
      state.drafts[state.line] = clone(savedConfig());
      render();
      showToast(t("resetSuccess"));
      return;
    }
    if (action === "close-modal") {
      const type = state.modal?.type;
      closeModal();
      if (type === "switch") render();
      return;
    }
    if (action === "discard-switch") {
      const nextLine = state.modal.nextLine;
      state.drafts[state.line] = clone(savedConfig());
      state.line = nextLine;
      closeModal();
      render();
      return;
    }
    if (action === "focus-lock-search") {
      document.querySelector("#lock-search")?.focus();
      return;
    }
    if (action === "adjust-quota") {
      state.modal = { type: "quota", line: target.dataset.line || state.lockLine };
      renderOverlay();
      return;
    }
    if (action === "release-locks") {
      state.modal = { type: "release", cc: target.dataset.cc };
      renderOverlay();
      return;
    }
    if (action === "confirm-quota") {
      const line = state.modal.line;
      const input = document.querySelector("#quota-input");
      const reason = document.querySelector("#quota-reason");
      const quota = Number(input?.value);
      const valid = Number.isInteger(quota) && quota >= 0 && quota <= 200;
      if (!valid || !reason?.value.trim()) {
        input?.closest(".form-field")?.classList.toggle("has-error", !valid);
        reason?.closest(".form-field")?.classList.toggle("has-error", !reason.value.trim());
        if (!reason?.value.trim()) reason?.setAttribute("placeholder", t("quotaRequired"));
        return;
      }
      state.saved[line].favoriteQuota = quota;
      state.drafts[line].favoriteQuota = quota;
      state.saved[line].version = nextVersion(state.saved[line].version);
      state.saved[line].savedAt = nowText();
      state.drafts[line].version = state.saved[line].version;
      state.drafts[line].savedAt = state.saved[line].savedAt;
      persistConfigs();
      closeModal();
      render();
      showToast(t("quotaSuccess"));
      return;
    }
    if (action === "confirm-release") {
      const row = state.locks.find((item) => item.cc === state.modal.cc);
      const reason = document.querySelector("#release-reason");
      if (!reason?.value.trim()) {
        reason?.closest(".form-field")?.classList.add("has-error");
        reason?.setAttribute("placeholder", t("quotaRequired"));
        return;
      }
      row.used = 0;
      row.latest = nowText();
      closeModal();
      render();
      showToast(t("releaseSuccess"));
    }
  }

  document.addEventListener("click", (event) => {
    const viewButton = event.target.closest(".nav-item[data-view]");
    if (viewButton) {
      navigateTo(viewButton.dataset.view);
      return;
    }
    if (event.target.closest("#menu-toggle")) {
      sidebar.classList.toggle("open");
      return;
    }
    if (event.target.closest("#lang-switch")) {
      toggleLanguage();
      return;
    }
    const actionTarget = event.target.closest("[data-action]");
    if (actionTarget && actionTarget.dataset.action === "change-line") return;
    if (actionTarget) {
      handleAction(actionTarget.dataset.action, actionTarget);
    }
    if (event.target === overlay) closeModal();
  });

  document.addEventListener("change", (event) => {
    const field = event.target.closest("[data-rule-field]");
    if (field) {
      updateRuleField(field.dataset.ruleField, field);
      return;
    }
    if (event.target.id === "business-line") {
      const nextLine = event.target.value;
      if (nextLine === state.line) return;
      if (isDirty()) {
        state.modal = { type: "switch", nextLine };
        renderOverlay();
      } else {
        state.line = nextLine;
        render();
      }
      return;
    }
    if (event.target.matches("[data-lock-line]")) {
      state.lockLine = event.target.value;
      state.lockQuery = "";
      renderLocks();
      return;
    }
    const filter = event.target.closest("[data-filter]");
    if (filter) {
      if (filter.dataset.filter === "preview-status") {
        state.preview.filter = filter.value;
        const list = document.querySelector("#preview-list");
        if (list) list.innerHTML = renderPreviewList();
      } else if (filter.dataset.filter !== "lock-query" && filter.dataset.filter !== "preview-query") {
        state.recordFilters[filter.dataset.filter] = filter.value;
        render();
      }
    }
  });

  document.addEventListener("input", (event) => {
    const filter = event.target.closest("[data-filter]");
    if (!filter) return;
    if (filter.dataset.filter === "preview-query") {
      state.preview.query = filter.value;
      const list = document.querySelector("#preview-list");
      if (list) list.innerHTML = renderPreviewList();
    }
    if (filter.dataset.filter === "lock-query") {
      state.lockQuery = filter.value;
      renderLocks();
      const nextInput = document.querySelector("#lock-search");
      nextInput?.focus();
      if (nextInput) nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
    }
    if (filter.dataset.filter === "query") {
      state.recordFilters.query = filter.value;
      renderRecords();
      const nextInput = document.querySelector('[data-filter="query"]');
      nextInput?.focus();
      if (nextInput) nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.modal) closeModal();
  });

  render();
})();
