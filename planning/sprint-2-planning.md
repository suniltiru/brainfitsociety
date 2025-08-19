# 📋 Agile Backlog for BrainfitSociety (React Native)

---

## 🏃 Sprint 2 — **Authentication & Account Setup**

### **Epic: Authentication**

* **US 2.1 — Splash Auth Check**

  * If token exists → auto-login.
  * If expired/invalid → logout → Login screen.
  * ✅ Test with mock backend.
* **US 2.2 — Login Flow**

  * Email + Password login.
  * Handle wrong password, inactive account, etc.
  * Integrate with API.
* **US 2.3 — Forgot Password**

  * Enter email → backend sends reset link.
  * Show success/error message.
* **US 2.4 — Account Activation**

  * Enter activation code.
  * Resend mail option.
* **US 2.5 — 2FA Support** (optional for later).

### **Epic: Registration**

* **US 2.6 — Step 1: Account Info**

  * Email + password validation.
  * Check email availability.
* **US 2.7 — Step 2: Personal Info**

  * First name, last name, professional flag.
  * Handle duplicate email conflict.
* **US 2.8 — Step 3: Subscription & Payment**

  * Choose subscription, apply voucher, calculate price.
  * Payment via Stripe/Apple/Google Pay.
* **US 2.9 — Step 4 (Professionals only)**

  * Validate professional account.

📦 Deliverable: Full login + signup flow (with fake payment in dev).

---

## 🏃 Sprint 3 — **Home & Dashboard**

### **Epic: Welcome & Home**

* **US 3.1 — First-time login flow**

  * Welcome message + CTA: Start Test.
* **US 3.2 — Returning users**

  * Continue test prompt if unfinished.
  * Cancel test resets data.
* **US 3.3 — Home Dashboard UI**

  * Tabs: Overview, Favorites, My Account.
  * Placeholder content for each.

📦 Deliverable: Navigable home with test entry point.

---

## 🏃 Sprint 4 — **Test Flow (Core Feature)**

### **Epic: Multi-step Test**

* **US 4.1 — Step 1: Emotions**

  * Info screen.
  * Select emotions (search + sort).
  * Prioritize with drag & drop.
* **US 4.2 — Step 2: Questions**

  * Dynamic question list.
  * Add/Delete + notes.
  * Progress bar.
* **US 4.3 — Step 3: Behavior**

  * Suggested behaviors.
  * Include/exclude + notes.
* **US 4.4 — Step 4: Summary & Completion**

  * Recap with edit option.
  * Save test to DB.
  * Redirect to dashboard.

📦 Deliverable: Fully working multi-step test with autosave.

---

## 🏃 Sprint 5 — **Account Management**

### **Epic: Profile**

* **US 5.1 — Edit profile** (name, email, phone, address).
* **US 5.2 — Address lookup** (postcode + house number → autofill).
* **US 5.3 — Change password** (requires current).

### **Epic: My Tests**

* **US 5.4 — List completed tests** with dates.
* **US 5.5 — Download/share test as PDF.**
* **US 5.6 — Retake test** option.

### **Epic: Emotional Thermometer**

* **US 5.7 — Stage 1–6 visualization.**
* **US 5.8 — Info popup with “don’t show again” toggle.**

📦 Deliverable: Functional profile + tests section.

---

## 🏃 Sprint 6 — **Subscriptions & Payments**

### **Epic: Invoices**

* **US 6.1 — List invoices** (amount, date).
* **US 6.2 — Download invoice.**

### **Epic: Subscriptions**

* **US 6.3 — Show subscription status.**
* **US 6.4 — Cancel subscription flow.**

  * Active until end of paid period.
* **US 6.5 — Reactivate subscription flow.**

📦 Deliverable: Subscription & billing section.

---

## 🏃 Sprint 7 — **Settings & Security**

### **Epic: Settings**

* **US 7.1 — Toggle notifications.**
* **US 7.2 — Toggle 2FA.**
* **US 7.3 — Remove account (irreversible).**
* **US 7.4 — About, Terms & Conditions.**

📦 Deliverable: Complete settings section.

---

## 🏃 Sprint 8 — **System Behaviors & Polish**

### **Epic: Cross-Cutting Features**

* **US 8.1 — Autosave** (test progress).
* **US 8.2 — Deep links & universal links** (payment return).
* **US 8.3 — Error handling** (global + per-feature).
* **US 8.4 — Role awareness** (future professional features).

📦 Deliverable: Production-ready app foundation with resilience.

---

# 🛠 Future Epics (Post-MVP)

* Offline mode & sync.
* Push notifications.
* Professional/Admin dashboards.
* Gamification (badges, streaks).

---



# 🏃 Sprint 2 — Authentication & Registration

---

## 🔑 Epic: Authentication

---

### **US 2.1 — Splash Auth Check**

**As a** user,
**I want** the app to check my auth status on launch,
**So that** I can be taken to the right screen immediately.

**Tasks**:

* [ ] Implement token check (secure storage).
* [ ] If token valid → navigate to Home.
* [ ] If token expired/invalid → navigate to Login.
* [ ] Add loading animation while checking.

**Acceptance Criteria**:

* ✅ Returning users with valid tokens see Home without login.
* ✅ Invalid/expired token clears storage → Login screen.

---

### **US 2.2 — Login Flow**

**As a** user,
**I want** to log in with email + password,
**So that** I can access my account.

**Tasks**:

* [ ] Create Login UI (email, password, CTA buttons).
* [ ] Integrate with backend `/auth/login`.
* [ ] Show error on wrong password.
* [ ] Handle inactive accounts → redirect to Activation.
* [ ] Handle 2FA enabled → show Authenticator screen.

**Acceptance Criteria**:

* ✅ Valid login → Home screen.
* ✅ Invalid credentials → error message.
* ✅ Inactive → Activation flow.
* ✅ 2FA → Prompt for code before Home.

---

### **US 2.3 — Forgot Password**

**As a** user,
**I want** to reset my password via email,
**So that** I can regain access.

**Tasks**:

* [ ] Add “Forgot Password?” link.
* [ ] Forgot Password screen: enter email.
* [ ] Call backend `/auth/forgot-password`.
* [ ] Show confirmation message.

**Acceptance Criteria**:

* ✅ Email sent confirmation appears.
* ✅ Invalid email → error.
* ✅ Back button → Login screen.

---

### **US 2.4 — Account Activation**

**As a** user,
**I want** to activate my account with a code,
**So that** I can log in for the first time.

**Tasks**:

* [ ] Activation screen with input for code.
* [ ] Validate with backend `/auth/activate`.
* [ ] Add “Resend code” button.
* [ ] On success → redirect to Login.

**Acceptance Criteria**:

* ✅ Valid code → account activated.
* ✅ Invalid code → error shown.
* ✅ Resend code works.

---

### **US 2.5 — 2FA Support**

**As a** user,
**I want** to verify with an Authenticator app code,
**So that** my account is secure.

**Tasks**:

* [ ] 2FA input screen (6-digit code).
* [ ] Verify code with backend.
* [ ] Handle wrong code gracefully.

**Acceptance Criteria**:

* ✅ Correct code → login success.
* ✅ Wrong code → error.

---

## 📝 Epic: Registration

---

### **US 2.6 — Step 1: Account Info**

**As a** new user,
**I want** to enter email + password,
**So that** I can create an account.

**Tasks**:

* [ ] Registration Step 1 screen.
* [ ] Validate password strength.
* [ ] Check email availability.

**Acceptance Criteria**:

* ✅ Email already used → show popup.
* ✅ Strong password required.

---

### **US 2.7 — Step 2: Personal Info**

**As a** new user,
**I want** to enter my name and professional status,
**So that** my account is personalized.

**Tasks**:

* [ ] Form for first name, last name, professional flag.
* [ ] If email conflict → popup: “Login or Cancel”.

**Acceptance Criteria**:

* ✅ Info saved successfully.
* ✅ Email conflict handled.

---

### **US 2.8 — Step 3: Subscription & Payment**

**As a** new user,
**I want** to choose a subscription and pay,
**So that** I can unlock access.

**Tasks**:

* [ ] Subscription selection (1, 3, 6 months).
* [ ] Voucher field (optional).
* [ ] Calculate total (months × price – discount).
* [ ] Integrate with payment SDK (Stripe/Apple/Google Pay).
* [ ] Popup explaining auto-renew.

**Acceptance Criteria**:

* ✅ Price calculated correctly.
* ✅ Payment flow works.
* ✅ Subscription stored in backend.

---

### **US 2.9 — Step 4 (Professionals Only)**

**As a** professional user,
**I want** my account validated,
**So that** I can access special features.

**Tasks**:

* [ ] Additional form if professional flag = true.
* [ ] Validate duplicate email logic again.

**Acceptance Criteria**:

* ✅ Professional details saved.
* ✅ Duplicate email handled.

---

📦 **Sprint 2 Deliverable:**

* Full **auth + registration + payment** flow working end-to-end.
* All edge cases (inactive, invalid, duplicate, 2FA) handled.

---

