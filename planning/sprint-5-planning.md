

# 🏃 Sprint 5 — System Behaviors & Cross-Cutting Concerns

---

## 🔄 Epic: Offline Mode & Data Sync

---

### **US 5.1 — Offline Autosave**

**As a** user,
**I want** my test progress saved even when offline,
**So that** I don’t lose data if I lose internet.

**Tasks**:

* [ ] Detect offline state (NetInfo).
* [ ] Persist all test actions in local storage.
* [ ] Queue unsynced actions.

**Acceptance Criteria**:

* ✅ Test fully usable offline.
* ✅ Progress restored when offline.

---

### **US 5.2 — Background Sync**

**As a** user,
**I want** my data synced once online again,
**So that** I don’t need to repeat actions.

**Tasks**:

* [ ] Implement sync queue worker.
* [ ] Retry failed syncs (with exponential backoff).
* [ ] Conflict resolution → last-write-wins with timestamp.

**Acceptance Criteria**:

* ✅ Data syncs once online.
* ✅ No duplicate entries.

---

## ⚠️ Epic: Error Handling & Stability

---

### **US 5.3 — Global Error Boundary**

**As a** user,
**I want** the app to recover gracefully from crashes,
**So that** I don’t lose work.

**Tasks**:

* [ ] Global error boundary component.
* [ ] Show fallback screen with “Retry” + report option.
* [ ] Log errors to monitoring service (Sentry).

**Acceptance Criteria**:

* ✅ Crashes show fallback UI.
* ✅ Errors logged correctly.

---

### **US 5.4 — Toasts & Alerts**

**As a** user,
**I want** clear feedback on errors/success,
**So that** I know what’s happening.

**Tasks**:

* [ ] Implement global toast/snackbar system.
* [ ] Standardize error messages from API.
* [ ] Retry option for recoverable errors.

**Acceptance Criteria**:

* ✅ User sees consistent feedback.
* ✅ Retry works where possible.

---

## 🔔 Epic: Notifications

---

### **US 5.5 — Push Notifications**

**As a** user,
**I want** reminders and updates via push notifications,
**So that** I stay engaged.

**Tasks**:

* [ ] Integrate Firebase Cloud Messaging (FCM).
* [ ] iOS/Android permissions handling.
* [ ] Background & foreground handling.
* [ ] Notification deep links (e.g., “Open My Tests”).

**Acceptance Criteria**:

* ✅ Push notification arrives.
* ✅ Clicking it opens correct screen.

---

### **US 5.6 — Local Notifications**

**As a** user,
**I want** reminders for incomplete tests,
**So that** I don’t forget to finish.

**Tasks**:

* [ ] Schedule local reminder after X hours.
* [ ] Cancel reminders when test completed.

**Acceptance Criteria**:

* ✅ Reminder scheduled correctly.
* ✅ Dismissed once test finished.

---

## 🔗 Epic: Deep Linking & Universal Links

---

### **US 5.7 — Universal Links**

**As a** user,
**I want** to open the app from a link,
**So that** I can go straight to the right screen.

**Tasks**:

* [ ] Configure universal links (iOS) + app links (Android).
* [ ] Map routes: `/shopping?tab=complete`, `/test/:id`, `/profile`.
* [ ] Handle fallback → if logged out, redirect to login.

**Acceptance Criteria**:

* ✅ Links open correct in-app page.
* ✅ Unauthenticated users redirected to login.

---

### **US 5.8 — QR Code Support (Optional)**

**As a** user,
**I want** to scan a QR code for a direct link,
**So that** I can quickly open features.

**Tasks**:

* [ ] Add QR scanner.
* [ ] Recognize app deep links.

**Acceptance Criteria**:

* ✅ QR opens correct in-app page.

---

## 🎨 Epic: Theming & Localization

---

### **US 5.9 — Dark Mode**

**As a** user,
**I want** the app theme to match my device setting,
**So that** it feels natural.

**Tasks**:

* [ ] Implement dark/light theme toggle.
* [ ] Sync with system preference.

**Acceptance Criteria**:

* ✅ UI adjusts to dark mode.
* ✅ Toggle persists choice.

---

### **US 5.10 — Localization (EN/NL)**

**As a** user,
**I want** the app in my language,
**So that** I can understand it fully.

**Tasks**:

* [ ] Integrate i18n library (react-i18next).
* [ ] Load translations for English + Dutch.
* [ ] Add toggle in Settings.

**Acceptance Criteria**:

* ✅ Language switch works.
* ✅ Stored in preferences.

---

## 🛠 Epic: DevOps & Quality

---

### **US 5.11 — Analytics & Logging**

**As a** team,
**We want** to track usage,
**So that** we can improve the app.

**Tasks**:

* [ ] Integrate Firebase Analytics.
* [ ] Track test start, completion, cancel, share.
* [ ] Event pipeline structured.

**Acceptance Criteria**:

* ✅ Events logged in Firebase.
* ✅ Analytics dashboards show correct data.

---

### **US 5.12 — CI/CD Hardening**

**As a** team,
**We want** reliable automated builds,
**So that** we reduce release risks.

**Tasks**:

* [ ] Add E2E tests (Detox).
* [ ] Run on GitHub Actions/Bitrise.
* [ ] Distribute builds to testers.

**Acceptance Criteria**:

* ✅ Tests run on CI.
* ✅ Testers receive builds.

---

📦 **Sprint 5 Deliverables**:

* Full **offline support + sync**.
* **Global error handling & notifications**.
* **Universal links + QR support**.
* **Dark mode + localization (EN/NL)**.
* **Analytics + CI/CD improvements**.

---

