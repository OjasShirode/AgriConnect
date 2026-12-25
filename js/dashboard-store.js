/* ==========================================================================
   AgriConnect — Real-Time Firebase Workspace Store (All 10 Roles)
   - Reuses the single shared Firebase instance from AgriAuth.getFirebase()
     (NO duplicate initializeApp / SDK imports!)
   - Strict per-user isolation: cached & synced under `workspaces/{uid}/{role}`
     so two accounts on the same browser never see each other's data.
   - ZERO dummy seed records.
   ========================================================================== */

(() => {
  "use strict";

  const STORE_PREFIX = "agriconnect_rt_";
  const LEGACY_KEYS = ["agriconnect_workspace_v2", "agriconnect_realtime_v3"];
  LEGACY_KEYS.forEach((k) => {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
  });

  const PENDING_STATUSES = new Set([
    "Pending",
    "Requested",
    "Open",
    "Eligible",
    "Scheduled",
    "Countered",
    "In Progress",
    "In Service",
    "Draft",
    "Monitor",
    "Critical",
    "Low Stock",
    "Out of Stock",
  ]);

  const listeners = new Set();
  let rtdbUnsub = null;
  let activeUid = null;
  let activeRole = null;

  function emitChange() {
    listeners.forEach((cb) => {
      try { cb(); } catch { /* ignore */ }
    });
  }

  function storageKey(role) {
    const uid = activeUid || "anon";
    return `${STORE_PREFIX}${uid}_${role}`;
  }

  // Real-time cross-tab sync
  window.addEventListener("storage", (e) => {
    if (e.key && e.key.startsWith(STORE_PREFIX)) emitChange();
  });

  function getConfig(role) {
    const all = window.AGRICONNECT_DASHBOARDS || {};
    return all[role] || all.farmer;
  }

  function createEmptyRoleState(role) {
    const cfg = getConfig(role);
    const modules = {};
    if (cfg && cfg.modules) {
      Object.keys(cfg.modules).forEach((modId) => {
        modules[modId] = [];
      });
    }
    return {
      modules,
      activities: [],
      notifications: [],
    };
  }

  function loadRoleState(role) {
    try {
      const raw = localStorage.getItem(storageKey(role));
      if (!raw) return createEmptyRoleState(role);
      const parsed = JSON.parse(raw);
      return {
        modules: parsed.modules || createEmptyRoleState(role).modules,
        activities: Array.isArray(parsed.activities) ? parsed.activities : [],
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
      };
    } catch {
      return createEmptyRoleState(role);
    }
  }

  function saveRoleState(role, state, syncRemote = true) {
    try {
      localStorage.setItem(storageKey(role), JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }

    if (syncRemote && activeUid && window.AgriAuth?.isLiveFirebase()) {
      window.AgriAuth.getFirebase()
        .then(({ db, dbMod }) => {
          return dbMod.set(dbMod.ref(db, `workspaces/${activeUid}/${role}`), state);
        })
        .catch((err) => {
          console.warn("AgriStore: Failed to sync write to Firebase Realtime DB.", err);
        });
    }
  }

  function stampTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function makeId(prefix = "rec") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  /* ------------------------------------------------------------------------
     Real-Time Firebase RTDB Listener (onValue) — reuses shared AgriAuth instance
     ------------------------------------------------------------------------ */
  async function attachRealtime(uid, role) {
    activeUid = uid || null;
    activeRole = role || null;

    if (rtdbUnsub) {
      rtdbUnsub();
      rtdbUnsub = null;
    }

    if (!uid || !window.AgriAuth?.isLiveFirebase()) return;

    try {
      const { db, dbMod } = await window.AgriAuth.getFirebase();
      const wsRef = dbMod.ref(db, `workspaces/${uid}/${role}`);

      rtdbUnsub = dbMod.onValue(
        wsRef,
        (snap) => {
          const remote = snap.val();
          if (!remote) {
            emitChange();
            return;
          }
          const empty = createEmptyRoleState(role);
          const mergedModules = { ...empty.modules };
          if (remote.modules && typeof remote.modules === "object") {
            Object.entries(remote.modules).forEach(([k, v]) => {
              mergedModules[k] = Array.isArray(v) ? v : Object.values(v || {});
            });
          }
          saveRoleState(
            role,
            {
              modules: mergedModules,
              activities: Array.isArray(remote.activities) ? remote.activities : [],
              notifications: Array.isArray(remote.notifications) ? remote.notifications : [],
            },
            false
          );
          emitChange();
        },
        (err) => {
          console.warn("AgriStore: Realtime DB subscription error.", err);
        }
      );
    } catch (err) {
      console.warn("AgriStore: Could not attach Firebase realtime listener.", err);
    }
  }

  /* ------------------------------------------------------------------------
     Public Real-Time Store API
     ------------------------------------------------------------------------ */
  const AgriStore = {
    PENDING_STATUSES,

    getConfig,
    attachRealtime,

    onUpdate(cb) {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },

    list(role, moduleId) {
      const state = loadRoleState(role);
      const arr = state.modules?.[moduleId];
      return Array.isArray(arr) ? [...arr] : [];
    },

    getById(role, moduleId, id) {
      return this.list(role, moduleId).find((r) => r.id === id) || null;
    },

    add(role, moduleId, record) {
      const state = loadRoleState(role);
      const cfg = getConfig(role);
      const modCfg = cfg.modules[moduleId];
      const item = {
        id: makeId(moduleId.slice(0, 2)),
        createdAt: new Date().toISOString(),
        ...record,
      };

      const prev = Array.isArray(state.modules[moduleId]) ? state.modules[moduleId] : [];
      state.modules[moduleId] = [item, ...prev];

      const title = item[modCfg?.primaryField] || modCfg?.singular || "Record";
      state.activities = [
        {
          id: makeId("act"),
          text: `Added ${modCfg?.singular || "record"}: ${title}`,
          icon: "bi-plus-circle-fill",
          tone: "emerald",
          time: stampTime(),
        },
        ...state.activities,
      ].slice(0, 25);

      state.notifications = [
        {
          id: makeId("ntf"),
          title: `New ${modCfg?.singular || "record"} saved`,
          body: `"${title}" added to ${modCfg?.label || moduleId}.`,
          read: false,
          time: stampTime(),
        },
        ...state.notifications,
      ].slice(0, 20);

      saveRoleState(role, state);
      emitChange();
      return item;
    },

    update(role, moduleId, id, patch, customActivityText) {
      const state = loadRoleState(role);
      const cfg = getConfig(role);
      const modCfg = cfg.modules[moduleId];
      const list = Array.isArray(state.modules[moduleId]) ? state.modules[moduleId] : [];
      const idx = list.findIndex((r) => r.id === id);
      if (idx === -1) return null;

      list[idx] = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
      state.modules[moduleId] = list;
      const title = list[idx][modCfg?.primaryField] || modCfg?.singular || "Record";

      state.activities = [
        {
          id: makeId("act"),
          text: customActivityText || `Updated ${modCfg?.singular || "record"}: ${title}`,
          icon: "bi-pencil-square",
          tone: "teal",
          time: stampTime(),
        },
        ...state.activities,
      ].slice(0, 25);

      saveRoleState(role, state);
      emitChange();
      return list[idx];
    },

    remove(role, moduleId, id) {
      const state = loadRoleState(role);
      const cfg = getConfig(role);
      const modCfg = cfg.modules[moduleId];
      const list = Array.isArray(state.modules[moduleId]) ? state.modules[moduleId] : [];
      const target = list.find((r) => r.id === id);
      if (!target) return false;

      state.modules[moduleId] = list.filter((r) => r.id !== id);
      const title = target[modCfg?.primaryField] || modCfg?.singular || "Record";

      state.activities = [
        {
          id: makeId("act"),
          text: `Deleted ${modCfg?.singular || "record"}: ${title}`,
          icon: "bi-trash3-fill",
          tone: "amber",
          time: stampTime(),
        },
        ...state.activities,
      ].slice(0, 25);

      saveRoleState(role, state);
      emitChange();
      return true;
    },

    getActivities(role) {
      return [...loadRoleState(role).activities];
    },

    getNotifications(role) {
      return [...loadRoleState(role).notifications];
    },

    markAllNotificationsRead(role) {
      const state = loadRoleState(role);
      state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
      saveRoleState(role, state);
      emitChange();
    },

    computeKpi(role, kpiCfg) {
      const rows = this.list(role, kpiCfg.module);
      const modCfg = getConfig(role).modules[kpiCfg.module];
      if (kpiCfg.calc === "count") return String(rows.length);
      if (kpiCfg.calc === "pending") {
        const sField = modCfg?.statusField || "status";
        return String(rows.filter((r) => PENDING_STATUSES.has(r[sField])).length);
      }
      if (kpiCfg.calc === "countMatch") {
        return String(rows.filter((r) => r[kpiCfg.field] === kpiCfg.value).length);
      }
      if (kpiCfg.calc === "sum") {
        const sum = rows.reduce((acc, r) => acc + (Number(r[kpiCfg.field]) || 0), 0);
        return `₹${sum.toLocaleString("en-IN")}`;
      }
      return String(rows.length);
    },

    getPendingActions(role, limit = 6) {
      const cfg = getConfig(role);
      const items = [];
      Object.entries(cfg.modules).forEach(([modId, modCfg]) => {
        const sField = modCfg.statusField || "status";
        this.list(role, modId).forEach((row) => {
          if (PENDING_STATUSES.has(row[sField])) {
            items.push({
              moduleId: modId,
              moduleLabel: modCfg.label,
              moduleIcon: modCfg.icon,
              recordId: row.id,
              title: row[modCfg.primaryField] || modCfg.singular,
              status: row[sField],
              quickAction:
                modCfg.quickAction && modCfg.quickAction.from.includes(row[sField])
                  ? modCfg.quickAction
                  : null,
            });
          }
        });
      });
      return items.slice(0, limit);
    },

    getLiveModuleSummary(role) {
      const cfg = getConfig(role);
      const labels = [];
      const counts = [];
      let totalRecords = 0;

      Object.entries(cfg.modules).forEach(([modId, modCfg]) => {
        const len = this.list(role, modId).length;
        labels.push(modCfg.label);
        counts.push(len);
        totalRecords += len;
      });
      return { labels, counts, totalRecords };
    },

    getStatusBreakdown(role, moduleId) {
      const cfg = getConfig(role);
      const modCfg = cfg.modules[moduleId];
      if (!modCfg) return { labels: [], counts: [], hasData: false };
      const sField = modCfg.statusField || "status";
      const rows = this.list(role, moduleId);
      if (!rows.length) return { labels: [], counts: [], hasData: false };
      const counts = {};
      rows.forEach((r) => {
        const s = r[sField] || "Other";
        counts[s] = (counts[s] || 0) + 1;
      });
      return { labels: Object.keys(counts), counts: Object.values(counts), hasData: true };
    },

    clearRoleData(role) {
      const empty = createEmptyRoleState(role);
      saveRoleState(role, empty);
      emitChange();
      return empty;
    },

    exportCsv(role, moduleId) {
      const cfg = getConfig(role);
      const modCfg = cfg.modules[moduleId];
      const rows = this.list(role, moduleId);
      if (!modCfg || !rows.length) return false;

      const headers = modCfg.columns.map((c) => c.label);
      const lines = [headers.map((h) => `"${h}"`).join(",")];
      rows.forEach((row) => {
        const vals = modCfg.columns.map((c) => `"${String(row[c.key] ?? "").replace(/"/g, '""')}"`);
        lines.push(vals.join(","));
      });

      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `agriconnect-${role}-${moduleId}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return true;
    },
  };

  window.AgriStore = AgriStore;
})();
