(() => {
  const DATA = window.RECOVERY_DATA;
  const state = {
    rows: JSON.parse(JSON.stringify(DATA.salesLeads)),
    filters: {
      query: "",
      line: "all",
      intent: "all",
      firstCc: "all",
      cc: "all",
      stage: "all",
      freeze: "all",
      userStatus: "all"
    },
    modal: null,
    menuLeadId: null,
    menuPosition: null,
    context: null
  };

  const content = document.querySelector("#content");
  const overlay = document.querySelector("#overlay");

  const t = (key) => state.context.t(key);
  const esc = (value) => state.context.esc(value);
  const icon = (name) => state.context.icon(name);
  const lineLabel = (line) => state.context.lineLabel(line);

  function nowText() {
    const date = new Date();
    const pad = (number) => String(number).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function currentQuota() {
    const lock = state.context.locks.find((row) => row.cc === "Pim S." && row.line === "thailand");
    return { used: lock.used, quota: state.context.quotaLimit };
  }

  function formatDateTime(date) {
    const pad = (number) => String(number).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function addDaysToText(text, days) {
    const date = new Date(String(text).replace(" ", "T"));
    if (Number.isNaN(date.getTime())) return "—";
    date.setDate(date.getDate() + Number(days || 0));
    return formatDateTime(date);
  }

  function expiryFor(row) {
    if (!row.frozen || row.frozenAt === "—" || !state.context.autoUnfreezeEnabled) return "—";
    return addDaysToText(row.frozenAt, state.context.autoUnfreezeDays);
  }

  function expiryAfterFreeze() {
    if (!state.context.autoUnfreezeEnabled) return "—";
    const date = new Date();
    date.setDate(date.getDate() + Number(state.context.autoUnfreezeDays || 0));
    return formatDateTime(date);
  }

  function valueLabel(group, key) {
    if (key === "all") {
      return {
        intent: t("allIntent"),
        firstCc: t("allFirstCc"),
        cc: t("allCc"),
        stage: t("allStages"),
        freeze: t("allFreezeStatuses"),
        userStatus: t("allUserStatuses")
      }[group];
    }
    if (group === "firstCc" || group === "cc" || group === "line") return key === "thailand" ? t("lineThailand") : key;
    if (group === "intent") return t(`intent${key[0].toUpperCase()}${key.slice(1)}`);
    if (group === "stage") return t(`stage${key[0].toUpperCase()}${key.slice(1)}`);
    if (group === "userStatus") {
      if (key === "paid") return t("statusPaidUser");
      if (key === "unpaidTried") return t("statusUnpaidTried");
      return t("statusUnpaidUntried");
    }
    return key;
  }

  function filteredRows() {
    const f = state.filters;
    return state.rows.filter((row) => {
      if (f.query) {
        const haystack = `${row.userId} ${row.name} ${row.leadId}`.toLowerCase();
        if (!haystack.includes(f.query.toLowerCase())) return false;
      }
      if (f.line !== "all" && row.line !== f.line) return false;
      if (f.intent !== "all" && row.intent !== f.intent) return false;
      if (f.firstCc !== "all" && row.firstCc !== f.firstCc) return false;
      if (f.cc !== "all" && row.cc !== f.cc) return false;
      if (f.stage !== "all" && row.stage !== f.stage) return false;
      if (f.freeze === "frozen" && !row.frozen) return false;
      if (f.freeze === "unfrozen" && row.frozen) return false;
      if (f.userStatus !== "all" && row.userStatus !== f.userStatus) return false;
      return true;
    });
  }

  function options(group, values) {
    return values.map((value) => `<option value="${esc(value)}" ${state.filters[group] === value ? "selected" : ""}>${esc(valueLabel(group, value))}</option>`).join("");
  }

  function existingMenuItems() {
    return [
      ["grade", "changeTrialLevel"],
      ["followup", "updateFollowUp"],
      ["reassign", "reassignLead"],
      ["membership", "addMembership"],
      ["referral", "maintainReferral"],
      ["social", "logSocialRecommendation"],
      ["friend", "newFriendReferral"],
      ["payment", "createPaymentLink"],
      ["return", "returnToPool"]
    ];
  }

  function actionMenu(row) {
    if (state.menuLeadId !== row.leadId) return "";
    const before = existingMenuItems().slice(0, 2);
    const after = existingMenuItems().slice(2).filter(([key]) => !(key === "return" && row.stage === "paid"));
    const dynamicItem = row.stage === "paid" ? "" : row.frozen
      ? `<button class="crm-menu-item" data-sales-action="open-release" data-id="${esc(row.leadId)}">${esc(t("releaseLead"))}</button>`
      : `<button class="crm-menu-item" data-sales-action="open-freeze" data-id="${esc(row.leadId)}">${esc(t("freezeLead"))}</button>`;
    const item = ([key, labelKey]) => `<button class="crm-menu-item ${key === "return" ? "is-danger" : ""}" data-sales-action="existing-action" data-label="${esc(t(labelKey))}">${esc(t(labelKey))}</button>`;
    return `<div class="crm-menu" role="menu" style="top:${state.menuPosition.top}px;left:${state.menuPosition.left}px">
      ${before.map(item).join("")}
      ${dynamicItem}
      ${after.map(item).join("")}
    </div>`;
  }

  function rowActions(row) {
    return `<div class="crm-row-actions">
      <button class="crm-action-btn dial" data-sales-action="dial" data-id="${esc(row.leadId)}">${icon("phone")}<span>${esc(t("call"))}</span></button>
      <button class="crm-action-btn more ${state.menuLeadId === row.leadId ? "open" : ""}" data-sales-action="toggle-more" data-id="${esc(row.leadId)}">
        <span>${esc(t("moreActions"))}</span><svg class="crm-caret"><use href="#i-chevron"></use></svg>
      </button>
    </div>`;
  }

  function renderPage() {
    const rows = filteredRows();
    const quota = currentQuota();
    const remaining = Math.max(0, quota.quota - quota.used);
    const firstCcs = ["all", ...new Set(state.rows.map((row) => row.firstCc))];
    const ccs = ["all", ...new Set(state.rows.map((row) => row.cc))];
    const menuRow = state.menuLeadId ? state.rows.find((row) => row.leadId === state.menuLeadId) : null;
    content.innerHTML = `<div class="crm-sales-shell" data-screen-label="Sales Center">
      <header class="crm-topbar">
        <div class="crm-brand">
          <span class="crm-brand-mark">D</span>
          <div><strong>Dino CRM</strong><small>${esc(t("brandSales"))}</small></div>
        </div>
        <div class="crm-topbar-title"><span>${esc(t("navSettings"))}</span><strong>${esc(t("salesPageTitle"))}</strong></div>
        <div class="crm-topbar-actions">
          <button class="crm-header-link" data-sales-action="open-rules">${icon("sliders")}<span>${esc(t("openRuleSettings"))}</span></button>
          <button class="crm-language" data-sales-action="language">${esc(t("switchLanguage"))}</button>
          <div class="crm-account"><span>P</span><div><strong>${esc(t("accountNameSales"))}</strong><small>${esc(t("accountRoleSales"))}</small></div></div>
        </div>
      </header>

      <main class="crm-main">
        <div class="crm-page-head">
          <div><h1>${esc(t("salesTitle"))}</h1><p>${esc(lineLabel("thailand"))} · ${esc(t("accountNameSales"))}</p></div>
          <div class="crm-head-actions">
            <div class="crm-quota-chip">${icon("shield")}<div><span>${esc(t("salesQuota"))}</span><strong>${quota.used} / ${quota.quota}</strong></div><small>${esc(t("quotaRemainingValue").replace("{remaining}", remaining))}</small></div>
            <button class="crm-export-btn" data-sales-action="export-sales">${icon("download")}${esc(t("salesExport"))}</button>
          </div>
        </div>

        <section class="crm-list-card">
          <div class="crm-filter-area">
            <div class="crm-search">${icon("search")}<input value="${esc(state.filters.query)}" data-sales-filter="query" placeholder="${esc(t("searchSales"))}" aria-label="${esc(t("searchSales"))}"></div>
            <select data-sales-filter="line" aria-label="${esc(t("businessLine"))}">
              <option value="all">${esc(t("allLines"))}</option>
              <option value="thailand" ${state.filters.line === "thailand" ? "selected" : ""}>${esc(t("lineThailand"))}</option>
            </select>
            <select data-sales-filter="intent" aria-label="${esc(t("intent"))}">${options("intent", ["all", "high", "medium", "low", "unknown"])}</select>
            <select data-sales-filter="firstCc" aria-label="${esc(t("firstCc"))}">${options("firstCc", firstCcs)}</select>
            <select data-sales-filter="cc" aria-label="${esc(t("currentCc"))}">${options("cc", ccs)}</select>
            <select data-sales-filter="stage" aria-label="${esc(t("stage"))}">${options("stage", ["all", "new", "following", "booked", "afterTrial", "payment", "paid"])}</select>
            <select data-sales-filter="freeze" aria-label="${esc(t("freezeStatus"))}">
              <option value="all" ${state.filters.freeze === "all" ? "selected" : ""}>${esc(t("allFreezeStatuses"))}</option>
              <option value="frozen" ${state.filters.freeze === "frozen" ? "selected" : ""}>${esc(t("freezeOnly"))}</option>
              <option value="unfrozen" ${state.filters.freeze === "unfrozen" ? "selected" : ""}>${esc(t("unfrozenOnly"))}</option>
            </select>
            <select data-sales-filter="userStatus" aria-label="${esc(t("userStatus"))}">${options("userStatus", ["all", "unpaidUntried", "unpaidTried", "paid"])}</select>
          </div>

          ${rows.length ? `<div class="crm-table-wrap"><table class="crm-table">
            <thead><tr>
              <th>${esc(t("userId"))}</th><th>${esc(t("student"))}</th><th>${esc(t("intent"))}</th><th>${esc(t("userStatus"))}</th><th>${esc(t("currentCc"))}</th><th>${esc(t("stage"))}</th><th>${esc(t("freezeStatus"))}</th><th>${esc(t("frozenAt"))}</th><th>${esc(t("frozenUntil"))}</th><th>${esc(t("releasedAt"))}</th><th>${esc(t("lastFollowUp"))}</th><th class="crm-operation-head">${esc(t("operation"))}</th>
            </tr></thead>
            <tbody>${rows.map((row) => `<tr data-lead-id="${esc(row.leadId)}">
              <td class="mono">${esc(row.userId)}</td>
              <td><div class="cell-primary"><strong>${esc(row.name)}</strong><span class="mono">${esc(row.leadId)}</span></div></td>
              <td>${esc(valueLabel("intent", row.intent))}</td>
              <td>${esc(valueLabel("userStatus", row.userStatus))}</td>
              <td>${esc(row.cc)}</td>
              <td>${esc(valueLabel("stage", row.stage))}</td>
              <td>${row.frozen ? `<span class="crm-freeze-state frozen">${icon("lock")}${esc(t("frozen"))}</span>` : `<span class="crm-freeze-state">${esc(t("unfrozen"))}</span>`}</td>
              <td>${esc(row.frozenAt)}</td>
              <td>${esc(expiryFor(row))}</td>
              <td>${esc(row.releasedAt)}</td>
              <td>${esc(row.lastFollowUp)}</td>
              <td class="crm-operation-cell">${rowActions(row)}</td>
            </tr>`).join("")}</tbody>
          </table></div>` : `<div class="crm-empty">${icon("search")}<strong>${esc(t("salesNoResults"))}</strong><button class="crm-link-btn" data-sales-action="clear-filters">${esc(t("clearFilters"))}</button></div>`}
          <div class="crm-list-foot"><span>${rows.length} / ${state.rows.length}</span><span>${esc(lineLabel("thailand"))} · ${esc(t("currentCc"))} ${esc(t("accountNameSales"))}</span></div>
        </section>
      </main>
      ${menuRow ? actionMenu(menuRow) : ""}
    </div>`;
  }

  function modalShell(title, copy, body, footer) {
    return `<div class="modal sales-modal crm-modal" role="dialog" aria-modal="true" aria-labelledby="sales-modal-title">
      <div class="modal-head">
        <div><h3 id="sales-modal-title">${esc(title)}</h3><p>${esc(copy)}</p></div>
        <button class="close-button" data-sales-action="close" aria-label="${esc(t("close"))}">${icon("close")}</button>
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-foot">${footer}</div>
    </div>`;
  }

  function renderModal() {
    const modal = state.modal;
    if (!modal) {
      if (overlay.dataset.owner === "sales") {
        overlay.className = "overlay";
        overlay.innerHTML = "";
        overlay.setAttribute("aria-hidden", "true");
        delete overlay.dataset.owner;
      }
      return;
    }
    overlay.dataset.owner = "sales";
    overlay.className = "overlay open";
    overlay.setAttribute("aria-hidden", "false");
    const row = state.rows.find((item) => item.leadId === modal.id);
    const quota = currentQuota();
    if (modal.type === "quota-full") {
      overlay.innerHTML = modalShell(
        t("quotaFullTitle"),
        `${row.name} · ${row.leadId}`,
        `<div class="quota-full-state">${icon("lock")}<p>${esc(t("quotaFullCopy").replace("{used}", quota.used).replace("{limit}", quota.quota))}</p></div>`,
        `<button class="modal-btn primary" data-sales-action="close">${esc(t("gotIt"))}</button>`
      );
      return;
    }
    if (modal.type === "freeze") {
      const expiresAt = expiryAfterFreeze();
      const freezeEffectText = state.context.autoUnfreezeEnabled
        ? t("freezeEffectTimed").replace("{date}", expiresAt)
        : t("freezeNoAutoUnfreeze");
      overlay.innerHTML = modalShell(
        t("freezeConfirmTitle"),
        `${row.name} · ${row.leadId}`,
        `<div class="crm-confirm-grid">
          <div><span>${esc(t("student"))}</span><strong>${esc(row.name)}</strong></div>
          <div><span>${esc(t("leadId"))}</span><strong class="mono">${esc(row.leadId)}</strong></div>
          <div><span>${esc(t("currentCc"))}</span><strong>${esc(row.cc)}</strong></div>
          <div><span>${esc(t("freezeQuotaBefore"))}</span><strong>${quota.used} / ${quota.quota}</strong></div>
          <div><span>${esc(t("freezeQuotaAfter"))}</span><strong>${quota.used + 1} / ${quota.quota}</strong></div>
          <div><span>${esc(t("frozenUntil"))}</span><strong>${esc(expiresAt)}</strong></div>
        </div>
        <div class="crm-effect-note"><strong>${esc(t("freezeEffectLabel"))}</strong><p>${esc(freezeEffectText)}</p></div>`,
        `<button class="modal-btn" data-sales-action="close">${esc(t("cancel"))}</button><button class="modal-btn primary" data-sales-action="confirm-freeze" data-id="${esc(row.leadId)}">${esc(t("confirmFreeze"))}</button>`
      );
      return;
    }
    if (modal.type === "release") {
      overlay.innerHTML = modalShell(
        t("releaseConfirmTitle"),
        `${row.name} · ${row.leadId}`,
        `<div class="crm-confirm-grid">
          <div><span>${esc(t("student"))}</span><strong>${esc(row.name)}</strong></div>
          <div><span>${esc(t("leadId"))}</span><strong class="mono">${esc(row.leadId)}</strong></div>
          <div><span>${esc(t("currentCc"))}</span><strong>${esc(row.cc)}</strong></div>
          <div><span>${esc(t("freezeQuotaBefore"))}</span><strong>${quota.used} / ${quota.quota}</strong></div>
          <div><span>${esc(t("freezeQuotaAfter"))}</span><strong>${Math.max(0, quota.used - 1)} / ${quota.quota}</strong></div>
        </div>
        <div class="crm-effect-note warning"><strong>${esc(t("releaseEffectLabel"))}</strong><p>${esc(t("releaseEffect"))}</p></div>`,
        `<button class="modal-btn" data-sales-action="close">${esc(t("cancel"))}</button><button class="modal-btn danger" data-sales-action="confirm-release" data-id="${esc(row.leadId)}">${esc(t("confirmRelease"))}</button>`
      );
    }
  }

  function refresh() {
    renderPage();
    renderModal();
  }

  function exportSales() {
    const rows = filteredRows();
    if (!rows.length) {
      state.context.showToast(t("salesNoResults"));
      return;
    }
    const headers = [t("userId"), t("student"), t("leadId"), t("businessLine"), t("intent"), t("userStatus"), t("currentCc"), t("stage"), t("freezeStatus"), t("frozenAt"), t("frozenUntil"), t("releasedAt"), t("lastFollowUp")];
    const body = rows.map((row) => [
      row.userId,
      row.name,
      row.leadId,
      lineLabel(row.line),
      valueLabel("intent", row.intent),
      valueLabel("userStatus", row.userStatus),
      row.cc,
      valueLabel("stage", row.stage),
      row.frozen ? t("frozen") : t("unfrozen"),
      row.frozenAt,
      expiryFor(row),
      row.releasedAt,
      row.lastFollowUp
    ]);
    const table = `<table><thead><tr>${headers.map((item) => `<th>${esc(item)}</th>`).join("")}</tr></thead><tbody>${body.map((cells) => `<tr>${cells.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const blob = new Blob([`<html><head><meta charset="utf-8"></head><body>${table}</body></html>`], { type: "application/vnd.ms-excel" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sales-my-followups-${new Date().toISOString().slice(0, 10)}.xls`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    state.context.showToast(t("salesExportDone"));
  }

  function handleAction(action, target) {
    const row = target.dataset.id ? state.rows.find((item) => item.leadId === target.dataset.id) : null;
    if (action === "language") {
      state.context.toggleLanguage();
      return;
    }
    if (action === "open-rules") {
      state.context.navigate("rules");
      return;
    }
    if (action === "close") {
      state.modal = null;
      renderModal();
      return;
    }
    if (action === "clear-filters") {
      state.filters = { query: "", line: "all", intent: "all", firstCc: "all", cc: "all", stage: "all", freeze: "all", userStatus: "all" };
      state.menuLeadId = null;
      refresh();
      return;
    }
    if (action === "export-sales") {
      exportSales();
      return;
    }
    if (action === "dial") {
      state.menuLeadId = null;
      renderPage();
      state.context.showToast(t("callStarted"));
      return;
    }
    if (action === "toggle-more" && row) {
      if (state.menuLeadId === row.leadId) {
        state.menuLeadId = null;
      } else {
        const rect = target.getBoundingClientRect();
        const width = 218;
        state.menuLeadId = row.leadId;
        state.menuPosition = {
          top: Math.min(window.innerHeight - 300, rect.bottom + 8),
          left: Math.max(12, Math.min(window.innerWidth - width - 12, rect.right - width))
        };
      }
      renderPage();
      return;
    }
    if (action === "existing-action") {
      state.menuLeadId = null;
      renderPage();
      state.context.showToast(t("existingActionNote").replace("{action}", target.dataset.label || ""));
      return;
    }
    if (action === "open-freeze" && row) {
      state.menuLeadId = null;
      const quota = currentQuota();
      state.modal = { type: !row.frozen && quota.used >= quota.quota ? "quota-full" : "freeze", id: row.leadId };
      refresh();
      return;
    }
    if (action === "open-release" && row) {
      state.menuLeadId = null;
      state.modal = { type: "release", id: row.leadId };
      refresh();
      return;
    }
    if (action === "confirm-freeze" && row) {
      const quota = currentQuota();
      if (row.frozen) {
        state.modal = null;
        refresh();
        return;
      }
      if (quota.used >= quota.quota) {
        state.modal = { type: "quota-full", id: row.leadId };
        renderModal();
        return;
      }
      row.frozen = true;
      row.frozenAt = nowText();
      row.releasedAt = "—";
      quota.used += 1;
      quota.latest = row.frozenAt;
      state.modal = null;
      refresh();
      state.context.showToast(t("freezeSuccess"));
      return;
    }
    if (action === "confirm-release" && row) {
      const quota = currentQuota();
      if (!row.frozen) {
        state.modal = null;
        refresh();
        return;
      }
      row.frozen = false;
      row.frozenAt = "—";
      row.releasedAt = nowText();
      quota.used = Math.max(0, quota.used - 1);
      state.modal = null;
      refresh();
      state.context.showToast(t("releaseOwnSuccess"));
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-sales-action]");
    if (target) {
      event.preventDefault();
      handleAction(target.dataset.salesAction, target);
      return;
    }
    if (state.menuLeadId && !event.target.closest(".crm-menu")) {
      state.menuLeadId = null;
      renderPage();
    }
    if (event.target === overlay && state.modal) {
      state.modal = null;
      renderModal();
    }
  });

  document.addEventListener("change", (event) => {
    const filter = event.target.closest("[data-sales-filter]");
    if (!filter || filter.dataset.salesFilter === "query") return;
    state.filters[filter.dataset.salesFilter] = filter.value;
    state.menuLeadId = null;
    renderPage();
  });

  document.addEventListener("input", (event) => {
    const filter = event.target.closest("[data-sales-filter]");
    if (!filter || filter.dataset.salesFilter !== "query") return;
    state.filters.query = filter.value;
    state.menuLeadId = null;
    renderPage();
    const input = document.querySelector('[data-sales-filter="query"]');
    input?.focus();
    if (input) input.setSelectionRange(input.value.length, input.value.length);
  });

  window.addEventListener("scroll", () => {
    if (state.menuLeadId) {
      state.menuLeadId = null;
      renderPage();
    }
  }, true);

  window.addEventListener("resize", () => {
    if (state.menuLeadId) {
      state.menuLeadId = null;
      renderPage();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (state.modal) {
      state.modal = null;
      renderModal();
    } else if (state.menuLeadId) {
      state.menuLeadId = null;
      renderPage();
    }
  });

  window.SalesCenter = {
    render(context) {
      state.context = context;
      renderPage();
      renderModal();
    },
    closeOverlay() {
      state.modal = null;
      state.menuLeadId = null;
      renderModal();
    }
  };
})();
