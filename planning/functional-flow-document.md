# 🧭 **Detailed Functional Plan — BrainfitSociety (React Native)**

---

## 1️⃣ **App Shell & Core Experience**

* **Splash Screen**

  * Shows app logo.
  * Checks authentication state (`token + refresh validity`).
  * Branches:

    * ✅ Authenticated + Token valid → go to **Home/Dashboard**.
    * 🔄 Token expired → attempt silent refresh.
    * ❌ Not authenticated → go to **Login**.

* **Global System Features**

  * **Theming**: Light/Dark, system-aware, user-overridable.
  * **Global Loading**: Centralized loader (auto from async calls).
  * **Global Errors**:

    * API error → Snackbar.
    * Uncaught error → ErrorBoundary fallback screen.
  * **Offline Awareness**: Banner showing when device offline, with queued sync.
  * **Autosave Service**: Any form/test autosaves locally + syncs when online.
  * **Internationalization (i18n)**: English first, extensible to multi-language.
  * **Accessibility**: Font scaling, screen reader labels.

---

## 2️⃣ **Authentication & Account Lifecycle**

* **Login**

  * Input: Email + Password.
  * Actions:

    * ✅ Login success → check:

      * Account inactive → Activation Screen.
      * Account requires 2FA → 2FA Screen.
      * Account active → go to **Home**.
    * ❌ Invalid credentials → error toast.
  * Options: Forgot Password, Register.

* **Registration**

  * Step 1: Account Info (Email, Password).
  * Step 2: Personal Info (Name, Pro/Non-pro flag).
  * Step 3: Subscription & Payment (plan, voucher, process payment).
  * Step 4 (Pro only): Additional info (e.g. org ID).
  * Success → Activation Code Email → Activation Screen → Login.

* **Forgot Password**

  * Enter email → backend sends reset link.
  * Confirmation screen: “Check your email.”

* **Activation**

  * Input code from email.
  * ✅ Valid → account activated → Login.
  * ❌ Invalid → error → Retry/Resend.

* **2FA**

  * Input Authenticator/App code.
  * ✅ Correct → proceed to Home.
  * ❌ Wrong → error.

* **Account States**

  * Inactive → must activate.
  * Active, no subscription → lock premium flows until subscription added.
  * Locked (too many login failures) → show recovery steps.

---

## 3️⃣ **Home & Dashboard**

* **Entry**

  * First-time user → Welcome screen with CTA “Start Test”.
  * Returning user:

    * Draft Test exists → prompt to Resume or Discard.
    * Otherwise → Home Dashboard.

* **Dashboard Widgets**

  * Quick Access: Start Test, Resume Test, Emotional Thermometer.
  * Last Test Snapshot: date, main emotions.
  * Subscription Status (Active/Expiring/Inactive).
  * Favorites / Inspiration content shortcuts.

---

## 4️⃣ **Test Flow (Core App Journey)**

> All steps autosave. User can leave/resume.

### Step 1: Emotions

* Info screen explains purpose.
* Multi-select emotions (search + filters).
* Drag/drop to rank intensity.
* Confirm → save emotions.

### Step 2: Questions

* Info screen.
* Dynamic questionnaire (based on chosen emotions).
* Answer input + optional notes.
* Add/Delete custom question.
* Progress indicator.
* Save responses.

### Step 3: Behaviors

* Info screen.
* Suggested behaviors (from emotion set).
* User includes/excludes, adds notes.
* Add/Delete custom behavior.
* Save responses.

### Step 4: Summary & Completion

* Completion screen with animation 🎉.
* Recap:

  * Selected Emotions.
  * Q\&A.
  * Selected Behaviors.
* Each section editable (jump back to step).
* ✅ Save Test → stored in **My Tests**.
* Redirect → Dashboard.

---

## 5️⃣ **Account Management**

* **Profile**

  * Edit Name, Email, Phone, Address.
  * Postcode lookup → auto-fill address fields.
  * Password change (requires old password).
  * Delete account (irreversible).

* **My Tests**

  * List of completed tests (date, snapshot).
  * View details.
  * Download/Export as PDF.
  * Retake test.

* **Emotional Thermometer**

  * Shows current stage (1–6).
  * Info popup (toggle “Don’t show again”).

* **Invoices & Subscriptions**

  * Invoices tab:

    * List with amount/date.
    * Download/share.
  * Subscription tab:

    * Show active plan.
    * Cancel → stays valid until end of billing cycle.
    * Reactivate → resume billing.
    * Payment failures → retry/correct.

* **Settings**

  * Notification toggle.
  * 2FA toggle.
  * About BrainfitSociety.
  * Terms & Conditions.

---

## 6️⃣ **System Behaviors & Edge Cases**

* **Autosave everywhere**:

  * Registration draft.
  * Test progress.
  * Profile edits.
* **Offline-first**:

  * Work offline for tests.
  * Sync when reconnected.
* **Universal Links / Deep Links**:

  * Payment returns → correct screen.
  * Activation link → Activation screen.
  * Shared test link → opens test summary (if authorized).
* **Error Handling Patterns**:

  * API error → toast.
  * Form validation error → inline field error.
  * Network lost → offline banner, queue request.
* **Role Awareness**:

  * Professional vs Regular account.
  * Future-proof for admin dashboard.

---

## 7️⃣ **Developer Experience / Quality Gates**

* **Tooling**

  * ESLint + Prettier (format/lint).
  * Husky + lint-staged (pre-commit hooks).
  * Commitlint (conventional commits).
  * Jest + React Testing Library (unit/integration tests).
* **CI/CD Ready**

  * GitHub Actions / Expo EAS pipeline.
* **Config**

  * `.env` support for API keys & base URLs.
  * Config-driven theming (tokens).

---

# 📌 **Summary**

This plan is:

* **Robust** → covers edge cases (offline, errors, retries).
* **Optimized** → shared services/components (loader, snackbar, error boundary, selector).
* **Expandable** → can add new test flows, professional roles, content modules.
* **DRY** → common building blocks reused across flows.
* **Developer-friendly** → enforced code quality, consistent UI, smooth CI/CD.

