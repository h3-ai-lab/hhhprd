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
    return state.context.locks.find((row) => row.cc === "Pim S." && row.line === "thailand");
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
    const prefix = {
      intent: "intent",
      stage: "stage",
      userStatus: "status"
    }[group];
    if (group === "firstCc" || group === "cc" || group === "line") return key === "thailand" ? t("lineThailand") : key;
    if (prefix === "intent") return t(`intent${key[0].toUpperCase()}${key.slice(1)}`);
    if (prefix === "stage") return t(`stage${key[0].toUpperCase()}${key.slice(1)}`);
    if (prefix === "status") {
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
    return values.map((value) => {
      const label = value === "all" ? valueLabel(group, value) : valueLabel(group, value);
      return `<option value="${esc(value)}" ${state.filters[group] === value ? "selected" : ""}>${esc(label)}</option>`;
    }).join("");
  }

  function actionCell(row) {
    if (row.stage === "paid") {
      return `<span class="sales-action-note">${esc(t("paidCannotFreeze"))}</span>`;
    }
    if (row.frozen) {
      return `<button class="row-action release" data-sales-action="open-release" data-id="${esc(row.leadId)}">${icon("lock")}${esc(t("releaseLead"))}</button>`;
    }
    return `<button class="row-action freeze" data-sales-action="open-freeze" data-id="${esc(row.leadId)}">${icon("lock")}${esc(t("freezeLead"))}</button>`;
  }

  function renderPage() {
    const rows = filteredRows();
    const quota = currentQuota();
    const remaining = Math.max(0, quota.quota - quota.used);
    const firstCcs = ["all", ...new Set(state.rows.map((row) => row.firstCc))];
    const ccs = ["all", ...new Set(state.rows.map((row) => row.cc))];
    content.innerHTML = `<section class="page-section sales-page" data-screen-label="Sales Center">
      <div class="page-intro">
        <div>
          <p class="eyebrow">${esc(t("salesEyebrow"))}</p>
          <h2>${esc(t("salesTitle"))}</h2>
          <p>${esc(t("salesDescription"))}</p>
        </div>
        <div class="intro-actions">
          <div class="sales-quota-pill">
            ${icon("shield")}
            <div>
              <span>${esc(t("salesQuota"))}</span>
              <strong>${quota.used} / ${quota.quota}</strong>
            </div>
            <small>${esc(t("quotaRemainingValue").replace("{remaining}", remaining))}</small>
          </div>
          <button class="btn primary" data-sales-action="export-sales">${icon("download")}${esc(t("salesExport"))}</button>
        </div>
      </div>

      <div class="panel sales-panel">
        <div class="panel-head">
          <div class="panel-title"><strong>${esc(t("salesTitle"))}</strong><span>${rows.length} / ${state.rows.length}</span></div>
          <span class="sales-freeze-summary">${icon("lock")}${esc(t("salesFrozen"))} ${state.rows.filter((row) => row.frozen).length}</span>
        </div>
        <div class="filter-row sales-filters">
          <div class="search-box">${icon("search")}<input value="${esc(state.filters.query)}" data-sales-filter="query" placeholder="${esc(t("searchSales"))}" aria-label="${esc(t("searchSales"))}"></div>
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
        ${rows.length ? `<div class="table-wrap sales-table-wrap"><table>
          <thead><tr>
            <th>${esc(t("userId"))}</th><th>${esc(t("student"))}</th><th>${esc(t("intent"))}</th><th>${esc(t("userStatus"))}</th><th>${esc(t("currentCc"))}</th><th>${esc(t("stage"))}</th><th>${esc(t("freezeStatus"))}</th><th>${esc(t("frozenAt"))}</th><th>${esc(t("releasedAt"))}</th><th>${esc(t("lastFollowUp"))}</th><th>${esc(t("operation"))}</th>
          </tr></thead>
          <tbody>${rows.map((row) => `<tr data-lead-id="${esc(row.leadId)}">
            <td class="mono">${esc(row.userId)}</td>
            <td><div class="cell-primary"><strong>${esc(row.name)}</strong><span class="mono">${esc(row.leadId)}</span></div></td>
            <td>${esc(valueLabel("intent", row.intent))}</td>
            <td>${esc(valueLabel("userStatus", row.userStatus))}</td>
            <td>${esc(row.cc)}</td>
            <td>${esc(valueLabel("stage", row.stage))}</td>
            <td>${row.frozen ? `<span class="freeze-badge frozen">${icon("lock")}${esc(t("frozen"))}</span>` : `<span class="freeze-badge unfrozen">${esc(t("unfrozen"))}</span>`}</td>
            <td>${esc(row.frozenAt)}</td>
            <td>${esc(row.releasedAt)}</td>
            <td>${esc(row.lastFollowUp)}</td>
            <td>${actionCell(row)}</td>
          </tr>`).join("")}</tbody>
        </table></div>` : `<div class="empty-state">${icon("search")}<strong>${esc(t("salesNoResults"))}</strong><button class="btn" data-sales-action="clear-filters">${esc(t("clearFilters"))}</button></div>`}
        <div class="pagination"><span>${rows.length} / ${state.rows.length}</span><span>${esc(t("freezeStatus"))}: ${esc(t("freezeOnly"))} / ${esc(t("unfrozenOnly"))}</span></div>
      </div>
    </section>`;
  }

  function modalShell(title, copy, body, footer) {
    return `<div class="modal sales-modal" role="dialog" aria-modal="true" aria-labelledby="sales-modal-title">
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
        `<button class="btn primary" data-sales-action="close">${esc(t("gotIt"))}</button>`
      );
      return;
    }
    if (modal.type === "freeze") {
      overlay.innerHTML = modalShell(
        t("freezeConfirmTitle"),
        `${row.name} · ${row.leadId}`,
        `<div class="confirm-summary">
          <div class="confirm-row"><span>${esc(t("student"))}</span><strong>${esc(row.name)}</strong></div>
          <div class="confirm-row"><span>${esc(t("leadId"))}</span><strong class="mono">${esc(row.leadId)}</strong></div>
          <div class="confirm-row"><span>${esc(t("currentCc"))}</span><strong>${esc(row.cc)}</strong></div>
          <div class="confirm-row"><span>${esc(t("freezeQuotaBefore"))}</span><strong>${quota.used} / ${quota.quota}</strong></div>
          <div class="confirm-row"><span>${esc(t("freezeQuotaAfter"))}</span><strong>${quota.used + 1} / ${quota.quota}</strong></div>
        </div>
        <div class="effect-note"><strong>${esc(t("freezeEffectLabel"))}</strong><p>${esc(t("freezeEffect"))}</p></div>`,
        `<button class="btn" data-sales-action="close">${esc(t("cancel"))}</button><button class="btn primary" data-sales-action="confirm-freeze" data-id="${esc(row.leadId)}">${esc(t("confirmFreeze"))}</button>`
      );
      return;
    }
    if (modal.type === "release") {
      overlay.innerHTML = modalShell(
        t("releaseConfirmTitle"),
        `${row.name} · ${row.leadId}`,
        `<div class="confirm-summary">
          <div class="confirm-row"><span>${esc(t("student"))}</span><strong>${esc(row.name)}</strong></div>
          <div class="confirm-row"><span>${esc(t("leadId"))}</span><strong class="mono">${esc(row.leadId)}</strong></div>
          <div class="confirm-row"><span>${esc(t("currentCc"))}</span><strong>${esc(row.cc)}</strong></div>
          <div class="confirm-row"><span>${esc(t("freezeQuotaBefore"))}</span><strong>${quota.used} / ${quota.quota}</strong></div>
          <div class="confirm-row"><span>${esc(t("freezeQuotaAfter"))}</span><strong>${Math.max(0, quota.used - 1)} / ${quota.quota}</strong></div>
        </div>
        <div class="effect-note is-warning"><strong>${esc(t("releaseEffectLabel"))}</strong><p>${esc(t("releaseEffect"))}</p></div>`,
        `<button class="btn" data-sales-action="close">${esc(t("cancel"))}</button><button class="btn danger" data-sales-action="confirm-release" data-id="${esc(row.leadId)}">${esc(t("confirmRelease"))}</button>`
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
    const headers = [t("userId"), t("student"), t("leadId"), t("businessLine"), t("intent"), t("userStatus"), t("currentCc"), t("stage"), t("freezeStatus"), t("frozenAt"), t("releasedAt"), t("lastFollowUp")];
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
    if (action === "close") {
      state.modal = null;
      renderModal();
      return;
    }
    if (action === "clear-filters") {
      state.filters = { query: "", line: "all", intent: "all", firstCc: "all", cc: "all", stage: "all", freeze: "all", userStatus: "all" };
      refresh();
      return;
    }
    if (action === "export-sales") {
      exportSales();
      return;
    }
    if (action === "open-freeze" && row) {
      const quota = currentQuota();
      state.modal = { type: !row.frozen && quota.used >= quota.quota ? "quota-full" : "freeze", id: row.leadId };
      renderModal();
      return;
    }
    if (action === "open-release" && row) {
      state.modal = { type: "release", id: row.leadId };
      renderModal();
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
    if (event.target === overlay && state.modal) {
      state.modal = null;
      renderModal();
    }
  });

  document.addEventListener("change", (event) => {
    const filter = event.target.closest("[data-sales-filter]");
    if (!filter || filter.dataset.salesFilter === "query") return;
    state.filters[filter.dataset.salesFilter] = filter.value;
    renderPage();
  });

  document.addEventListener("input", (event) => {
    const filter = event.target.closest("[data-sales-filter]");
    if (!filter || filter.dataset.salesFilter !== "query") return;
    state.filters.query = filter.value;
    renderPage();
    const input = document.querySelector('[data-sales-filter="query"]');
    input?.focus();
    if (input) input.setSelectionRange(input.value.length, input.value.length);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.modal) {
      state.modal = null;
      renderModal();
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
      renderModal();
    },
    refresh() {
      if (state.context) refresh();
    }
  };
})();
