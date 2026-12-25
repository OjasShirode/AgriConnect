# Setup Guide — AgriConnect (Firebase Auth & Realtime Database)

*(Developer reference only — none of these details are shown to end users.)*

---

## 1. Config File
Your project `agriconnectis` is configured in [js/firebase-config.js](js/firebase-config.js) with `databaseURL: "https://agriconnectis-default-rtdb.firebaseio.com"`.

## 2. Sign-in Method
In **Firebase Console → Build → Authentication → Sign-in method**:
- Enable **Email/Password**.
- Ensure `localhost` and `127.0.0.1` are listed under **Settings → Authorized domains**.

## 3. Realtime Database Rules
In **Firebase Console → Build → Realtime Database → Rules**, publish:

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

## 4. Run Locally
Double-click [start-server.bat](start-server.bat) or run `python -m http.server 5500 --bind 127.0.0.1` and open:
- `http://127.0.0.1:5500/index.html`
- `http://127.0.0.1:5500/register.html`
- `http://127.0.0.1:5500/login.html`
- `http://127.0.0.1:5500/dashboard.html`
