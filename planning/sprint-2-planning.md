# 📋 Agile Backlog — BrainfitSociety (React Native)

---

## 🏃 Sprint 2 — **Authentication & Registration**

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
* [ ] If token expired/invalid → clear storage → Login.
* [ ] Add loading animation during check.

**Acceptance Criteria**:

* ✅ Returning users with valid tokens → Home.
* ✅ Expired/invalid tokens → Login.

**Notes**:

* Use **SecureStorage** or **Keychain/Keystore** (not AsyncStorage) for tokens.
* Handle edge cases: app updates, revoked tokens.

---

### **US 2.2 — Login Flow**

**As a** user,
**I want** to log in with email + password,
**So that** I can access my account.

**Tasks**:

* [ ] Login UI (email, password, CTA buttons).
* [ ] Integrate with backend `/auth/login`.
* [ ] Show error on wrong password.
* [ ] Handle inactive accounts → redirect to Activation.
* [ ] Handle 2FA enabled → show Authenticator screen.

**Acceptance Criteria**:

* ✅ Valid login → Home.
* ✅ Invalid credentials → error.
* ✅ Inactive account → Activation flow.
* ✅ 2FA enabled → code required before Home.

**Notes**:

* Use **Form validation (yup/formik)**.
* Save token securely after login.
* Consider "Remember me" toggle for session length.

---

### **US 2.3 — Forgot Password**

**As a** user,
**I want** to reset my password via email,
**So that** I can regain access.

**Tasks**:

* [ ] Add “Forgot Password?” link on Login.
* [ ] Forgot Password screen: enter email.
* [ ] Call backend `/auth/forgot-password`.
* [ ] Show confirmation message.

**Acceptance Criteria**:

* ✅ Confirmation screen after sending reset link.
* ✅ Invalid email → error.
* ✅ Back button → Login screen.

**Notes**:

* Don’t reveal if account exists (security). Always return “If this email exists, we sent a reset link.”

---

### **US 2.4 — Account Activation**

**As a** user,
**I want** to activate my account with a code,
**So that** I can log in for the first time.

**Tasks**:

* [ ] Activation screen with code input.
* [ ] Validate code via `/auth/activate`.
* [ ] Add “Resend code” button.
* [ ] On success → Login.

**Acceptance Criteria**:

* ✅ Valid code → activated.
* ✅ Invalid code → error.
* ✅ Resend → mail sent.

**Notes**:

* Handle **token expiration** for activation links/codes.
* Consider limiting resend attempts.

---

### **US 2.5 — 2FA Support (Optional)**

**As a** user,
**I want** to verify with a 6-digit Authenticator code,
**So that** my account is more secure.

**Tasks**:

* [ ] 2FA input screen.
* [ ] Verify with backend.
* [ ] Handle wrong code gracefully.

**Acceptance Criteria**:

* ✅ Correct code → login success.
* ✅ Wrong code → error message.

**Notes**:

* This can be a **stretch goal** for Sprint 2, else Sprint 3.

---

## 📝 Epic: Registration

---

### **US 2.6 — Step 1: Account Info**

**As a** new user,
**I want** to enter my email + password + name,
**So that** I can create an account.

**Tasks**:

* [ ] Registration Step 1 screen.
* [ ] Fields: First name, Last name, Email, Password.
* [ ] Password strength validator.
* [ ] Email availability check.
* [ ] If email exists → popup: Login or Cancel.

**Acceptance Criteria**:

* ✅ Email already used → popup with 2 options.
* ✅ Strong password required.
* ✅ Info saved to backend.

**Notes**:

* Show password info tooltip.
* If popup → Login redirects to Login, Cancel keeps user in registration.

---

### **US 2.7 — Step 2: Account Activation**

**As a** new user,
**I want** to confirm my account with a code,
**So that** my account is verified.

**Tasks**:

* [ ] Activation screen (input for code).
* [ ] Call `/auth/activate`.
* [ ] Add resend code button.

**Acceptance Criteria**:

* ✅ Valid code → next step.
* ✅ Invalid code → error.
* ✅ Resend works.

**Notes**:

* Keep UI consistent with **Login activation** (reuse screen).

---

### **US 2.8 — Step 3: Subscription & Payment**

**As a** new user,
**I want** to select a subscription & pay,
**So that** I can access the app.

**Tasks**:

* [ ] Display 1, 3, 6 month plans (cards with pricing).
* [ ] Highlight default (3 months).
* [ ] Voucher code input.
* [ ] Calculate total (months × price – discount).
* [ ] Checkbox "Agree to terms" (mandatory).
* [ ] Pay button (enabled only after terms accepted).
* [ ] Integrate payment SDK (Apple/Google Pay or Stripe).

**Acceptance Criteria**:

* ✅ Correct price shown.
* ✅ Payment flow completes.
* ✅ Subscription stored in backend.

**Notes**:

* Show info popup (“Subscription auto-renews unless cancelled”).
* Terms & Conditions checkbox is blocking step.

---

### **US 2.9 — Step 4: Professional Validation (Conditional)**

**As a** professional user,
**I want** to validate my account,
**So that** I can unlock professional features.

**Tasks**:

* [ ] Additional form for professional users.
* [ ] Save professional details to backend.
* [ ] Re-check email duplicates.

**Acceptance Criteria**:

* ✅ Professional details saved.
* ✅ Duplicate emails handled.

**Notes**:

* Step 4 **only appears if user selected “Professional” in Step 2**.
* This can be postponed if business rules are not finalized.

---

## 📦 Sprint 2 Deliverable

* Full **Authentication + Registration + Payment** flow, working end-to-end.
* Covers:

  * Returning users (token check).
  * Login + Forgot Password.
  * New user Registration (Account Info → Activation → Subscription → Payment → optional Professional).
* Edge cases handled: duplicate emails, inactive accounts, expired codes, voucher discounts.

