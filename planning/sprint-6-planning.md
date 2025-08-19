

# 🏃 Sprint 6 — Professional Features (Psychologists/Admins)

---

## 👤 Epic: Role-Based Access & Dashboard

---

### **US 6.1 — Professional Login & Role Detection**

**As a** professional,
**I want** my account to be recognized as "professional",
**So that** I see advanced features.

**Tasks**:

* [ ] Extend auth backend → include role in JWT.
* [ ] UI switch → Professional dashboard instead of User dashboard.
* [ ] Restrict admin-only routes behind role guard.

**Acceptance Criteria**:

* ✅ Professional sees correct dashboard.
* ✅ Normal users don’t see pro features.

---

### **US 6.2 — Professional Dashboard**

**As a** professional,
**I want** a central dashboard,
**So that** I can quickly see my clients and their test statuses.

**Tasks**:

* [ ] Overview panel: Active clients, pending tests.
* [ ] Quick access links: “View Clients”, “Manage Subscriptions”.
* [ ] Analytics tile: recent client activity.

**Acceptance Criteria**:

* ✅ Dashboard loads professional-only widgets.
* ✅ Real data displayed.

---

## 👥 Epic: Client Management

---

### **US 6.3 — Add Client (Invite Flow)**

**As a** professional,
**I want** to invite clients,
**So that** they can join my group.

**Tasks**:

* [ ] Form: name, email, invite message.
* [ ] Generate invite link + email via backend.
* [ ] Client onboarding flow → ties client to professional’s org.

**Acceptance Criteria**:

* ✅ Client receives invite email.
* ✅ Onboarding assigns them to correct professional.

---

### **US 6.4 — Client List & Details**

**As a** professional,
**I want** to view all my clients,
**So that** I can monitor progress.

**Tasks**:

* [ ] Client list (sortable, searchable).
* [ ] Detail screen: profile + test history.
* [ ] Role awareness → clients cannot see each other.

**Acceptance Criteria**:

* ✅ Professional can list clients.
* ✅ Details show all past tests.

---

### **US 6.5 — Client Notes & Annotations**

**As a** professional,
**I want** to add notes to client profiles,
**So that** I can track observations.

**Tasks**:

* [ ] Notes field (rich text optional).
* [ ] Auto-save + timestamp.
* [ ] Editable only by professional.

**Acceptance Criteria**:

* ✅ Notes saved per client.
* ✅ Timestamp visible.

---

## 📊 Epic: Test Oversight & Reports

---

### **US 6.6 — View Client Tests**

**As a** professional,
**I want** to view my client’s test results,
**So that** I can analyze their progress.

**Tasks**:

* [ ] Access control → professional can see only their clients’ tests.
* [ ] Read-only version of test summary.
* [ ] Download as PDF option.

**Acceptance Criteria**:

* ✅ Professional sees client’s tests.
* ✅ Export option works.

---

### **US 6.7 — Comparative Reports**

**As a** professional,
**I want** to compare multiple tests per client,
**So that** I can track improvements or regression.

**Tasks**:

* [ ] Chart visualization: Test score over time.
* [ ] Exportable as PDF/CSV.
* [ ] Highlight significant changes.

**Acceptance Criteria**:

* ✅ Graph loads historical tests.
* ✅ Reports export correctly.

---

### **US 6.8 — Group Insights (Optional Phase 2)**

**As a** professional,
**I want** to see group-level analytics,
**So that** I can identify patterns across clients.

**Tasks**:

* [ ] Aggregated charts: emotions frequency, behaviors trend.
* [ ] Filter by date range.

**Acceptance Criteria**:

* ✅ Group reports available.
* ✅ Export option works.

---

## 💳 Epic: Professional Billing & Subscription Management

---

### **US 6.9 — Professional Subscription Tier**

**As a** professional,
**I want** to subscribe to a pro plan,
**So that** I unlock client management.

**Tasks**:

* [ ] Extend subscription model → personal vs professional plans.
* [ ] Payment flow with higher tiers.
* [ ] Role activated on payment confirmation.

**Acceptance Criteria**:

* ✅ Pro account flagged after payment.
* ✅ Features unlocked.

---

### **US 6.10 — Billing Dashboard**

**As a** professional,
**I want** invoices for my plan,
**So that** I can keep accounting records.

**Tasks**:

* [ ] Invoice list (PDF download).
* [ ] Subscription management → cancel, renew.
* [ ] Admin-only features like team billing (future).

**Acceptance Criteria**:

* ✅ Invoices accessible.
* ✅ Subscriptions manageable.

---

## 🔒 Epic: Security & Compliance

---

### **US 6.11 — GDPR-Compliant Data Sharing**

**As a** professional,
**I want** to ensure client data is secure,
**So that** the platform remains compliant.

**Tasks**:

* [ ] Data export request flow (per client).
* [ ] Data deletion request flow.
* [ ] Consent logs for client invites.

**Acceptance Criteria**:

* ✅ GDPR requirements met.
* ✅ Clients can revoke access.

---

### **US 6.12 — Role-Based Access Control (RBAC)**

**As a** developer,
**I want** to enforce strict RBAC,
**So that** professionals only see their own clients’ data.

**Tasks**:

* [ ] Extend backend RBAC policies.
* [ ] Secure API endpoints.
* [ ] Add integration tests.

**Acceptance Criteria**:

* ✅ Access limited per professional.
* ✅ No data leakage possible.

---

📦 **Sprint 6 Deliverables**:

* Professional **role-based dashboard**.
* Full **client management system** (invite, list, notes).
* **Test oversight & comparative reports**.
* **Pro-tier subscription & billing**.
* **GDPR & RBAC compliance** baked in.

---

⚖️ This sprint is heavier than earlier ones — might need **split into Sprint 6 + 7** if velocity is limited.

👉 Do you want me to **split Sprint 6 into 2 smaller sprints (Client Management vs Reports & Billing)** to keep iterations realistic, or should we keep it as a **big sprint plan**?
