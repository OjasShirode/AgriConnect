<div align="center">

<img src="assets/images/logo.png" alt="AgriConnect Logo" width="110" />

# AgriConnect

### Integrated Rural Ag-Tech Portal & Multi-Role Workspace Platform

*Connecting farmers, workers, equipment owners, buyers, suppliers, transporters, experts, cooperatives, and village coordinators in one multilingual digital ecosystem.*

<br />

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4.4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10.14.1-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Languages](https://img.shields.io/badge/i18n-EN%20%7C%20HI%20%7C%20MR-1B6B4A?style=for-the-badge)](#multilingual-support-i18n)

<br />

<p>
  <a href="#overview">Overview</a> •
  <a href="#key-features">Features</a> •
  <a href="#role--module-reference">Roles</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#firebase-configuration">Firebase Setup</a>
</p>

<img src="assets/images/hero-farmland.jpg" alt="AgriConnect — Digital Rural Agriculture" width="100%" />

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Multilingual Support (i18n)](#multilingual-support-i18n)
- [Role & Module Reference](#role--module-reference)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Design System](#design-system)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Firebase Configuration](#firebase-configuration)
- [Security Notes](#security-notes)
- [Contributing](#contributing)

---

## Overview

**AgriConnect** is a zero-build, responsive web portal built to unify everyday rural agricultural workflows under one roof. Instead of relying on disconnected phone calls, spreadsheets, or middlemen, every stakeholder in a village ecosystem gets a dedicated workspace powered by **Firebase Authentication** and **Firebase Realtime Database**.

From listing fresh harvests and hiring seasonal labour to renting tractors, exchanging crop residue, checking government schemes, consulting agronomists, and coordinating village infrastructure — AgriConnect tailors the entire interface to each user's role and preferred language (**English**, **Hindi**, or **Marathi**).

---

## Key Features

### 🌐 Public Landing Portal (`index.html`)
- **Modern Responsive Hero & Navigation** — Sticky navbar with smooth scrolling, language switcher, and auth-aware navigation actions.
- **6 Core Agricultural Services** — Interactive cards with detailed exploration modals covering:
  1. **Crop Marketplace** *(Direct Trade)*
  2. **Agricultural Labour** *(Workforce)*
  3. **Equipment Rental** *(Machinery)*
  4. **Waste Exchange** *(Sustainability)*
  5. **Government Schemes** *(Public Support)*
  6. **Agricultural Experts** *(Advisory)*
- **Interactive Role Experience Preview** — Switch between agricultural roles right on the homepage to preview real benefits before signing up.
- **How It Works, Platform Highlights, About Us & Contact** — Complete informational flow with client-side validated contact form feedback and a back-to-top button.

### 🔐 Authentication & Access Flow (`login.html`, `register.html`)
- **Firebase Email/Password Auth** — Direct account registration and sign-in straight to the user's dashboard (no dummy local auth).
- **Persistent Sessions** — *Remember Me* toggle switching between `browserLocalPersistence` and `browserSessionPersistence`.
- **Self-Service Password Reset** — Integrated Forgot Password modal backed by Firebase password reset emails.
- **Role-Based Routing** — Regular accounts route directly to `dashboard.html`; verified admins (flagged in `admins/{uid}`) route to `admin.html`.
- **Clean Error Handling** — User-friendly messages for common Firebase Auth and network errors, plus automatic cleanup of legacy browser cache keys.

### 📊 Reactive Multi-Role Dashboard (`dashboard.html`)
- **10 Dedicated Role Dashboards** (+ *Other Community Role* fallback) built dynamically from declarative schemas in `js/dashboards-part1.js` and `js/dashboards-part2.js`.
- **Real-Time Firebase Sync** — Live `onValue` listener under `workspaces/{uid}/{role}` with per-user isolated `localStorage` caching and cross-tab synchronization.
- **Zero Dummy Seed Data** — Every new account starts with a clean, authentic workspace.
- **Live Analytics & Overview**:
  - Role-specific KPI cards (`count`, `pending`, `countMatch`, and `₹` `sum` calculations).
  - **Chart.js** bar chart (records by module) and doughnut chart (status breakdown).
  - Pending Actions queue with one-click quick status transitions (e.g., *Apply*, *Confirm*, *Complete*, *Mark Paid*).
  - Real-time Activity Feed and Notifications Bell with unread count badge and *Mark all read*.
- **Full CRUD Module Tables**:
  - Dynamic Add / Edit modals generated from each module's field schema (`text`, `number`, `currency`, `date`, `select`, `textarea`).
  - Record View modal and Delete confirmation modal.
  - Instant search, status filtering, alphabetical sorting, and **one-click CSV export** (`agriconnect-{role}-{module}.csv`).
- **Profile & Workspace Controls** — Edit name, mobile, location, language, and role details, or clear the current role's workspace records. Each account's workspace stays locked to its assigned role.

### 🛡️ Admin Panel (`admin.html`)
- **Admin-Gated Access** — Enforced both in the UI and via Firebase Realtime Database rules (`root.child('admins/' + auth.uid).val() === true`).
- **Real-Time User Directory** — Streams all registered profiles with live counts and status KPIs.
- **Search, Filter & Moderation** — Filter by `All Users`, `Active`, or `Disabled`; search by name, email, or role; toggle user `accountStatus` in real time.

---

## Multilingual Support (i18n)

AgriConnect ships with a full 3-language internationalization engine (`js/i18n.js` and `js/i18n-dashboard.js`):

| Language | Code | Script | Typography |
| :--- | :---: | :--- | :--- |
| **English** | `en` | Latin | `Poppins` |
| **Hindi** | `hi` | देवनागरी | `Tiro Devanagari Hindi` (headings) + `Noto Sans Devanagari` (UI/body) |
| **Marathi** | `mr` | देवनागरी | `Tiro Devanagari Hindi` (headings) + `Noto Sans Devanagari` (UI/body) |

- Translates the landing page, navigation, auth pages, sidebar, **Workspace Modules**, KPIs, column headers, form fields, status pills, and workflow actions across all 10 dashboards.
- Automatically persists the selected language in `localStorage` (`agriconnect_lang_v1`).
- Keeps the **`AgriConnect`** brand wordmark crisp and uniform in `Poppins` across all three languages.

---

## Role & Module Reference

Every registered role unlocks a tailored sidebar, KPI strip, charts, and set of CRUD modules:

| Role | Code | Workspace Modules |
| :--- | :--- | :--- |
| **Farmer** | `FARMER` | Farm & Crops · Labour Requests · Equipment Rental · Crop Marketplace · Gov Schemes · Income & Ledger |
| **Labourer** | `LABOURER` | Available Jobs · Applications · Work Schedule · Attendance · Wages & Payouts |
| **Equipment Owner** | `EQUIPMENT_OWNER` | Machinery Fleet · Rental Listings · Booking Requests · Maintenance · Earnings |
| **Buyer / Trader** | `BUYER` | Crop Marketplace · My Offers · Orders · Transportation · Purchase History |
| **Waste Buyer** | `WASTE_BUYER` | Waste Listings · Enquiries · Offers · Collections |
| **Supplier** | `SUPPLIER` | Product Catalogue · Inventory · Quotations · Customer Enquiries |
| **Transporter** | `TRANSPORTER` | Vehicles · Transport Requests · Deliveries · Earnings |
| **Village Coordinator** | `VILLAGE_COORDINATOR` | Village Complaints · Water Resources · Infrastructure · Development Projects |
| **Agricultural Expert** | `EXPERT` | Farmer Questions · Consultations · Agricultural Guides · Advisory Plans |
| **FPO / Cooperative** | `COOPERATIVE` | Group Members · Bulk Listings · Shared Resources · Group Activities |
| **Other Community Role** | `OTHER` | *Custom role label supported — maps to the core Farmer workspace modules* |

---

## Architecture

AgriConnect uses a clean modular architecture with a single shared Firebase instance (no duplicate `initializeApp` calls or SDK imports):

```mermaid
flowchart LR
    subgraph Client["Browser Pages (Static HTML + Bootstrap 5)"]
        IDX["index.html<br/>Landing Portal"]
        AUTH["login.html / register.html<br/>Auth Flows"]
        DASH["dashboard.html<br/>10 Role Dashboards"]
        ADM["admin.html<br/>Admin Panel"]
    end

    subgraph Services["Shared JS Modules"]
        I18N["i18n.js & i18n-dashboard.js<br/>EN / HI / MR Engine"]
        CFG["dashboards-part1.js & part2.js<br/>Role & Module Schemas"]
        AAUTH["auth-service.js<br/>AgriAuth"]
        ASTORE["dashboard-store.js<br/>AgriStore"]
        CACHE[("localStorage<br/>agriconnect_rt_{uid}_{role}")]
    end

    subgraph Firebase["Firebase Backend (v10.14.1 Modular SDK)"]
        FAUTH["Firebase Auth<br/>Email / Password"]
        FRTDB[("Realtime Database<br/>users/{uid} · admins/{uid}<br/>workspaces/{uid}/{role}")]
    end

    IDX & AUTH & DASH & ADM --> I18N
    IDX & AUTH & DASH & ADM --> AAUTH
    DASH --> CFG
    DASH --> ASTORE
    ASTORE <--> CACHE
    ASTORE --> AAUTH
    AAUTH <--> FAUTH
    AAUTH <--> FRTDB
```

### Realtime Database Schema

```text
/
├── admins/
│   └── {uid}: true                          # Read-own, write-locked (console-managed)
├── users/
│   └── {uid}/                               # User profile (uid, fullName, email, mobile,
│       ├── fullName                         # location, language, role, customRole,
│       ├── role                             # roleDetails, accountStatus, timestamps)
│       └── accountStatus: "active"|"disabled"
└── workspaces/
    └── {uid}/
        └── {role}/
            ├── modules/
            │   └── {moduleId}/ [ ...records ]
            ├── activities/     [ ...up to 25 recent events ]
            └── notifications/  [ ...up to 20 alerts ]
```

---

## Tech Stack

| Layer | Technology | Version / Notes |
| :--- | :--- | :--- |
| **Markup & Styling** | HTML5, CSS3 (Custom Properties) | Responsive mobile-first design |
| **UI Framework** | [Bootstrap](https://getbootstrap.com/) | `5.3.3` via CDN |
| **Icons** | [Bootstrap Icons](https://icons.getbootstrap.com/) | `1.11.3` via CDN |
| **Scripting** | Vanilla JavaScript (ES6+) | Zero build step, IIFE modular namespace |
| **Data Visualization** | [Chart.js](https://www.chartjs.org/) | `4.4.4` (bar & doughnut charts) |
| **Authentication & DB** | [Firebase JS SDK](https://firebase.google.com/docs/web/setup) | `10.14.1` Modular ES imports (Auth + Realtime Database) |
| **Typography** | Google Fonts | `Poppins`, `Noto Sans Devanagari`, `Tiro Devanagari Hindi` |

---

## Design System

Defined in [`css/styles.css`](css/styles.css) using semantic CSS custom properties:

| Token | Hex | Swatch Purpose |
| :--- | :---: | :--- |
| `--ac-forest-950` | `#09251C` | Deepest backdrop & shadows |
| `--ac-forest-900` | `#0F3D2E` | Primary brand dark green |
| `--ac-emerald-600` | `#22845A` | Primary actions & active states |
| `--ac-gold-500` | `#E09F3E` | Harvest gold highlights & CTAs |
| `--ac-mint-50` | `#F2F8F5` | Subtle tinted section surfaces |
| `--ac-bg` | `#F6F8F6` | Page background |
| `--ac-ink` | `#11221C` | Headings & primary ink |

---

## Project Structure

```text
AgriConnect/
├── index.html                  # Public landing portal & services explorer
├── login.html                  # Sign-in page + Forgot Password modal
├── register.html               # Multi-role registration page
├── dashboard.html              # Reactive workspace shell for all 10 roles
├── admin.html                  # Admin-gated real-time user management panel
├── start-server.bat            # One-click Windows local HTTP server launcher
├── FIREBASE_SETUP.md           # Developer Firebase Auth & RTDB rules guide
├── .gitignore                  # Ignores OS/editor files, logs, .env, admin keys
├── assets/
│   └── images/
│       ├── logo.png            # AgriConnect emblem
│       ├── hero-farmland.jpg   # Landing hero imagery
│       ├── highlights-village.jpg
│       └── about-community.jpg
├── css/
│   ├── styles.css              # Design tokens, landing layout & components
│   ├── auth.css                # Login, registration & admin styling
│   └── dashboard.css           # Sidebar, KPI cards, tables, modals & charts
└── js/
    ├── firebase-config.js      # Client-side Firebase project configuration
    ├── auth-service.js         # Shared Firebase loader, Auth, roles & profiles
    ├── dashboards-part1.js     # Role configs: Farmer → Waste Buyer
    ├── dashboards-part2.js     # Role configs: Supplier → Cooperative (+ Other)
    ├── dashboard-store.js      # Real-time RTDB sync, KPIs, notifications & CSV
    ├── dashboard-app.js        # Dashboard renderer, charts, CRUD modals & filters
    ├── i18n.js                 # EN / HI / MR translation engine & Devanagari fonts
    ├── i18n-dashboard.js       # Dashboard label dictionary (Marathi & Hindi)
    └── main.js                 # Landing page interactivity & service modals
```

---

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Edge, Firefox, Safari)
- **Python 3** (for the built-in static server) **or** VS Code with the **Live Server** extension
- A Firebase project if you want to connect your own backend (see [Firebase Configuration](#firebase-configuration))

> [!IMPORTANT]
> **Always serve AgriConnect over `http://`**, not by double-clicking `index.html` (`file://`). Firebase Modular ES imports and Auth require an HTTP origin (`http://127.0.0.1:5500` or `http://localhost:5500`).

### Run Locally

**Option 1 — Windows One-Click Launcher**
Double-click [`start-server.bat`](start-server.bat). It opens the app automatically and starts a local server on `http://127.0.0.1:5500`.

**Option 2 — Command Line (Any OS)**
```bash
git clone https://github.com/OjasShirode/AgriConnect.git
cd AgriConnect
python -m http.server 5500 --bind 127.0.0.1
```

**Option 3 — VS Code Live Server**
Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

### Available Routes

| Page | Local URL | Purpose |
| :--- | :--- | :--- |
| Landing Portal | `http://127.0.0.1:5500/index.html` | Public homepage, services & role previews |
| Sign In | `http://127.0.0.1:5500/login.html` | Email/password login & password reset |
| Register | `http://127.0.0.1:5500/register.html` | Create a new role-specific account |
| Dashboard | `http://127.0.0.1:5500/dashboard.html` | Authenticated workspace (all 10 roles) |
| Admin Panel | `http://127.0.0.1:5500/admin.html` | Admin-only real-time user management |

---

## Firebase Configuration

Full setup instructions are documented in [`FIREBASE_SETUP.md`](FIREBASE_SETUP.md). Summary:

1. Create a Firebase project at the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication → Sign-in method → Email/Password**, and add `localhost` and `127.0.0.1` to **Authorized domains**.
3. Create a **Realtime Database** and paste your web app config into [`js/firebase-config.js`](js/firebase-config.js).
4. Publish the Realtime Database security rules from [`FIREBASE_SETUP.md`](FIREBASE_SETUP.md):

```json
{
  "rules": {
    "admins": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": false
      }
    },
    "users": {
      ".read": "root.child('admins/' + auth.uid).val() === true",
      "$uid": {
        ".read": "$uid === auth.uid || root.child('admins/' + auth.uid).val() === true",
        ".write": "$uid === auth.uid || root.child('admins/' + auth.uid).val() === true"
      }
    },
    "workspaces": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

5. *(Optional)* To grant a user admin access to `admin.html`, set `admins/{uid}: true` directly in the Firebase Realtime Database console.

---

## Security Notes

- **Never commit secrets:** Keep `*serviceAccount*.json`, `*adminsdk*.json`, `.env`, and `.env.*` out of Git (already excluded in [`.gitignore`](.gitignore)).
- **Per-user isolation:** Database rules restrict `workspaces/{uid}` strictly to the authenticated owner (`$uid === auth.uid`), and local cache keys are namespaced per user UID and role.
- **Role protection:** Standard users cannot grant themselves admin privileges because `admins/{uid}` has `.write: false`.
- **XSS safety:** Dynamic HTML rendered inside the dashboard and admin tables is escaped through `AgriAuth.escapeHtml`.
- **Note on client config:** Firebase Web API keys in `js/firebase-config.js` identify the Firebase project for browser clients; access control is enforced by Firebase Authentication and Realtime Database rules.

---

## Contributing

Contributions, bug reports, and feature ideas are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

<div align="center">

**Built for connected, resilient rural communities.**

[⬆ Back to Top](#agriconnect)

</div>
