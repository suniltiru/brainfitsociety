
# 🏃 Sprint 1 — **App Foundation & UX Core**

## 🎯 Goal

Deliver a **scaffolded React Native app** with theming, navigation, Redux, and global UI feedback (loading, errors, snackbar).
Dev workflow should enforce **linting, formatting, and commit rules**.

---

## ✅ User Stories + Acceptance Criteria

---

### **US 1.1 — Project Initialization**

**As a developer, I want a clean and scalable RN project so I can build features easily.**

* **Acceptance Criteria**

  * Expo project with TypeScript is initialized.
  * Folder structure enforces separation of concerns (features, components, store, navigation).
  * Basic App.tsx uses theme + navigation.

* **Tasks**

  * [ ] `npx create-expo-app brainfit --template expo-template-blank-typescript`
  * [ ] Install dependencies:

    * `@react-navigation/native @react-navigation/native-stack`
    * `react-native-paper` (theming + UI)
    * `@reduxjs/toolkit react-redux`
    * `react-native-safe-area-context react-native-screens` (navigation deps)
  * [ ] Setup folder structure:

    ```
    src/
      app/        # Root setup (App, Providers)
      features/   # Each feature (auth, test, subscription, etc.)
      navigation/ # Navigation config
      components/ # Shared UI components (Loader, Snackbar, etc.)
      store/      # Redux slices & RTK query
      theme/      # Theme config
    ```
  * [ ] Wrap `App.tsx` in Providers (Redux + Paper + Navigation).

---

### **US 1.2 — Theming**

**As a user, I want the app to adapt to light/dark mode so it feels natural on my device.**

* **Acceptance Criteria**

  * App respects system theme (dark/light).
  * Components automatically adapt.
  * User override possible later (not in this sprint).

* **Tasks**

  * [ ] Create `theme/light.ts` & `theme/dark.ts` with Paper + Navigation colors.
  * [ ] Use `useColorScheme()` to detect system theme.
  * [ ] Provide theme to `PaperProvider` and `NavigationContainer`.
  * [ ] Create `ThemeProvider` wrapper in `app/providers/ThemeProvider.tsx`.

---

### **US 1.3 — Navigation**

**As a user, I want structured navigation so I can move between screens.**

* **Acceptance Criteria**

  * Navigation stack works.
  * Screens: Splash, Login (empty for now), Home (empty for now).
  * Splash decides navigation (placeholder auth check).

* **Tasks**

  * [ ] Setup `navigation/RootNavigator.tsx` with Stack Navigator.
  * [ ] Add `SplashScreen`, `LoginScreen`, `HomeScreen`.
  * [ ] Implement fake auth check (timeout + random boolean).

---

### **US 1.4 — Global UX Feedback**

**As a user, I want consistent loading & error handling so I understand the app state.**

* **Acceptance Criteria**

  * Global **loading overlay** available anywhere.
  * Global **snackbar** for success/error messages.
  * Global **error boundary** shows fallback screen on crash.

* **Tasks**

  * [ ] Create `components/LoaderOverlay.tsx` (full-screen spinner).
  * [ ] Create `components/AppSnackbar.tsx`.
  * [ ] Add Redux slice `uiSlice` to control loading & snackbar.
  * [ ] Wrap `App.tsx` in `ErrorBoundary`.

---

### **US 1.5 — Developer Workflow**

**As a developer, I want enforced linting, formatting, and git hooks so the codebase stays consistent.**

* **Acceptance Criteria**

  * ESLint + Prettier set up with project rules.
  * Husky runs pre-commit hooks (lint + prettier + tests).
  * Conventional commits enforced.
  * GitHub Actions CI checks lint & test.

* **Tasks**

  * [ ] Install ESLint + Prettier configs (`eslint-config-universe`, `prettier`).
  * [ ] Create `.eslintrc.js` + `.prettierrc`.
  * [ ] Install Husky + lint-staged (`husky-init && npm install lint-staged -D`).
  * [ ] Configure `lint-staged` in package.json:

    ```json
    "lint-staged": {
      "*.{ts,tsx}": ["eslint --fix", "prettier --write"]
    }
    ```
  * [ ] Install Commitlint + config-conventional.
  * [ ] Add `.github/workflows/ci.yml` with lint + test steps.

---

## 📦 Deliverables (End of Sprint 1)

* ✅ Running Expo app with TypeScript.
* ✅ Navigation: Splash → Login → Home.
* ✅ Global theming (light/dark).
* ✅ Global loader & snackbar.
* ✅ ESLint, Prettier, Husky, Commitlint, CI pipeline.

---


🚀 Perfect — let’s kick off **Sprint 1: App Entry & Authentication**.
This is the **first functional sprint** after the foundation setup (Sprint 0).

I’ll break it down into **technical scope, architecture decisions, stories & tasks**, so the devs can start building right away.

---

# 🟢 Sprint 1 — App Entry & Authentication

## 🎯 Goal

Allow users to **enter the app**, authenticate securely, and handle first login conditions.
This covers **Splash, Login, Registration redirect, Forgot Password, Activation, 2FA**.

---

## 🏗️ Technical Architecture

### 1. **Navigation**

* Use **React Navigation** (`@react-navigation/native`, `@react-navigation/stack`).
* Define navigation stacks:

  * `AuthStack`: Splash, Login, Register, ForgotPassword, ActivateAccount, 2FA.
  * `AppStack`: Home (placeholder for Sprint 3).

### 2. **State Management**

* **Redux Toolkit** for global auth state (`authSlice`):

  * `isAuthenticated: boolean`
  * `user: User | null`
  * `token: string | null`
  * `status: 'idle' | 'loading' | 'error'`
* Async thunks for API calls: login, logout, register, activate, forgot password, verify 2FA.

### 3. **Storage**

* Use **Secure Storage** (`react-native-encrypted-storage`) for token & session.
* On Splash screen → check for stored token → validate with backend → decide navigation.

### 4. **Networking**

* **Axios** instance with interceptors:

  * Attach `Authorization` token.
  * Handle 401 (auto logout).

### 5. **UI/UX Considerations**

* Loader overlays for API calls.
* Error & success toast/snackbar (centralized component).
* Theming: buttons, inputs, forms should use shared UI kit (from Sprint 0).

---

## 📋 Stories & Tasks

### 🔹 Epic: App Entry & Authentication

---

#### **Story 1: Splash Screen**

* ✅ Task 1.1: Create splash screen with branding.
* ✅ Task 1.2: Check secure storage for token.
* ✅ Task 1.3: Validate token via backend → navigate accordingly.
* ✅ Task 1.4: Loading animation until decision is made.

---

#### **Story 2: Login Flow**

* ✅ Task 2.1: Build login form (email, password).
* ✅ Task 2.2: Add "Forgot Password" + "Register" links.
* ✅ Task 2.3: Integrate login API → store token & user in Redux + Secure Storage.
* ✅ Task 2.4: Show errors for invalid login.
* ✅ Task 2.5: Navigate to `AppStack` after success.

---

#### **Story 3: Forgot Password**

* ✅ Task 3.1: Create screen → input email.
* ✅ Task 3.2: Call backend to request reset.
* ✅ Task 3.3: Show confirmation message.

---

#### **Story 4: Account Activation**

* ✅ Task 4.1: Create screen → input activation code.
* ✅ Task 4.2: Integrate backend → activate account.
* ✅ Task 4.3: Handle resend activation email.
* ✅ Task 4.4: Redirect to login after success.

---

#### **Story 5: Two-Factor Authentication (2FA)**

* ✅ Task 5.1: Create screen → input authenticator code.
* ✅ Task 5.2: Verify with backend.
* ✅ Task 5.3: On success → login continues.

---

#### **Story 6: Common Auth Enhancements**

* ✅ Task 6.1: Global loading spinner (reusable).
* ✅ Task 6.2: Centralized error handler for auth errors.
* ✅ Task 6.3: Implement toast/snackbar notifications.
* ✅ Task 6.4: Hook up theming to login/register UI.

---

## 🔌 API Contracts (Example)

* `POST /auth/login` → { token, user, requires2FA }
* `POST /auth/activate` → { success }
* `POST /auth/forgot-password` → { success }
* `POST /auth/verify-2fa` → { token, user }
* `GET /auth/me` → { user }

---

## 📅 Sprint 1 Exit Criteria

* User can:

  * Open app, splash checks session.
  * Login with valid credentials.
  * Handle errors (wrong password, inactive account).
  * Reset password via email.
  * Activate account via code.
  * Enter 2FA code if required.
* Authenticated users land in **placeholder Home screen**.


