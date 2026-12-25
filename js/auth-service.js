/* ==========================================================================
   AgriConnect — Real Firebase Authentication & Realtime Database Service
   Single source of truth for Firebase initialization, Auth, and User Profiles.
   Direct Sign Up / Login -> Dashboard (zero verification gates).
   ========================================================================== */

(() => {
  "use strict";

  const FIREBASE_VERSION = "10.14.1";

  // Automatically clear any legacy unused browser caches
  const LEGACY_KEYS = [
    "agriconnect_demo_users_v1",
    "agriconnect_demo_session_v1",
    "agriconnect_pending_verify_v1",
    "agriconnect_pending_verify_v2",
    "agriconnect_otp_ok_uid",
    "agriconnect_email_otp_v1",
    "agriconnect_workspace_v2",
  ];
  LEGACY_KEYS.forEach((k) => {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
    try { sessionStorage.removeItem(k); } catch { /* ignore */ }
  });

  /* ------------------------------------------------------------------------
     Shared 10-Role Catalog (used across Register, Login, Admin & Dashboard)
     ------------------------------------------------------------------------ */
  const ROLES = {
    farmer: {
      id: "farmer",
      code: "FARMER",
      label: "Farmer",
      shortLabel: "Farmer",
      icon: "bi-flower1",
      accentClass: "icon-emerald",
      tagline: "Farm management, crops, labour, equipment, marketplace, schemes & income.",
      detailLabel: "Farm Size & Primary Crops",
      detailPlaceholder: "e.g., 5 acres — Wheat, Onion, Sugarcane",
      dashboardTitle: "Farmer Dashboard",
      dashboardSubtitle: "Manage crops, labour, machinery, sales, schemes, and income from one hub.",
    },
    labour: {
      id: "labour",
      code: "LABOURER",
      label: "Labourer",
      shortLabel: "Labourer",
      icon: "bi-person-workspace",
      accentClass: "icon-amber",
      tagline: "Available jobs, applications, work schedule, attendance & wages.",
      detailLabel: "Key Skills & Availability",
      detailPlaceholder: "e.g., Harvesting, Irrigation, Spraying — Full time",
      dashboardTitle: "Labourer Dashboard",
      dashboardSubtitle: "Track farm jobs, applications, schedules, attendance, and earned wages.",
    },
    equipment_owner: {
      id: "equipment_owner",
      code: "EQUIPMENT_OWNER",
      label: "Equipment Owner",
      shortLabel: "Equipment",
      icon: "bi-truck-front-fill",
      accentClass: "icon-forest",
      tagline: "Machinery, rental listings, booking requests, maintenance & earnings.",
      detailLabel: "Machines Available for Rent",
      detailPlaceholder: "e.g., 2 Tractors, Rotavator, Power Sprayer",
      dashboardTitle: "Equipment Owner Dashboard",
      dashboardSubtitle: "Manage your fleet, active listings, bookings, servicing, and revenue.",
    },
    buyer: {
      id: "buyer",
      code: "BUYER",
      label: "Buyer / Trader",
      shortLabel: "Buyer",
      icon: "bi-bag-check-fill",
      accentClass: "icon-teal",
      tagline: "Crop marketplace, offers, orders, transportation & purchases.",
      detailLabel: "Business Name & Preferred Produce",
      detailPlaceholder: "e.g., GreenHarvest Traders — Pulses, Tomatoes, Grains",
      dashboardTitle: "Buyer / Trader Dashboard",
      dashboardSubtitle: "Source harvests, send offers, coordinate transport, and manage orders.",
    },
    waste_buyer: {
      id: "waste_buyer",
      code: "WASTE_BUYER",
      label: "Waste Buyer",
      shortLabel: "Waste Buyer",
      icon: "bi-recycle",
      accentClass: "icon-olive",
      tagline: "Agricultural waste listings, enquiries, offers & collections.",
      detailLabel: "Residue Types & Facility Capacity",
      detailPlaceholder: "e.g., Paddy Straw, Bagasse — 50 tons/month",
      dashboardTitle: "Waste Buyer Dashboard",
      dashboardSubtitle: "Discover crop residue listings, negotiate offers, and schedule collections.",
    },
    supplier: {
      id: "supplier",
      code: "SUPPLIER",
      label: "Supplier",
      shortLabel: "Supplier",
      icon: "bi-box-seam-fill",
      accentClass: "icon-emerald",
      tagline: "Product catalogue, inventory, quotations & customer enquiries.",
      detailLabel: "Store Name & Input Categories",
      detailPlaceholder: "e.g., KrishiCare Inputs — Organic Seeds & Drip Kits",
      dashboardTitle: "Supplier Dashboard",
      dashboardSubtitle: "Manage farm input inventory, quotations, and customer enquiries.",
    },
    transporter: {
      id: "transporter",
      code: "TRANSPORTER",
      label: "Transporter",
      shortLabel: "Transporter",
      icon: "bi-truck",
      accentClass: "icon-teal",
      tagline: "Vehicles, transport requests, deliveries & earnings.",
      detailLabel: "Fleet Size & Service Corridors",
      detailPlaceholder: "e.g., 3 Pickups, Cold Van — Pune to Mumbai",
      dashboardTitle: "Transporter Dashboard",
      dashboardSubtitle: "Manage fleet readiness, haulage requests, deliveries, and payouts.",
    },
    village_coordinator: {
      id: "village_coordinator",
      code: "VILLAGE_COORDINATOR",
      label: "Village Coordinator",
      shortLabel: "Coordinator",
      icon: "bi-houses-fill",
      accentClass: "icon-amber",
      tagline: "Village complaints, water resources, infrastructure & development.",
      detailLabel: "Village / Gram Panchayat Name",
      detailPlaceholder: "e.g., Shirur Gram Panchayat, Pune",
      dashboardTitle: "Village Coordinator Dashboard",
      dashboardSubtitle: "Oversee complaints, water supply, rural infrastructure, and projects.",
    },
    expert: {
      id: "expert",
      code: "EXPERT",
      label: "Agricultural Expert",
      shortLabel: "Agri Expert",
      icon: "bi-mortarboard-fill",
      accentClass: "icon-slate",
      tagline: "Farmer questions, consultations, agricultural guides & advice.",
      detailLabel: "Specialization & Experience",
      detailPlaceholder: "e.g., Soil Science & Organic Pest Control — 8 years",
      dashboardTitle: "Agricultural Expert Dashboard",
      dashboardSubtitle: "Answer farmer questions, run consultations, and publish crop guides.",
    },
    cooperative: {
      id: "cooperative",
      code: "COOPERATIVE",
      label: "FPO / Cooperative",
      shortLabel: "Cooperative",
      icon: "bi-people-fill",
      accentClass: "icon-forest",
      tagline: "Group members, bulk listings, shared resources & group activities.",
      detailLabel: "FPO Name & Member Count",
      detailPlaceholder: "e.g., Sahyadri Farmers FPO — 140 members",
      dashboardTitle: "FPO / Cooperative Dashboard",
      dashboardSubtitle: "Coordinate members, aggregate bulk produce, and share equipment.",
    },
    other: {
      id: "other",
      code: "OTHER",
      label: "Other Community Role",
      shortLabel: "Other",
      icon: "bi-stars",
      accentClass: "icon-emerald",
      tagline: "Rural NGOs, cold storage partners, lenders & agri-tech contributors.",
      detailLabel: "Describe Your Role / Organization",
      detailPlaceholder: "e.g., Cold Storage Operator, Rural Bank Officer",
      dashboardTitle: "Community Dashboard",
      dashboardSubtitle: "Collaborate across the AgriConnect rural ecosystem.",
    },
  };

  /* ------------------------------------------------------------------------
     Single Shared Firebase Modular SDK Loader
     ------------------------------------------------------------------------ */
  function isFirebaseConfigured() {
    const cfg = window.AGRICONNECT_FIREBASE_CONFIG;
    if (!cfg || typeof cfg !== "object") return false;
    return ["apiKey", "authDomain", "projectId", "appId"].every((k) => {
      const val = String(cfg[k] || "").trim();
      return val.length > 0 && !val.includes("YOUR_") && !val.includes("example");
    });
  }

  function resolveDatabaseUrl(cfg) {
    if (cfg.databaseURL && String(cfg.databaseURL).trim().length > 0) {
      return String(cfg.databaseURL).trim();
    }
    return `https://${cfg.projectId}-default-rtdb.firebaseio.com`;
  }

  function isLiveFirebase() {
    return isFirebaseConfigured() && location.protocol !== "file:";
  }

  function getConfigError() {
    if (!isFirebaseConfigured()) {
      return "Firebase config is incomplete in js/firebase-config.js.";
    }
    if (location.protocol === "file:") {
      return "Open AgriConnect over http:// (VS Code Live Server or start-server.bat).";
    }
    return null;
  }

  let firebasePromise = null;

  async function getFirebase() {
    const cfgErr = getConfigError();
    if (cfgErr) {
      const code = location.protocol === "file:" ? "ac/file-protocol" : "ac/not-configured";
      throw Object.assign(new Error(cfgErr), { code });
    }
    if (!firebasePromise) {
      firebasePromise = (async () => {
        const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
        const [appMod, authMod, dbMod] = await Promise.all([
          import(`${base}/firebase-app.js`),
          import(`${base}/firebase-auth.js`),
          import(`${base}/firebase-database.js`),
        ]);
        const cfg = {
          ...window.AGRICONNECT_FIREBASE_CONFIG,
          databaseURL: resolveDatabaseUrl(window.AGRICONNECT_FIREBASE_CONFIG),
        };
        const app = appMod.getApps().length
          ? appMod.getApp()
          : appMod.initializeApp(cfg);
        const auth = authMod.getAuth(app);
        const db = dbMod.getDatabase(app);
        return { app, auth, db, appMod, authMod, dbMod };
      })();
      firebasePromise.catch(() => { firebasePromise = null; });
    }
    return firebasePromise;
  }

  function friendlyFirebaseError(err) {
    const code = err?.code || "";
    if (["ac/file-protocol", "ac/not-configured", "auth/invalid-api-key", "auth/operation-not-allowed", "auth/configuration-not-found", "PERMISSION_DENIED"].includes(code)) {
      console.error("[AgriConnect Service Configuration]", code, err?.message);
    }
    const map = {
      "ac/file-protocol": "Please open this site using a local web server (http://127.0.0.1:5500) instead of opening the HTML file directly.",
      "ac/not-configured": "Account service is temporarily unavailable. Please try again shortly.",
      "auth/invalid-api-key": "Account service is temporarily unavailable. Please try again shortly.",
      "auth/operation-not-allowed": "Email sign-in is currently unavailable. Please try again later.",
      "auth/configuration-not-found": "Email authentication needs to be enabled in project settings before creating accounts.",
      "auth/email-already-in-use": "An account with this email already exists. Please sign in instead.",
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/weak-password": "Password is too weak. Use at least 6 characters with letters and numbers.",
      "auth/invalid-credential": "Incorrect email or password. Please try again.",
      "auth/user-not-found": "No AgriConnect account was found for this email.",
      "auth/wrong-password": "Incorrect password. Please try again or use Forgot Password.",
      "auth/user-disabled": "This account has been disabled. Please contact support.",
      "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
      "auth/network-request-failed": "Network error. Please check your internet connection and try again.",
      "PERMISSION_DENIED": "Unable to access your account details right now. Please try again later.",
    };
    return map[code] || "Something went wrong. Please try again.";
  }

  function normalizeEmail(input) {
    return String(input || "").trim().toLowerCase();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
  }

  function buildProfileObject(user, dbData = {}) {
    return {
      uid: user.uid,
      fullName: dbData.fullName || user.displayName || "AgriConnect Member",
      email: dbData.email || user.email || "",
      mobile: dbData.mobile || "",
      location: dbData.location || "",
      language: dbData.language || "English",
      role: ROLES[dbData.role] ? dbData.role : "farmer",
      customRole: dbData.customRole || "",
      roleDetails: dbData.roleDetails || "",
      accountStatus: "active",
      createdAt: dbData.createdAt || "",
      updatedAt: dbData.updatedAt || "",
      mode: "firebase",
    };
  }

  /* ------------------------------------------------------------------------
     Public Auth & Profile API
     ------------------------------------------------------------------------ */
  const AgriAuth = {
    ROLES,
    isFirebaseConfigured,
    isLiveFirebase,
    getConfigError,
    getFirebase,

    getRoleMeta(roleId) {
      return ROLES[roleId] || ROLES.other;
    },

    /* Register user -> save profile -> go straight to dashboard */
    async registerUser(payload) {
      const cleanEmail = normalizeEmail(payload.email);
      const cleanMobile = String(payload.mobile || "").trim();
      const fullName = String(payload.fullName || "").trim();
      const role = ROLES[payload.role] ? payload.role : "farmer";

      if (!fullName || fullName.length < 2) {
        return { ok: false, error: "Please enter your full name." };
      }
      if (!isValidEmail(cleanEmail)) {
        return { ok: false, error: "Please enter a valid email address." };
      }
      if (String(payload.password || "").length < 6) {
        return { ok: false, error: "Password must be at least 6 characters." };
      }

      let fb;
      try {
        fb = await getFirebase();
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }

      const { auth, db, authMod, dbMod } = fb;
      let createdUser = null;

      try {
        const cred = await authMod.createUserWithEmailAndPassword(auth, cleanEmail, payload.password);
        createdUser = cred.user;

        await authMod.updateProfile(createdUser, { displayName: fullName });

        const now = new Date().toISOString();
        const profileRecord = {
          uid: createdUser.uid,
          fullName,
          email: cleanEmail,
          mobile: cleanMobile,
          location: String(payload.location || "").trim(),
          language: String(payload.language || "English"),
          role,
          customRole: role === "other" ? String(payload.customRole || "").trim() : "",
          roleDetails: String(payload.roleDetails || "").trim(),
          accountStatus: "active",
          createdAt: now,
          updatedAt: now,
        };

        await dbMod.set(dbMod.ref(db, `users/${createdUser.uid}`), profileRecord);

        return {
          ok: true,
          profile: { ...profileRecord, mode: "firebase" },
          redirect: "dashboard.html",
        };
      } catch (err) {
        if (createdUser) {
          try { await createdUser.delete(); } catch { /* ignore */ }
        }
        return { ok: false, error: friendlyFirebaseError(err) };
      }
    },

    /* Login user -> go straight to dashboard (or admin panel for admins) */
    async loginUser(email, password, rememberMe = true) {
      const cleanEmail = normalizeEmail(email);
      if (!isValidEmail(cleanEmail)) {
        return { ok: false, error: "Please enter your registered email address." };
      }
      if (!password || String(password).length < 6) {
        return { ok: false, error: "Password must be at least 6 characters." };
      }

      let fb;
      try {
        fb = await getFirebase();
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }

      const { auth, db, authMod, dbMod } = fb;
      try {
        await authMod.setPersistence(
          auth,
          rememberMe ? authMod.browserLocalPersistence : authMod.browserSessionPersistence
        );
        const cred = await authMod.signInWithEmailAndPassword(auth, cleanEmail, password);
        const user = cred.user;

        const userRef = dbMod.ref(db, `users/${user.uid}`);
        const snap = await dbMod.get(userRef);
        let dbData = snap.exists() ? snap.val() : null;

        if (!dbData) {
          const now = new Date().toISOString();
          dbData = {
            uid: user.uid,
            fullName: user.displayName || "AgriConnect Member",
            email: user.email || cleanEmail,
            mobile: "",
            location: "",
            language: "English",
            role: "farmer",
            customRole: "",
            roleDetails: "",
            accountStatus: "active",
            createdAt: now,
            updatedAt: now,
          };
          await dbMod.set(userRef, dbData);
        }

        const profile = buildProfileObject(user, dbData);

        const adminSnap = await dbMod.get(dbMod.ref(db, `admins/${user.uid}`));
        const userIsAdmin = Boolean(adminSnap.exists() && adminSnap.val() === true);
        if (userIsAdmin) {
          return { ok: true, isAdmin: true, profile, redirect: "admin.html" };
        }

        return { ok: true, profile, redirect: "dashboard.html" };
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }
    },

    /* Password Reset Email */
    async sendResetPassword(email) {
      const cleanEmail = normalizeEmail(email);
      if (!isValidEmail(cleanEmail)) {
        return { ok: false, error: "Please enter a valid email address." };
      }

      let fb;
      try {
        fb = await getFirebase();
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }

      try {
        await fb.authMod.sendPasswordResetEmail(fb.auth, cleanEmail);
        return {
          ok: true,
          message: `Password reset email sent to ${cleanEmail}. Check your inbox (and spam folder).`,
        };
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }
    },

    /* Check Admin status */
    async checkIsAdmin() {
      if (!isLiveFirebase()) return false;
      try {
        const { auth, db, authMod, dbMod } = await getFirebase();
        const user =
          auth.currentUser ||
          (await new Promise((resolve) => {
            const unsub = authMod.onAuthStateChanged(auth, (u) => { unsub(); resolve(u); });
          }));
        if (!user) return false;
        const snap = await dbMod.get(dbMod.ref(db, `admins/${user.uid}`));
        return Boolean(snap.exists() && snap.val() === true);
      } catch {
        return false;
      }
    },

    /* Watch registered users in real time (Admin panel) */
    async watchAllUsers(callback) {
      const { db, dbMod } = await getFirebase();
      const usersRef = dbMod.ref(db, "users");
      return dbMod.onValue(
        usersRef,
        (snap) => {
          const val = snap.val() || {};
          const list = Object.entries(val).map(([uid, data]) => ({ uid, ...data }));
          list.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
          callback(null, list);
        },
        (err) => callback(friendlyFirebaseError(err), [])
      );
    },

    async setUserStatus(targetUid, status) {
      if (!["active", "disabled"].includes(status)) {
        return { ok: false, error: "Invalid status." };
      }
      try {
        const { db, dbMod } = await getFirebase();
        await dbMod.update(dbMod.ref(db, `users/${targetUid}`), {
          accountStatus: status,
          updatedAt: new Date().toISOString(),
        });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }
    },

    /* Resolve current authenticated user + profile */
    async getCurrentUserProfile() {
      if (!isLiveFirebase()) return null;

      let fb;
      try {
        fb = await getFirebase();
      } catch {
        return null;
      }

      const user = await new Promise((resolve) => {
        const unsub = fb.authMod.onAuthStateChanged(fb.auth, (u) => {
          unsub();
          resolve(u);
        });
      });
      if (!user) return null;

      try {
        const snap = await fb.dbMod.get(fb.dbMod.ref(fb.db, `users/${user.uid}`));
        const dbData = snap.exists() ? snap.val() : {};
        return buildProfileObject(user, dbData);
      } catch {
        return buildProfileObject(user, {});
      }
    },

    /* Update user profile details (preserves assigned role) */
    async updateProfile(updates) {
      let fb;
      try {
        fb = await getFirebase();
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }

      const user = fb.auth.currentUser;
      if (!user) {
        return { ok: false, error: "You must be signed in to update your profile." };
      }

      const fullName = String(updates.fullName || "").trim();
      if (fullName.length < 2) {
        return { ok: false, error: "Please enter a valid full name." };
      }

      const clean = {
        fullName,
        mobile: String(updates.mobile || "").trim(),
        location: String(updates.location || "").trim(),
        language: String(updates.language || "English"),
        roleDetails: String(updates.roleDetails || "").trim(),
        updatedAt: new Date().toISOString(),
      };

      try {
        await fb.dbMod.update(fb.dbMod.ref(fb.db, `users/${user.uid}`), clean);
        await fb.authMod.updateProfile(user, { displayName: fullName });
        return { ok: true, profile: await this.getCurrentUserProfile() };
      } catch (err) {
        return { ok: false, error: friendlyFirebaseError(err) };
      }
    },

    async logout() {
      if (!isLiveFirebase()) return;
      try {
        const fb = await getFirebase();
        await fb.authMod.signOut(fb.auth);
      } catch {
        // Ignore network errors during sign-out
      }
    },

    getInitials(name) {
      const parts = String(name || "A C").trim().split(/\s+/).filter(Boolean);
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    },

    escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },
  };

  window.AgriAuth = AgriAuth;
})();
