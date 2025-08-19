

# 🏃 Sprint 4 — Account Management & Extras

This sprint covers everything beyond authentication & testing: **profile, past tests, subscriptions, invoices, thermometer, and settings**.

---

## 👤 Epic: Profile Management

---

### **US 4.1 — View/Edit Profile**

**As a** user,
**I want** to see and edit my details,
**So that** I can keep them up to date.

**Tasks**:

* [ ] Create Profile screen with editable fields: name, email, phone, address.
* [ ] Address lookup: Postcode + House Number → auto-fill city/street.
* [ ] Save with validation.

**Acceptance Criteria**:

* ✅ Data fetched from backend.
* ✅ Editing updates profile.
* ✅ Address lookup autofills correctly.

---

### **US 4.2 — Change Password**

**As a** user,
**I want** to change my password,
**So that** I can keep my account secure.

**Tasks**:

* [ ] Form: current password + new password (with rules).
* [ ] Confirm before updating.
* [ ] Show success/error.

**Acceptance Criteria**:

* ✅ Wrong current password → error.
* ✅ New password saved.

---

## 🧪 Epic: My Tests

---

### **US 4.3 — View Completed Tests**

**As a** user,
**I want** to see my past tests,
**So that** I can track my progress.

**Tasks**:

* [ ] Fetch list of completed tests.
* [ ] Show date + short summary.
* [ ] Option: open details view.

**Acceptance Criteria**:

* ✅ Completed tests listed.
* ✅ Opening shows details.

---

### **US 4.4 — Export & Share**

**As a** user,
**I want** to download/share my test as PDF,
**So that** I can keep or share results.

**Tasks**:

* [ ] PDF export (native library).
* [ ] Share via OS share sheet.

**Acceptance Criteria**:

* ✅ Exported PDF readable.
* ✅ Share works on iOS/Android.

---

### **US 4.5 — Retake Test**

**As a** user,
**I want** to redo a test,
**So that** I can compare results over time.

**Tasks**:

* [ ] “Retake” button → starts new test flow.
* [ ] Old test stays in history.

**Acceptance Criteria**:

* ✅ Retake creates new entry.
* ✅ Old one remains intact.

---

## 📊 Epic: Emotional Thermometer

---

### **US 4.6 — Emotional Thermometer**

**As a** user,
**I want** to see my current stage (1–6),
**So that** I understand my mental health.

**Tasks**:

* [ ] Visual thermometer UI.
* [ ] Info popup with explanation/story.
* [ ] Toggle “Don’t show again” saved in preferences.

**Acceptance Criteria**:

* ✅ Thermometer visible on dashboard.
* ✅ Popup only shown if not dismissed.

---

## 💳 Epic: Invoices & Subscriptions

---

### **US 4.7 — View Invoices**

**As a** user,
**I want** to view my invoices,
**So that** I can track my payments.

**Tasks**:

* [ ] Fetch invoice list.
* [ ] Show amount + date + download option.

**Acceptance Criteria**:

* ✅ All invoices listed.
* ✅ Download works.

---

### **US 4.8 — Manage Subscription**

**As a** user,
**I want** to see/cancel/reactivate my subscription,
**So that** I can control my billing.

**Tasks**:

* [ ] Show subscription status: Active / Inactive.
* [ ] Cancel → confirmation + rule: remains active until paid period ends.
* [ ] Restriction: cannot cancel if active jobs assigned.
* [ ] Reactivate → backend call to restart billing.

**Acceptance Criteria**:

* ✅ Cancel respects restrictions.
* ✅ Reactivate works.

---

## ⚙️ Epic: Settings

---

### **US 4.9 — Notifications & 2FA**

**As a** user,
**I want** to toggle notifications and 2FA,
**So that** I control security and reminders.

**Tasks**:

* [ ] Notification toggle → stored in backend.
* [ ] 2FA toggle → reconfigures account.

**Acceptance Criteria**:

* ✅ Toggle persists state.
* ✅ Backend reflects changes.

---

### **US 4.10 — Remove Account**

**As a** user,
**I want** to delete my account,
**So that** I have full control.

**Tasks**:

* [ ] Confirmation dialog (irreversible).
* [ ] Delete request to backend.
* [ ] Log user out.

**Acceptance Criteria**:

* ✅ Account deleted permanently.
* ✅ User logged out.

---

### **US 4.11 — About & Terms**

**As a** user,
**I want** to read about the app, terms & conditions,
**So that** I understand the product.

**Tasks**:

* [ ] Static page for about.
* [ ] Static page for terms.

**Acceptance Criteria**:

* ✅ Content loads properly.

---

📦 **Sprint 4 Deliverable**:

* Full account management suite: Profile, Tests, Subscription, Invoices, Settings, Emotional Thermometer.
* Export/share functionality for tests.

---

# 🏗 Technical Architecture for Test Flow

Before Sprint 3 implementation, we need a **robust architecture**:

---

## 1. **Navigation Flow**

* Use **React Navigation** (stack + bottom tabs).
* **Stack Navigator** for Test Flow (multi-step).
* **Bottom Tabs** for Dashboard (Overview, Favorites, My Account).
* **Modal Stack** for things like PDF preview, confirmation dialogs.

---

## 2. **State Management**

* Use **Redux Toolkit** (with slices per domain).
* Slices:

  * `authSlice` → login state, tokens.
  * `userSlice` → profile, subscription, invoices.
  * `testSlice` → active test (emotions, questions, behaviors, summary).
* Use **Redux Persist** for local storage (AsyncStorage backend).
* Autosave = on every state update → persisted automatically.

---

## 3. **Autosave & Resume**

* Each test step updates `testSlice`.
* Middleware persists state immediately to AsyncStorage.
* On app start:

  * If `testSlice.activeTest` exists → prompt user: Resume or Cancel.
  * Cancel → clears `testSlice.activeTest`.

---

## 4. **Backend Sync**

* On save step → push data to backend API.
* Strategy:

  * **Local-first** (write to Redux + persist immediately).
  * **Background sync** (use `redux-saga` or `RTK Query` for retries if offline).
  * Ensure idempotency (test IDs stable until completion).

---

## 5. **Data Model**

```ts
type Emotion = {
  id: string;
  name: string;
  intensity: number;
};

type Question = {
  id: string;
  text: string;
  answer: string;
  notes?: string;
};

type Behavior = {
  id: string;
  description: string;
  included: boolean;
  notes?: string;
};

type Test = {
  id: string;
  step: 1 | 2 | 3 | 4;
  emotions: Emotion[];
  questions: Question[];
  behaviors: Behavior[];
  completed: boolean;
  updatedAt: string;
};
```

---

## 6. **UI/UX Details**

* **Loading States**: global loader component, integrated into Redux.
* **Error Handling**: centralized error boundary + toast/snackbar.
* **Theming**: `styled-components` or `react-native-paper` with light/dark support.
* **Animations**: Lottie for success/completion.
* **Forms**: `react-hook-form` + Yup validation.

---

## 7. **Expandability**

* Future “Professional Features” can plug into new `adminSlice`.
* Test Flow can extend with Step 5+ easily → modular step-based components.
* Subscriptions/payments are isolated in their own slice for easy replacement.


