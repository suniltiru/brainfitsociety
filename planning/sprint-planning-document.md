

# 📋 **Agile Backlog for BrainfitSociety (React Native)**

---

## 🟣 Epic 1 — **App Foundation & Developer Experience**

**User Story 1.1 — As a developer, I want a clean and scalable project setup so the app is maintainable.**

* ✅ Tasks:

  * [ ] Initialize Expo TypeScript project.
  * [ ] Setup navigation (`@react-navigation/native` + stack).
  * [ ] Setup Redux Toolkit + RTK Query.
  * [ ] Add theming (`react-native-paper`) with light/dark modes.
  * [ ] Create project structure (src/app, src/features, src/components, etc.).

**User Story 1.2 — As a developer, I want enforced code quality so the codebase remains consistent.**

* ✅ Tasks:

  * [ ] Setup ESLint with React Native rules.
  * [ ] Setup Prettier with project config.
  * [ ] Add Husky + lint-staged pre-commit hooks.
  * [ ] Setup Commitlint with conventional commits.
  * [ ] Add basic GitHub Action for lint/test.

---

## 🟣 Epic 2 — **Core UX Framework**

**User Story 2.1 — As a user, I want to see a splash screen that decides if I’m logged in.**

* ✅ Tasks:

  * [ ] Implement Splash screen with branding.
  * [ ] Check token validity.
  * [ ] Branch navigation (Home if valid, Login if not).

**User Story 2.2 — As a user, I want consistent global feedback.**

* ✅ Tasks:

  * [ ] Implement global loading overlay.
  * [ ] Implement global snackbar/toast.
  * [ ] Implement error boundary fallback screen.
  * [ ] Implement offline banner (NetInfo).

**User Story 2.3 — As a user, I want theming that adapts to system preference.**

* ✅ Tasks:

  * [ ] Define light and dark theme palettes.
  * [ ] Wire Paper + Navigation theming.
  * [ ] Add future override setting in Settings.

---

## 🟣 Epic 3 — **Authentication & Account Lifecycle**

**User Story 3.1 — As a user, I want to log in securely.**

* ✅ Tasks:

  * [ ] Create Login screen UI.
  * [ ] Implement API call with RTK Query.
  * [ ] Handle wrong password, account inactive, account locked.
  * [ ] Navigate to Activation/2FA/Home depending on status.

**User Story 3.2 — As a user, I want to reset my password.**

* ✅ Tasks:

  * [ ] Create Forgot Password screen.
  * [ ] Hook up API call.
  * [ ] Show “check your email” confirmation.

**User Story 3.3 — As a new user, I want to register an account.**

* ✅ Tasks:

  * [ ] Build multi-step wizard: Account Info → Personal Info → Subscription/Payment → (Pro Extra).
  * [ ] Validate email uniqueness.
  * [ ] Store draft registration in AsyncStorage (resume later).
  * [ ] Process subscription payment (mock first, integrate Mollie/Stripe later).

**User Story 3.4 — As a new user, I must activate my account.**

* ✅ Tasks:

  * [ ] Build Activation screen (input code).
  * [ ] API validation.
  * [ ] Resend code option.

**User Story 3.5 — As a user with 2FA enabled, I must enter my code.**

* ✅ Tasks:

  * [ ] Build 2FA screen.
  * [ ] Validate code via API.

---

## 🟣 Epic 4 — **Home & Dashboard**

**User Story 4.1 — As a first-time user, I want a welcome screen with CTA.**

* ✅ Tasks:

  * [ ] Show welcome + “Start Test” button if no tests exist.

**User Story 4.2 — As a returning user, I want a dashboard with key widgets.**

* ✅ Tasks:

  * [ ] Dashboard layout with tabs/cards.
  * [ ] Resume Test card if draft exists.
  * [ ] Last Test Snapshot card.
  * [ ] Subscription status widget.
  * [ ] Emotional Thermometer quick link.

---

## 🟣 Epic 5 — **Test Engine**

**User Story 5.1 — As a user, I want to start and progress through a multi-step test.**

* ✅ Tasks:

  * [ ] Test Step engine (navigation between steps).
  * [ ] Autosave progress to storage + backend.

**User Story 5.2 — Step 1: Select and rank emotions.**

* ✅ Tasks:

  * [ ] Info screen template.
  * [ ] Searchable, filterable emotion list.
  * [ ] Multi-select with drag/drop ranking.
  * [ ] Confirm → save.

**User Story 5.3 — Step 2: Answer questions.**

* ✅ Tasks:

  * [ ] Info screen template.
  * [ ] Dynamic question list (from emotions).
  * [ ] Answer fields + notes.
  * [ ] Add/delete custom questions.
  * [ ] Progress indicator.

**User Story 5.4 — Step 3: Select behaviors.**

* ✅ Tasks:

  * [ ] Info screen template.
  * [ ] Suggested behavior list with include/exclude.
  * [ ] Add/delete behaviors.
  * [ ] Notes per behavior.

**User Story 5.5 — Step 4: Summary & Completion.**

* ✅ Tasks:

  * [ ] Recap screen with edit jumps.
  * [ ] Save final test to backend.
  * [ ] 🎉 Success animation.
  * [ ] Redirect to Dashboard.

---

## 🟣 Epic 6 — **Account & Subscriptions**

**User Story 6.1 — As a user, I want to manage my profile.**

* ✅ Tasks:

  * [ ] Edit fields (name, email, phone, address).
  * [ ] Postcode lookup → auto-fill.
  * [ ] Change password flow.
  * [ ] Delete account flow.

**User Story 6.2 — As a user, I want to view and manage my tests.**

* ✅ Tasks:

  * [ ] List completed tests.
  * [ ] View details.
  * [ ] Export PDF/share.
  * [ ] Retake test.

**User Story 6.3 — As a user, I want to track my emotional thermometer.**

* ✅ Tasks:

  * [ ] Show current stage (1–6).
  * [ ] Info popup (dismissable).

**User Story 6.4 — As a user, I want to manage my subscription & invoices.**

* ✅ Tasks:

  * [ ] Invoices list + PDF download.
  * [ ] Subscription status screen.
  * [ ] Cancel subscription → stays until end of billing cycle.
  * [ ] Reactivate subscription.
  * [ ] Retry failed payments.

**User Story 6.5 — As a user, I want to adjust app settings.**

* ✅ Tasks:

  * [ ] Notification toggle.
  * [ ] 2FA toggle.
  * [ ] About + Terms & Conditions.

---

## 🟣 Epic 7 — **System Enhancements**

**User Story 7.1 — As a user, I want offline support so I don’t lose work.**

* ✅ Tasks:

  * [ ] Cache test progress offline.
  * [ ] Sync queue when back online.

**User Story 7.2 — As a user, I want deep links to open the right place.**

* ✅ Tasks:

  * [ ] Activation links → Activation screen.
  * [ ] Payment return → Subscription status.
  * [ ] Shared test link → My Test detail.

**User Story 7.3 — As a product team, I want analytics to track usage.**

* ✅ Tasks:

  * [ ] Hook navigation events.
  * [ ] Track test starts/completions/drop-offs.
  * [ ] Track subscription conversions.

---

# 🛠 Suggested Sprint Breakdown

* **Sprint 1**: Epic 1 + Epic 2 basics (splash, global loader/snackbar, theming).
* **Sprint 2**: Auth flow (Login, Registration, Activation, Forgot Password).
* **Sprint 3**: Home Dashboard + Welcome experience.
* **Sprint 4**: Test Engine (Step 1–4 with autosave).
* **Sprint 5**: Account & Subscription management.
* **Sprint 6**: System enhancements (offline, deep links, analytics).
* **Sprint 7**: Polish + QA (animations, accessibility, i18n, performance).

---



Perfect ✅ Let’s create a **bird’s-eye view roadmap** for **BrainfitSociety**, covering all **Sprints 0 → 10**.
This will read like a **strategic development timeline**, where each sprint builds on the previous.

---

# 🧭 BrainfitSociety — High-Level Roadmap (Sprints 0 → 10)

---

## 🔧 Sprint 0 — Foundation & Tooling

* Setup repo, CI/CD, Husky, Prettier, ESLint, Git hooks.
* Define architecture (React Native + Redux Toolkit + React Navigation).
* Theming (dark/light), typography, design system.
* Common UI components (buttons, forms, inputs, loaders).

---

## 🔑 Sprint 1 — App Entry & Authentication

* Splash screen with auth check.
* Login, Registration, Forgot Password.
* Account activation & 2FA.
* Basic error handling, loading states.

---

## 📝 Sprint 2 — Registration & Subscription

* Multi-step registration (account → personal info → payment).
* Subscription purchase (Google/Apple Pay, Mollie).
* Voucher codes & discounts.
* Payment success → Welcome screen.

---

## 🏠 Sprint 3 — Welcome & Home Dashboard

* First-time login: welcome + CTA to start test.
* Returning users: continue/reset active test.
* Home dashboard with tabs (Overview, Favorites, My Account).
* Entry points: Tests, Inspiration, Information.

---

## 🧪 Sprint 4 — Test Flow (Core Experience)

* Step 1: Emotions (selection + prioritization).
* Step 2: Questions (dynamic based on emotions).
* Step 3: Behaviors (suggested + notes).
* Step 4: Summary & Completion.
* Autosave per step + Resume test.
* My Tests list & PDF export.

---

## ⚙️ Sprint 5 — System Behaviors & Reliability

* Universal links (payment returns, deep links).
* Offline mode (tests cached locally, sync later).
* Centralized error handling.
* Notifications (reminders, alerts).

---

## 👩‍⚕️ Sprint 6 — Professional Features (Psychologists/Admins)

* Professional accounts with admin panel.
* Client management: invite, assign, view test history.
* Professional insights dashboards.
* Secure messaging & notes.

---

## 📊 Sprint 7a — Insights & Analytics (Users)

* Emotional Thermometer (1–6 scale).
* Insights dashboard (charts, history, patterns).
* Recommendations (articles, exercises).
* AI-driven personalized inspiration.

## 📈 Sprint 7b — Insights & Analytics (Professionals)

* Client dashboards with aggregated insights.
* Compare across time ranges.
* Export reports (PDF/CSV).
* AI-assist: suggestion of interventions.

---

## 🏢 Sprint 8 — Partnerships & Research

* University/research mode (data pseudonymization).
* Controlled study mode (group testing).
* Export raw data for research (GDPR/HIPAA ready).
* Partner onboarding (clinics, companies).

---

## 🤖 Sprint 9 — Enterprise, AI Expansion & Internationalization

* Enterprise dashboard (multi-org, role-based).
* SSO + SCIM integration.
* White-labeling (custom branding).
* AI chat assistant (therapy companion MVP).
* AI professional tools (session summaries, intervention suggestions).
* Predictive insights engine.
* i18n (EN, DE, NL), regional subscriptions & payments.
* Compliance upgrades (HIPAA, GDPR).

---

## 💰 Sprint 10 — Monetization & Ecosystem Expansion

* Tiered subscription models (Free, Premium, Pro, Enterprise).
* In-app purchases (add-ons, premium content).
* Ads & sponsorships (for free tier).
* Content marketplace (professionals sell guides/exercises).
* API marketplace (research, wellness apps).
* Therapist/coach directory with booking.
* Community features (groups, sharing, gamification).

---

# 📅 Timeline View

* **Phase 1 (MVP, \~Sprints 0–4)** → Foundation + Core Test Flow (user app working).
* **Phase 2 (Reliability & Pro, \~Sprints 5–6)** → Autosave, offline, pro features.
* **Phase 3 (Insights & Growth, \~Sprints 7–8)** → Analytics, research, partnerships.
* **Phase 4 (Enterprise & AI, \~Sprint 9)** → Enterprise clients + AI-powered experiences + global reach.
* **Phase 5 (Ecosystem, \~Sprint 10)** → Marketplace, monetization scaling, community ecosystem.

---

⚖️ This gives investors, stakeholders, and the dev team a **clear product journey**:

* **MVP in Phase 1**
* **Professional adoption in Phase 2**
* **Engagement & insights in Phase 3**
* **Enterprise & AI dominance in Phase 4**
* **Full ecosystem & monetization in Phase 5**

---

👉 Do you want me to now **map each Phase to an estimated timeline (e.g., Q1–Q4)** for a **12–18 month rollout**, so it’s investor-ready?
