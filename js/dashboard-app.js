/* ==========================================================================
   AgriConnect — Reactive Multi-Role Dashboard Engine (All 10 Dashboards)
   Drives Overview, Charts, Pending Actions, Activity Feed, Full CRUD Tables,
   Search/Filter/Sort, CSV Export, Notifications, Profile & Role Switching.
   ========================================================================== */

(() => {
  "use strict";

  const auth = window.AgriAuth;
  const store = window.AgriStore;
  const t = (k, fallback) => (window.AgriI18n ? window.AgriI18n.t(k, fallback) : fallback || k);
  const lbl = (text) => (window.AgriI18n?.label ? window.AgriI18n.label(text) : text);

  let currentProfile = null;
  let activeView = "overview"; // "overview" | "settings" | moduleId
  let searchQuery = "";
  let statusFilter = "ALL";
  let sortAsc = true;
  let editingContext = null; // { moduleId, recordId }
  let deletingContext = null; // { moduleId, recordId }
  let trendChart = null;
  let statusChart = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const esc = (v) => auth.escapeHtml(v ?? "");

  function statusClass(val) {
    const s = String(val || "").toLowerCase();
    if (["completed", "harvested", "sold", "paid", "received", "approved", "active", "present", "available", "resolved", "published", "delivered", "arrived", "operational", "normal", "in stock", "answered", "accepted", "confirmed"].includes(s)) {
      return "status-green";
    }
    if (["pending", "requested", "open", "eligible", "scheduled", "half day", "countered", "monitor", "low stock", "medium", "seasonal", "follow-up", "draft", "negotiating", "shortlisted", "applied"].includes(s)) {
      return "status-amber";
    }
    if (["growing", "in progress", "in transit", "dispatched", "on trip", "rented", "in use", "booked", "in service", "offer received", "responded", "replied", "sent", "reserved", "sown", "planned", "reviewed", "ready"].includes(s)) {
      return "status-blue";
    }
    if (["rejected", "cancelled", "declined", "absent", "critical", "out of stock", "high", "expired"].includes(s)) {
      return "status-red";
    }
    return "status-slate";
  }

  function formatCell(val, type) {
    if (val === undefined || val === null || val === "") return `<span class="text-muted">—</span>`;
    if (type === "currency") {
      const n = Number(val) || 0;
      return `<strong>₹${n.toLocaleString("en-IN")}</strong>`;
    }
    if (type === "date") {
      return esc(val);
    }
    if (type === "status") {
      return `<span class="ac-status-pill ${statusClass(val)}">${esc(lbl(val))}</span>`;
    }
    return esc(val);
  }

  function showToast(msg, tone = "success") {
    const wrap = document.getElementById("toastContainer");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = `toast align-items-center text-bg-${tone === "danger" ? "danger" : tone === "info" ? "dark" : "success"} border-0 show rounded-4 shadow`;
    el.setAttribute("role", "status");
    el.innerHTML = `
      <div class="d-flex">
        <div class="toast-body small fw-medium">${esc(msg)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" aria-label="Close"></button>
      </div>
    `;
    el.querySelector(".btn-close").addEventListener("click", () => el.remove());
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  function getActiveRole() {
    if (!currentProfile) return "farmer";
    return store.getConfig(currentProfile.role) ? currentProfile.role : "farmer";
  }

  function destroyCharts() {
    if (trendChart) { trendChart.destroy(); trendChart = null; }
    if (statusChart) { statusChart.destroy(); statusChart = null; }
  }

  /* ------------------------------------------------------------------------
     Sidebar & Topbar Rendering
     ------------------------------------------------------------------------ */
  function renderChrome() {
    const role = getActiveRole();
    const meta = auth.getRoleMeta(role);
    const cfg = store.getConfig(role);
    const roleLabel =
      role === "other" && currentProfile.customRole
        ? currentProfile.customRole
        : t(`role_${role}`, meta.label);

    document.getElementById("sidebarRoleIcon").className = `bi ${meta.icon}`;
    document.getElementById("sidebarRoleName").textContent = roleLabel;
    document.getElementById("sidebarRoleCode").textContent = cfg.code;

    document.getElementById("userAvatar").textContent = auth.getInitials(currentProfile.fullName);
    document.getElementById("topbarUserName").textContent = currentProfile.fullName || "Member";
    document.getElementById("topbarUserRole").textContent = roleLabel;

    // Build sidebar nav items
    const navList = document.getElementById("dashNavList");
    const moduleEntries = Object.entries(cfg.modules);
    navList.innerHTML = `
      <li>
        <button type="button" class="ac-dash-nav-item ${activeView === "overview" ? "active" : ""}" data-view="overview">
          <span><i class="bi bi-grid-1x2-fill me-2"></i> ${esc(t("dash_overview", "Overview"))}</span>
        </button>
      </li>
      <li class="ac-dash-section-label">${esc(t("dash_modules", "Workspace Modules"))}</li>
      ${moduleEntries
        .map(([modId, modCfg]) => {
          const count = store.list(role, modId).length;
          return `
            <li>
              <button type="button" class="ac-dash-nav-item ${activeView === modId ? "active" : ""}" data-view="${modId}">
                <span><i class="bi ${modCfg.icon} me-2"></i> ${esc(lbl(modCfg.label))}</span>
                <span class="ac-dash-count">${count}</span>
              </button>
            </li>
          `;
        })
        .join("")}
      <li class="ac-dash-section-label">${esc(t("dash_account", "Account"))}</li>
      <li>
        <button type="button" class="ac-dash-nav-item ${activeView === "settings" ? "active" : ""}" data-view="settings">
          <span><i class="bi bi-person-gear me-2"></i> ${esc(t("dash_settings", "Profile & Settings"))}</span>
        </button>
      </li>
    `;

    navList.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSidebar();
        navigate(btn.dataset.view);
      });
    });

    renderNotifications();
  }

  function renderNotifications() {
    const role = getActiveRole();
    const list = store.getNotifications(role);
    const unread = list.filter((n) => !n.read).length;

    const dot = document.getElementById("notifBadge");
    if (unread > 0) {
      dot.textContent = unread > 9 ? "9+" : String(unread);
      dot.classList.remove("d-none");
    } else {
      dot.classList.add("d-none");
    }

    const menuBody = document.getElementById("notifList");
    if (!list.length) {
      menuBody.innerHTML = `<div class="p-3 small text-muted text-center">No notifications yet.</div>`;
      return;
    }

    menuBody.innerHTML = list
      .slice(0, 8)
      .map(
        (n) => `
          <div class="ac-notif-item ${n.read ? "" : "unread"}">
            <div class="d-flex justify-content-between gap-2 mb-1">
              <strong class="text-dark" style="font-size:0.82rem;">${esc(n.title)}</strong>
              <span class="text-muted flex-shrink-0" style="font-size:0.7rem;">${esc(n.time)}</span>
            </div>
            <div class="text-muted" style="font-size:0.77rem;">${esc(n.body)}</div>
          </div>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Navigation Switcher
     ------------------------------------------------------------------------ */
  function navigate(view) {
    activeView = view;
    searchQuery = "";
    statusFilter = "ALL";
    sortAsc = true;
    destroyCharts();
    renderChrome();

    const cfg = store.getConfig(getActiveRole());
    const meta = auth.getRoleMeta(getActiveRole());
    const topTitle = document.getElementById("topbarTitle");
    const topSub = document.getElementById("topbarModeText");

    if (view === "overview") {
      topTitle.textContent = lbl(meta.dashboardTitle);
      topSub.textContent = lbl(meta.dashboardSubtitle);
      renderOverview();
    } else if (view === "settings") {
      topTitle.textContent = t("dash_settings", "Profile & Settings");
      topSub.textContent = t("dash_profile_details", "Manage your account details.");
      renderSettings();
    } else if (cfg.modules[view]) {
      topTitle.textContent = lbl(cfg.modules[view].label);
      topSub.textContent = lbl(cfg.modules[view].description);
      renderModuleTable(view);
    } else {
      activeView = "overview";
      renderOverview();
    }
  }

  /* ------------------------------------------------------------------------
     View 1: Overview (Hero + KPIs + Charts + Pending Actions + Activity Feed)
     ------------------------------------------------------------------------ */
  function renderOverview() {
    const role = getActiveRole();
    const meta = auth.getRoleMeta(role);
    const cfg = store.getConfig(role);
    const firstName = (currentProfile.fullName || "Member").split(" ")[0];
    const firstModId = Object.keys(cfg.modules)[0];
    const pendingItems = store.getPendingActions(role, 6);
    const activities = store.getActivities(role).slice(0, 6);
    const isVerified = Boolean(currentProfile.emailVerified || currentProfile.mobileVerified);

    const container = document.getElementById("viewContainer");
    container.innerHTML = `
      <!-- Hero Card -->
      <section class="ac-dash-hero mb-4">
        <div class="row align-items-center g-3 position-relative">
          <div class="col-lg-8">
            <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 small fw-semibold"
                 style="background: rgba(255,255,255,0.14); color: #F0B85B;">
              <i class="bi ${meta.icon}"></i>
              <span>${esc(t(`role_${role}`, meta.label))} · ${esc(cfg.code)}</span>
            </div>
            <h1>${esc(t("dash_welcome", "Welcome back"))}, ${esc(firstName)}!</h1>
            <p class="text-white-50 mb-0">${esc(lbl(meta.dashboardSubtitle))}</p>
          </div>
          <div class="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2">
            <button type="button" class="btn-ac-gold btn-ac-sm" id="heroAddBtn">
              <i class="bi bi-plus-circle-fill"></i> ${esc(t("dash_add", "Add"))} ${esc(lbl(cfg.modules[firstModId].singular))}
            </button>
          </div>
        </div>
      </section>

      <!-- Live KPI Cards -->
      <section class="row g-3 mb-4">
        ${cfg.kpis
          .map(
            (k) => `
              <div class="col-6 col-xl-3">
                <div class="ac-kpi-card ac-kpi-link" data-jump-mod="${k.module}">
                  <div class="d-flex justify-content-between align-items-start">
                    <div class="ac-kpi-icon icon-${k.tone}">
                      <i class="bi ${k.icon}"></i>
                    </div>
                    <i class="bi bi-arrow-up-right text-muted small"></i>
                  </div>
                  <div class="ac-kpi-value">${esc(store.computeKpi(role, k))}</div>
                  <div class="fw-semibold small text-dark">${esc(lbl(k.label))}</div>
                  <div class="text-muted" style="font-size:0.74rem;">${esc(lbl(k.filterNote))}</div>
                </div>
              </div>
            `
          )
          .join("")}
      </section>

      <!-- Charts Row -->
      <section class="row g-4 mb-4">
        <div class="col-lg-8">
          <div class="ac-dash-panel">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="h6 fw-bold mb-0">${esc(t("dash_live_chart_title", "Workspace Modules — Live Record Counts"))}</h2>
              <span class="badge rounded-pill bg-success-subtle text-success small">${esc(t("dash_live_realtime", "Live Summary"))}</span>
            </div>
            <div class="ac-chart-box" id="trendChartWrap">
              <canvas id="trendChartCanvas"></canvas>
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="ac-dash-panel">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="h6 fw-bold mb-0">${esc(lbl(cfg.chartSecondaryTitle))}</h2>
              <span class="small text-muted">${esc(lbl(cfg.modules[cfg.statusChartModule]?.label || ""))}</span>
            </div>
            <div class="ac-chart-box" id="statusChartWrap">
              <canvas id="statusChartCanvas"></canvas>
            </div>
          </div>
        </div>
      </section>

      <!-- Pending Requests & Recent Activities -->
      <section class="row g-4">
        <div class="col-lg-7">
          <div class="ac-dash-panel">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h2 class="h6 fw-bold mb-0">${esc(t("dash_pending_title", "Pending Requests & Actions"))}</h2>
                <div class="small text-muted">${pendingItems.length} item(s)</div>
              </div>
            </div>
            <div class="d-grid gap-2" id="pendingActionsList">
              ${
                pendingItems.length
                  ? pendingItems
                      .map(
                        (item) => `
                          <div class="ac-pending-item">
                            <div class="d-flex align-items-center gap-3 min-w-0">
                              <div class="ac-activity-icon icon-amber">
                                <i class="bi ${item.moduleIcon}"></i>
                              </div>
                              <div class="min-w-0">
                                <div class="fw-semibold small text-dark text-truncate">${esc(item.title)}</div>
                                <div class="text-muted d-flex align-items-center gap-2 flex-wrap" style="font-size:0.75rem;">
                                  <span>${esc(lbl(item.moduleLabel))}</span>
                                  <span class="ac-status-pill ${statusClass(item.status)}" style="font-size:0.68rem;padding:0.15rem 0.5rem;">${esc(lbl(item.status))}</span>
                                </div>
                              </div>
                            </div>
                            <div class="d-flex align-items-center gap-1 flex-shrink-0">
                              ${
                                item.quickAction
                                  ? `<button type="button" class="ac-act-quick" data-pending-mod="${item.moduleId}" data-pending-id="${item.recordId}" data-pending-status="${esc(item.quickAction.targetStatus)}">
                                      <i class="bi ${item.quickAction.icon}"></i> ${esc(item.quickAction.label)}
                                    </button>`
                                  : ""
                              }
                              <button type="button" class="ac-act-btn" title="Open module" data-jump-mod="${item.moduleId}">
                                <i class="bi bi-arrow-right"></i>
                              </button>
                            </div>
                          </div>
                        `
                      )
                      .join("")
                  : `<div class="text-center py-4 text-muted small">
                      <i class="bi bi-check2-circle fs-3 text-emerald d-block mb-2"></i>
                      ${esc(t("dash_all_caught_up", "No pending requests yet. Add records inside any module to track real-time work."))}
                    </div>`
              }
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="ac-dash-panel">
            <h2 class="h6 fw-bold mb-3">${esc(t("dash_recent_title", "Recent Activities"))}</h2>
            <div id="activityFeed">
              ${
                activities.length
                  ? activities
                      .map(
                        (a) => `
                          <div class="ac-activity-item">
                            <div class="ac-activity-icon icon-${a.tone || "emerald"}">
                              <i class="bi ${a.icon || "bi-dot"}"></i>
                            </div>
                            <div class="flex-grow-1 min-w-0">
                              <div class="small text-dark">${esc(a.text)}</div>
                              <div class="text-muted" style="font-size:0.72rem;">${esc(a.time)}</div>
                            </div>
                          </div>
                        `
                      )
                      .join("")
                  : `<div class="text-center py-4 text-muted small">
                      <i class="bi bi-clock-history fs-3 opacity-50 d-block mb-2"></i>
                      No activity recorded yet.
                    </div>`
              }
            </div>
          </div>
        </div>
      </section>
    `;

    // Bind events
    document.getElementById("heroAddBtn").addEventListener("click", () => openFormModal(firstModId, null));

    container.querySelectorAll("[data-jump-mod]").forEach((el) => {
      el.addEventListener("click", () => navigate(el.dataset.jumpMod));
    });

    container.querySelectorAll("[data-pending-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modId = btn.dataset.pendingMod;
        const recId = btn.dataset.pendingId;
        const nextStatus = btn.dataset.pendingStatus;
        const sField = cfg.modules[modId].statusField || "status";
        store.update(
          role,
          modId,
          recId,
          { [sField]: nextStatus },
          `Moved item in ${cfg.modules[modId].label} to "${nextStatus}"`
        );
        showToast(`Status updated to ${nextStatus}`);
        renderChrome();
        renderOverview();
      });
    });

    renderCharts(role, cfg);
  }

  function renderCharts(role, cfg) {
    if (typeof window.Chart !== "function") return;
    destroyCharts();

    const summary = store.getLiveModuleSummary(role);
    const trendWrap = document.getElementById("trendChartWrap");
    if (trendWrap) {
      if (summary.totalRecords === 0) {
        trendWrap.innerHTML = `
          <div class="h-100 d-flex flex-column align-items-center justify-content-center text-center text-muted small p-3">
            <i class="bi bi-bar-chart-line fs-1 opacity-50 mb-2"></i>
            <div>${esc(t("dash_no_data_chart", "No data yet — add records to view live analytics."))}</div>
          </div>
        `;
      } else {
        const trendCtx = document.getElementById("trendChartCanvas");
        if (trendCtx) {
          trendChart = new window.Chart(trendCtx, {
            type: "bar",
            data: {
              labels: summary.labels.map((l) => lbl(l)),
              datasets: [
                {
                  label: t("dash_total_records", "Total Records"),
                  data: summary.counts,
                  backgroundColor: "rgba(27, 107, 74, 0.85)",
                  borderColor: "#0f3d2e",
                  borderWidth: 1.5,
                  borderRadius: 8,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: { stepSize: 1, font: { family: "Poppins", size: 11 } },
                  grid: { color: "rgba(15,61,46,0.06)" },
                },
                x: { grid: { display: false }, ticks: { font: { family: "Poppins", size: 11 } } },
              },
            },
          });
        }
      }
    }

    const statusWrap = document.getElementById("statusChartWrap");
    if (statusWrap) {
      const bd = store.getStatusBreakdown(role, cfg.statusChartModule);
      if (!bd.hasData) {
        statusWrap.innerHTML = `
          <div class="h-100 d-flex flex-column align-items-center justify-content-center text-center text-muted small p-3">
            <i class="bi bi-pie-chart fs-1 opacity-50 mb-2"></i>
            <div>${esc(t("dash_no_data_chart", "No data yet — add records to view live analytics."))}</div>
          </div>
        `;
      } else {
        const statusCtx = document.getElementById("statusChartCanvas");
        if (statusCtx) {
          statusChart = new window.Chart(statusCtx, {
            type: "doughnut",
            data: {
              labels: bd.labels.map((l) => lbl(l)),
              datasets: [
                {
                  data: bd.counts,
                  backgroundColor: ["#1b6b4a", "#e09f3e", "#176972", "#295287", "#7c9b42", "#c0392b"],
                  borderWidth: 2,
                  borderColor: "#ffffff",
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              cutout: "66%",
              plugins: {
                legend: { position: "bottom", labels: { boxWidth: 11, font: { family: "Poppins", size: 11 } } },
              },
            },
          });
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     View 2: Full CRUD Data Table Module
     ------------------------------------------------------------------------ */
  function renderModuleTable(moduleId) {
    const role = getActiveRole();
    const cfg = store.getConfig(role);
    const modCfg = cfg.modules[moduleId];
    const allRows = store.list(role, moduleId);
    const sField = modCfg.statusField || "status";

    // Filter + Search + Sort
    const q = searchQuery.trim().toLowerCase();
    let rows = allRows.filter((row) => {
      if (statusFilter !== "ALL" && row[sField] !== statusFilter) return false;
      if (!q) return true;
      return Object.values(row).some((val) => String(val ?? "").toLowerCase().includes(q));
    });

    const pKey = modCfg.primaryField;
    rows.sort((a, b) => {
      const av = String(a[pKey] ?? "").toLowerCase();
      const bv = String(b[pKey] ?? "").toLowerCase();
      return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
    });

    // Module summary strip stats
    const totalCount = allRows.length;
    const pendingCount = allRows.filter((r) => store.PENDING_STATUSES.has(r[sField])).length;
    const doneCount = totalCount - pendingCount;
    const currencyCol = modCfg.columns.find((c) => c.type === "currency");
    const totalValue = currencyCol
      ? allRows.reduce((sum, r) => sum + (Number(r[currencyCol.key]) || 0), 0)
      : null;

    const container = document.getElementById("viewContainer");
    container.innerHTML = `
      <!-- Mini KPI Strip -->
      <div class="row g-3 mb-4">
        <div class="col-6 col-md-3">
          <div class="ac-mini-stat">
            <div class="ac-mini-stat-label">${esc(t("dash_total_records", "Total Records"))}</div>
            <div class="ac-mini-stat-val">${totalCount}</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="ac-mini-stat">
            <div class="ac-mini-stat-label">${esc(t("dash_pending_open", "Pending / Open"))}</div>
            <div class="ac-mini-stat-val text-warning">${pendingCount}</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="ac-mini-stat">
            <div class="ac-mini-stat-label">${esc(t("dash_active_done", "Active / Done"))}</div>
            <div class="ac-mini-stat-val text-emerald">${doneCount}</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="ac-mini-stat">
            <div class="ac-mini-stat-label">${currencyCol ? `Total ${esc(currencyCol.label)}` : esc(t("dash_visible_rows", "Visible Rows"))}</div>
            <div class="ac-mini-stat-val">${currencyCol ? `₹${totalValue.toLocaleString("en-IN")}` : rows.length}</div>
          </div>
        </div>
      </div>

      <!-- Data Table Card -->
      <div class="ac-table-card">
        <div class="ac-table-toolbar">
          <div class="d-flex flex-wrap align-items-center gap-2 flex-grow-1">
            <div class="ac-input-icon-wrap" style="min-width:220px;max-width:300px;flex:1;">
              <i class="bi bi-search"></i>
              <input type="text" id="modSearchInput" class="form-control form-control-sm ac-form-control py-2"
                     placeholder="${esc(t("dash_search_placeholder", "Search records..."))}" value="${esc(searchQuery)}">
            </div>

            <select id="modStatusFilter" class="form-select form-select-sm ac-form-control py-2" style="width:auto;min-width:145px;">
              <option value="ALL" ${statusFilter === "ALL" ? "selected" : ""}>${esc(t("dash_all_statuses", "All Statuses"))}</option>
              ${(modCfg.statusOptions || [])
                .map((s) => `<option value="${esc(s)}" ${statusFilter === s ? "selected" : ""}>${esc(lbl(s))}</option>`)
                .join("")}
            </select>

            <button type="button" id="modSortBtn" class="btn btn-sm btn-light border rounded-pill px-3 py-2" title="Toggle sort order">
              <i class="bi bi-sort-alpha-${sortAsc ? "down" : "up"}"></i> ${esc(t("dash_sort", "Sort"))}
            </button>
          </div>

          <div class="d-flex align-items-center gap-2">
            <button type="button" id="modExportBtn" class="btn-ac-secondary btn-ac-sm">
              <i class="bi bi-download"></i> ${esc(t("dash_csv", "CSV"))}
            </button>
            <button type="button" id="modAddBtn" class="btn-ac-primary btn-ac-sm">
              <i class="bi bi-plus-lg"></i> ${esc(t("dash_add", "Add"))} ${esc(lbl(modCfg.singular))}
            </button>
          </div>
        </div>

        <div class="table-responsive">
          <table class="table ac-data-table align-middle">
            <thead>
              <tr>
                ${modCfg.columns.map((col) => `<th>${esc(lbl(col.label))}</th>`).join("")}
                <th class="text-end">${esc(lbl("Actions"))}</th>
              </tr>
            </thead>
            <tbody>
              ${
                rows.length
                  ? rows
                      .map((row) => {
                        const qa =
                          modCfg.quickAction && modCfg.quickAction.from.includes(row[sField])
                            ? modCfg.quickAction
                            : null;
                        return `
                          <tr>
                            ${modCfg.columns
                              .map((col) => `<td>${formatCell(row[col.key], col.type)}</td>`)
                              .join("")}
                            <td>
                              <div class="ac-row-actions">
                                ${
                                  qa
                                    ? `<button type="button" class="ac-act-quick" data-row-quick="${row.id}" data-target-status="${esc(qa.targetStatus)}">
                                        <i class="bi ${qa.icon}"></i> ${esc(lbl(qa.label))}
                                      </button>`
                                    : ""
                                }
                                <button type="button" class="ac-act-btn" title="View" data-row-view="${row.id}">
                                  <i class="bi bi-eye"></i>
                                </button>
                                <button type="button" class="ac-act-btn" title="Edit" data-row-edit="${row.id}">
                                  <i class="bi bi-pencil"></i>
                                </button>
                                <button type="button" class="ac-act-btn danger" title="Delete" data-row-del="${row.id}">
                                  <i class="bi bi-trash3"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        `;
                      })
                      .join("")
                  : `<tr>
                      <td colspan="${modCfg.columns.length + 1}" class="text-center py-5 text-muted">
                        <i class="bi bi-inbox fs-2 d-block mb-2 opacity-50"></i>
                        ${esc(t("dash_no_records", "No records yet. Click Add to create your first real entry."))}
                        ${
                          searchQuery || statusFilter !== "ALL"
                            ? `<div class="mt-2"><button type="button" id="clearFiltersBtn" class="btn btn-sm btn-outline-success rounded-pill">${esc(t("dash_clear_filters", "Clear Filters"))}</button></div>`
                            : `<div class="mt-2"><button type="button" id="emptyAddBtn" class="btn btn-sm btn-success rounded-pill">${esc(t("dash_add", "Add"))} ${esc(modCfg.singular)}</button></div>`
                        }
                      </td>
                    </tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Bind toolbar events
    const searchEl = document.getElementById("modSearchInput");
    searchEl.addEventListener("input", () => {
      searchQuery = searchEl.value;
      const pos = searchEl.selectionStart;
      renderModuleTable(moduleId);
      const ref = document.getElementById("modSearchInput");
      if (ref) { ref.focus(); ref.setSelectionRange(pos, pos); }
    });

    document.getElementById("modStatusFilter").addEventListener("change", (e) => {
      statusFilter = e.target.value;
      renderModuleTable(moduleId);
    });

    document.getElementById("modSortBtn").addEventListener("click", () => {
      sortAsc = !sortAsc;
      renderModuleTable(moduleId);
    });

    document.getElementById("modAddBtn").addEventListener("click", () => openFormModal(moduleId, null));
    document.getElementById("modExportBtn").addEventListener("click", () => {
      const ok = store.exportCsv(role, moduleId);
      showToast(ok ? `Exported ${modCfg.label} CSV file.` : "No records to export.", ok ? "success" : "info");
    });

    const clearBtn = document.getElementById("clearFiltersBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        statusFilter = "ALL";
        renderModuleTable(moduleId);
      });
    }
    const emptyAdd = document.getElementById("emptyAddBtn");
    if (emptyAdd) emptyAdd.addEventListener("click", () => openFormModal(moduleId, null));

    // Bind row action buttons
    container.querySelectorAll("[data-row-quick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextStatus = btn.dataset.targetStatus;
        store.update(role, moduleId, btn.dataset.rowQuick, { [sField]: nextStatus });
        showToast(`Updated status to "${nextStatus}".`);
        renderChrome();
        renderModuleTable(moduleId);
      });
    });

    container.querySelectorAll("[data-row-view]").forEach((btn) => {
      btn.addEventListener("click", () => openViewModal(moduleId, btn.dataset.rowView));
    });

    container.querySelectorAll("[data-row-edit]").forEach((btn) => {
      btn.addEventListener("click", () => openFormModal(moduleId, btn.dataset.rowEdit));
    });

    container.querySelectorAll("[data-row-del]").forEach((btn) => {
      btn.addEventListener("click", () => openDeleteModal(moduleId, btn.dataset.rowDel));
    });
  }

  /* ------------------------------------------------------------------------
     View 3: Profile, Role Switcher (all 10 dashboards) & Account Settings
     ------------------------------------------------------------------------ */
  function renderSettings() {
    const role = getActiveRole();
    const roleOrder = [
      "farmer",
      "labour",
      "equipment_owner",
      "buyer",
      "waste_buyer",
      "supplier",
      "transporter",
      "village_coordinator",
      "expert",
      "cooperative",
    ];
    const container = document.getElementById("viewContainer");
    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-7">
          <div class="ac-dash-panel">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="h5 fw-bold mb-0">${esc(t("dash_profile_details", "Profile Details"))}</h2>
              <span class="badge rounded-pill bg-success-subtle text-success">Active</span>
            </div>

            <form id="settingsProfileForm" novalidate>
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label ac-form-label" for="setFullName">Full Name *</label>
                  <input type="text" id="setFullName" class="form-control ac-form-control" value="${esc(currentProfile.fullName)}" required minlength="2">
                </div>
                <div class="col-md-6">
                  <label class="form-label ac-form-label" for="setMobile">Mobile Number</label>
                  <input type="tel" id="setMobile" class="form-control ac-form-control" value="${esc(currentProfile.mobile)}">
                </div>
                <div class="col-md-6">
                  <label class="form-label ac-form-label">Email Address</label>
                  <input type="email" class="form-control ac-form-control" value="${esc(currentProfile.email)}" disabled>
                </div>
                <div class="col-md-6">
                  <label class="form-label ac-form-label" for="setLang">Preferred Language</label>
                  <select id="setLang" class="form-select ac-form-control">
                    ${["English", "Hindi", "Marathi"]
                      .map((l) => `<option value="${l}" ${currentProfile.language === l ? "selected" : ""}>${l}</option>`)
                      .join("")}
                  </select>
                </div>
                <div class="col-12">
                  <label class="form-label ac-form-label" for="setLocation">Village / City &amp; District</label>
                  <input type="text" id="setLocation" class="form-control ac-form-control" value="${esc(currentProfile.location)}">
                </div>
                <div class="col-12">
                  <label class="form-label ac-form-label" for="setRoleDetails">Role-Specific Details</label>
                  <input type="text" id="setRoleDetails" class="form-control ac-form-control" value="${esc(currentProfile.roleDetails)}">
                </div>
                <div class="col-12 d-flex flex-wrap gap-2 pt-2">
                  <button type="submit" class="btn-ac-primary">${esc(t("dash_save_profile", "Save Profile Changes"))} <i class="bi bi-check2-circle"></i></button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="ac-dash-panel mb-4">
            <h2 class="h6 fw-bold mb-2">${esc(t("dash_account", "Account"))} — ${esc(t(`role_${role}`, auth.getRoleMeta(role).label))}</h2>
            <p class="small text-muted mb-3">
              ${
                window.AgriI18n?.getLang() === "mr"
                  ? "हे खाते फक्त तुमच्या सध्याच्या भूमिकेसाठी राखीव आहे. दुसऱ्या भूमिकेच्या डॅशबोर्डसाठी कृपया लॉगआउट करून त्या भूमिकेच्या खात्याने लॉगिन करा."
                  : window.AgriI18n?.getLang() === "hi"
                  ? "यह डैशबोर्ड केवल आपकी वर्तमान भूमिका के लिए है। किसी अन्य भूमिका के डैशबोर्ड के लिए कृपया लॉगआउट करके उस खाते से लॉगिन करें।"
                  : "This workspace is locked to your signed-in role. To access a different role dashboard, log out and sign in with that role's account."
              }
            </p>
            <button type="button" class="btn-ac-logout" data-logout-trigger>
              <i class="bi bi-box-arrow-right"></i> ${esc(t("nav_logout", "Logout"))}
            </button>
          </div>

          <div class="ac-dash-panel">
            <h2 class="h6 fw-bold mb-2">${esc(t("dash_data_controls", "Workspace Data Controls"))}</h2>
            <p class="small text-muted mb-3">
              Manage your workspace entries below. Clearing permanently removes all records
              saved in your current dashboard.
            </p>
            <button type="button" id="resetRoleDataBtn" class="btn btn-sm btn-outline-danger rounded-pill px-3 fw-semibold">
              <i class="bi bi-trash3 me-1"></i> ${esc(t("dash_clear_data", "Clear This Role's Data"))}
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("settingsProfileForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("setFullName").value.trim();
      if (name.length < 2) {
        showToast("Please enter a valid full name.", "danger");
        return;
      }
      const res = await auth.updateProfile({
        ...currentProfile,
        fullName: name,
        mobile: document.getElementById("setMobile").value.trim(),
        language: document.getElementById("setLang").value,
        location: document.getElementById("setLocation").value.trim(),
        roleDetails: document.getElementById("setRoleDetails").value.trim(),
      });
      if (!res.ok) {
        showToast(res.error, "danger");
        return;
      }
      currentProfile = res.profile;
      renderChrome();
      showToast("Profile details saved!");
    });

    container.querySelectorAll("[data-logout-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSidebar();
        logoutModal.show();
      });
    });

    document.getElementById("resetRoleDataBtn").addEventListener("click", () => {
      store.clearRoleData(role);
      showToast("All records cleared for this role.");
      renderChrome();
      renderSettings();
    });
  }

  /* ------------------------------------------------------------------------
     Dynamic Modals: Add/Edit, View, Delete
     ------------------------------------------------------------------------ */
  const recordModalEl = document.getElementById("recordModal");
  const recordModal = new bootstrap.Modal(recordModalEl);
  const viewModal = new bootstrap.Modal(document.getElementById("viewRecordModal"));
  const deleteModal = new bootstrap.Modal(document.getElementById("deleteRecordModal"));
  const logoutModal = new bootstrap.Modal(document.getElementById("logoutConfirmModal"));

  function openFormModal(moduleId, recordId) {
    const role = getActiveRole();
    const modCfg = store.getConfig(role).modules[moduleId];
    const existing = recordId ? store.getById(role, moduleId, recordId) : null;
    editingContext = { moduleId, recordId };

    document.getElementById("recordModalTitle").textContent = existing
      ? `${t("dash_edit", "Edit")} ${lbl(modCfg.singular)}`
      : `${t("dash_add", "Add")} ${lbl(modCfg.singular)}`;
    document.getElementById("recordModalSubtitle").textContent = lbl(modCfg.label);

    const fieldsHtml = modCfg.fields
      .map((f) => {
        const val = existing ? existing[f.key] ?? "" : f.type === "date" ? new Date().toISOString().slice(0, 10) : "";
        const req = f.required ? "required" : "";
        const colClass = f.type === "textarea" ? "col-12" : "col-md-6";

        let control = "";
        if (f.type === "select") {
          control = `
            <select id="fld_${f.key}" name="${f.key}" class="form-select ac-form-control" ${req}>
              ${(f.options || [])
                .map((opt) => `<option value="${esc(opt)}" ${val === opt ? "selected" : ""}>${esc(opt)}</option>`)
                .join("")}
            </select>
          `;
        } else if (f.type === "textarea") {
          control = `<textarea id="fld_${f.key}" name="${f.key}" class="form-control ac-form-control" rows="3" placeholder="${esc(f.placeholder || "")}" ${req}>${esc(val)}</textarea>`;
        } else {
          const inputType = f.type === "currency" ? "number" : f.type;
          const stepAttr = f.step ? `step="${f.step}"` : f.type === "number" || f.type === "currency" ? 'step="any"' : "";
          control = `<input type="${inputType}" id="fld_${f.key}" name="${f.key}" class="form-control ac-form-control" value="${esc(val)}" placeholder="${esc(f.placeholder || "")}" ${stepAttr} ${req}>`;
        }

        return `
          <div class="${colClass}">
            <label for="fld_${f.key}" class="form-label ac-form-label">${esc(lbl(f.label))} ${f.required ? "*" : ""}</label>
            ${control}
          </div>
        `;
      })
      .join("");

    document.getElementById("recordFormFields").innerHTML = fieldsHtml;
    document.getElementById("recordForm").classList.remove("was-validated");
    recordModal.show();
  }

  document.getElementById("recordForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    if (!editingContext) return;
    const role = getActiveRole();
    const { moduleId, recordId } = editingContext;
    const modCfg = store.getConfig(role).modules[moduleId];
    const data = {};

    modCfg.fields.forEach((f) => {
      const el = document.getElementById(`fld_${f.key}`);
      if (!el) return;
      data[f.key] = f.type === "number" || f.type === "currency" ? Number(el.value) || 0 : el.value.trim();
    });

    if (recordId) {
      store.update(role, moduleId, recordId, data);
      showToast(`${modCfg.singular} updated.`);
    } else {
      store.add(role, moduleId, data);
      showToast(`${modCfg.singular} added to ${modCfg.label}!`);
    }

    recordModal.hide();
    renderChrome();
    if (activeView === "overview") renderOverview();
    else renderModuleTable(moduleId);
  });

  // Safety note: when user clicks Clear Filters or Logout, keep translations applied
  function openViewModal(moduleId, recordId) {
    const role = getActiveRole();
    const modCfg = store.getConfig(role).modules[moduleId];
    const row = store.getById(role, moduleId, recordId);
    if (!row) return;

    document.getElementById("viewRecordTitle").textContent = row[modCfg.primaryField] || modCfg.singular;
    document.getElementById("viewRecordSubtitle").textContent = lbl(modCfg.label);
    document.getElementById("viewRecordBody").innerHTML = modCfg.fields
      .map(
        (f) => `
          <div class="ac-review-row">
            <span class="ac-review-key">${esc(lbl(f.label))}</span>
            <span class="ac-review-val">${
              f.key === (modCfg.statusField || "status")
                ? formatCell(row[f.key], "status")
                : formatCell(row[f.key], f.type)
            }</span>
          </div>
        `
      )
      .join("");

    document.getElementById("viewEditBtn").onclick = () => {
      viewModal.hide();
      setTimeout(() => openFormModal(moduleId, recordId), 180);
    };
    document.getElementById("viewDeleteBtn").onclick = () => {
      viewModal.hide();
      setTimeout(() => openDeleteModal(moduleId, recordId), 180);
    };

    viewModal.show();
  }

  function openDeleteModal(moduleId, recordId) {
    const role = getActiveRole();
    const modCfg = store.getConfig(role).modules[moduleId];
    const row = store.getById(role, moduleId, recordId);
    if (!row) return;
    deletingContext = { moduleId, recordId };
    document.getElementById("deleteRecordName").textContent = row[modCfg.primaryField] || modCfg.singular;
    deleteModal.show();
  }

  document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
    if (!deletingContext) return;
    const role = getActiveRole();
    const { moduleId, recordId } = deletingContext;
    store.remove(role, moduleId, recordId);
    deletingContext = null;
    deleteModal.hide();
    showToast("Record deleted.", "info");
    renderChrome();
    if (activeView === "overview") renderOverview();
    else renderModuleTable(moduleId);
  });

  /* ------------------------------------------------------------------------
     Sidebar Drawer, Notifications & Logout
     ------------------------------------------------------------------------ */
  const sidebar = document.getElementById("dashSidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const closeSidebar = () => {
    sidebar.classList.remove("open");
    backdrop.classList.remove("show");
  };
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    sidebar.classList.add("open");
    backdrop.classList.add("show");
  });
  backdrop.addEventListener("click", closeSidebar);

  document.getElementById("markAllReadBtn").addEventListener("click", () => {
    store.markAllNotificationsRead(getActiveRole());
    renderNotifications();
  });

  document.querySelectorAll("[data-logout-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeSidebar();
      logoutModal.show();
    });
  });

  document.getElementById("confirmLogoutBtn").addEventListener("click", async (e) => {
    e.target.disabled = true;
    e.target.textContent = "Logging out...";
    await auth.logout();
    window.location.href = "login.html";
  });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  auth.getCurrentUserProfile().then(async (profile) => {
    const topLogout = document.getElementById("topbarLogoutBtn");
    const notifWrap = document.getElementById("notifDropdownWrap");
    if (!profile) {
      document.getElementById("unauthState").classList.remove("d-none");
      document.getElementById("topbarTitle").textContent = "AgriConnect Portal";
      document.getElementById("topbarModeText").textContent = "Not signed in";
      topLogout.classList.add("d-none");
      notifWrap.classList.add("d-none");
      return;
    }
    currentProfile = profile;
    topLogout.classList.remove("d-none");
    notifWrap.classList.remove("d-none");
    document.getElementById("viewContainer").classList.remove("d-none");
    store.attachRealtime(currentProfile.uid, getActiveRole());
    store.onUpdate(() => {
      renderChrome();
      if (activeView === "overview") renderOverview();
      else if (activeView !== "settings") renderModuleTable(activeView);
    });
    if (window.AgriI18n) {
      window.AgriI18n.onChange(() => {
        renderChrome();
        navigate(activeView);
      });
    }
    navigate("overview");
  });
})();
