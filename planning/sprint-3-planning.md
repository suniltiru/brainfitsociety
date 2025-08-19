

# 🏃 Sprint 3 — Home & Test Flow

---

## 🏠 Epic: Home & Dashboard

---

### **US 3.1 — Welcome Screen**

**As a** first-time user,
**I want** a friendly welcome with CTA,
**So that** I know where to start.

**Tasks**:

* [ ] Detect first login (no test yet).
* [ ] Show welcome message + “Start Test” button.
* [ ] Returning users skip this → Dashboard.

**Acceptance Criteria**:

* ✅ First login → Welcome screen.
* ✅ Returning users → Dashboard.

---

### **US 3.2 — Test In-Progress Handling**

**As a** user,
**I want** to resume or cancel a test,
**So that** I don’t lose progress.

**Tasks**:

* [ ] Detect unfinished test in local/remote storage.
* [ ] Prompt with options: **Continue** or **Cancel**.
* [ ] Cancel clears partial data.

**Acceptance Criteria**:

* ✅ Resuming works correctly.
* ✅ Cancelling clears data.

---

### **US 3.3 — Home Dashboard**

**As a** user,
**I want** a central place to navigate,
**So that** I can access all features.

**Tasks**:

* [ ] Tabs: **Overview, Favorites, My Account**.
* [ ] Quick access tiles: Tests, Inspiration, Information, Activation content.
* [ ] Show last test summary if available.

**Acceptance Criteria**:

* ✅ Dashboard loads with user-specific content.
* ✅ Tabs and quick links functional.

---

## 🧩 Epic: Test Flow (Multi-Step)

---

### **US 3.4 — Step 1: Emotions**

**As a** user,
**I want** to select and prioritize emotions,
**So that** I can express how I feel.

**Tasks**:

* [ ] Info screen explaining emotions step.
* [ ] Searchable/sortable list of emotions.
* [ ] Selected emotions move to a panel.
* [ ] Drag/drop ranking by intensity.
* [ ] Confirm before finalizing.

**Acceptance Criteria**:

* ✅ Emotions can be added/removed.
* ✅ Ranking works correctly.
* ✅ Autosave state.

---

### **US 3.5 — Step 2: Questions**

**As a** user,
**I want** to answer dynamic questions based on emotions,
**So that** I can reflect on them.

**Tasks**:

* [ ] Info screen for context.
* [ ] Generate dynamic questions.
* [ ] Answer + Notes per question.
* [ ] Add/Delete question option.
* [ ] Progress bar for completion.

**Acceptance Criteria**:

* ✅ At least one answer required.
* ✅ Autosave on each answer.
* ✅ Completion moves to Step 3.

---

### **US 3.6 — Step 3: Behaviors**

**As a** user,
**I want** to select relevant behaviors,
**So that** I can see how emotions translate into actions.

**Tasks**:

* [ ] Info screen for context.
* [ ] Suggested behaviors list.
* [ ] ✔/✖ selection per behavior.
* [ ] Add/Delete behavior.
* [ ] Notes field.

**Acceptance Criteria**:

* ✅ Selections saved.
* ✅ Notes persisted.
* ✅ Autosave works.

---

### **US 3.7 — Step 4: Summary & Completion**

**As a** user,
**I want** a recap of my test,
**So that** I can review before saving.

**Tasks**:

* [ ] Completion screen with animation 🎉.
* [ ] Recap: Emotions, Questions, Behaviors.
* [ ] Editable sections → go back to respective step.
* [ ] Save final test.
* [ ] Redirect to Dashboard.

**Acceptance Criteria**:

* ✅ All data shown correctly.
* ✅ Editing works by navigating back.
* ✅ Saved test visible in **My Tests**.

---

## ⚙️ Epic: System Behaviors (Test Context)

---

### **US 3.8 — Autosave**

**As a** user,
**I want** my progress to be saved at each step,
**So that** I can resume later.

**Tasks**:

* [ ] Hook into form state changes.
* [ ] Save to local storage + sync with backend.
* [ ] On app relaunch, load last state.

**Acceptance Criteria**:

* ✅ Resuming restores exact state.
* ✅ Cancelling clears partial test.

---

📦 **Sprint 3 Deliverable:**

* Complete **Home + Test Flow** with **autosave & resume**.
* Fully interactive emotions → questions → behaviors → summary journey.
* Dashboard with first-time welcome and in-progress handling.

---

