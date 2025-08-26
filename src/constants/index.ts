// Application Constants
export const APP_CONFIG = {
  name: 'BrainFit Society',
  version: '2.0.0',
  buildNumber: '1',
  apiTimeout: 30000,
  retryAttempts: 3,
  tokenRefreshThreshold: 300000, // 5 minutes
} as const;

// API Configuration
export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    verifyEmail: '/auth/verify-email',
  },
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
    changePassword: '/user/change-password',
    deleteAccount: '/user/delete',
  },
  tests: {
    sessions: '/tests/sessions',
    create: '/tests/create',
    update: '/tests/update',
    results: '/tests/results',
    history: '/tests/history',
  },
  dashboard: {
    metrics: '/dashboard/metrics',
    activities: '/dashboard/activities',
    progress: '/dashboard/progress',
  },
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  auth: {
    token: '@brainfitsociety:auth_token',
    refreshToken: '@brainfitsociety:refresh_token',
    user: '@brainfitsociety:user',
    rememberMe: '@brainfitsociety:remember_me',
  },
  app: {
    theme: '@brainfitsociety:theme',
    language: '@brainfitsociety:language',
    onboardingComplete: '@brainfitsociety:onboarding_complete',
    lastSync: '@brainfitsociety:last_sync',
  },
  test: {
    draftSession: '@brainfitsociety:draft_session',
    lastTestDate: '@brainfitsociety:last_test_date',
  },
} as const;

// Demo/Test Data
export const DEMO_CREDENTIALS = {
  email: 'demo@brainfitsociety.com',
  password: 'demo123',
} as const;

// Validation Rules
export const VALIDATION_RULES = {
  email: {
    pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    message: 'Please enter a valid email address',
  },
  password: {
    minLength: 8,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    message: 'Password must be at least 8 characters with uppercase, lowercase, and number',
  },
  name: {
    minLength: 2,
    pattern: /^[a-zA-Z\s]+$/,
    message: 'Name must contain only letters and spaces',
  },
} as const;

// UI Constants
export const UI_CONSTANTS = {
  animation: {
    duration: {
      fast: 200,
      normal: 300,
      slow: 500,
    },
    easing: {
      easeInOut: 'ease-in-out',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
    },
  },
  debounce: {
    search: 300,
    input: 500,
    api: 1000,
  },
  pagination: {
    defaultLimit: 20,
    maxLimit: 100,
  },
} as const;

// Test Flow Constants
export const TEST_FLOW = {
  emotions: {
    categories: ['positive', 'negative', 'neutral'] as const,
    maxSelection: 5,
    intensityScale: [1, 2, 3, 4, 5] as const,
  },
  questions: {
    types: ['scale', 'multiple-choice', 'text'] as const,
    scaleRange: [1, 10] as const,
  },
  behaviors: {
    maxSelection: 8,
    frequencyScale: [1, 2, 3, 4, 5] as const,
    impacts: ['positive', 'negative'] as const,
  },
  scoring: {
    maxScore: 100,
    categories: {
      excellent: { min: 80, max: 100 },
      good: { min: 60, max: 79 },
      average: { min: 40, max: 59 },
      needsImprovement: { min: 0, max: 39 },
    },
  },
} as const;

// Social Auth Providers
export const SOCIAL_PROVIDERS = {
  google: {
    name: 'Google',
    icon: 'google',
    color: '#4285F4',
  },
  apple: {
    name: 'Apple',
    icon: 'apple',
    color: '#000000',
  },
  facebook: {
    name: 'Facebook',
    icon: 'facebook',
    color: '#1877F2',
  },
} as const;

// Feature Flags
export const FEATURE_FLAGS = {
  socialAuth: true,
  offlineMode: true,
  analytics: true,
  pushNotifications: true,
  biometricAuth: false, // Coming soon
  darkMode: true,
  multiLanguage: false, // Coming soon
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  network: 'Please check your internet connection and try again',
  timeout: 'Request timed out. Please try again',
  unknown: 'Something went wrong. Please try again',
  unauthorized: 'Please log in to continue',
  forbidden: 'You do not have permission to perform this action',
  notFound: 'The requested resource was not found',
  validation: 'Please check your input and try again',
  serverError: 'Server error occurred. Please try again later',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  login: 'Welcome back!',
  register: 'Account created successfully!',
  logout: 'Logged out successfully',
  profileUpdate: 'Profile updated successfully',
  passwordChange: 'Password changed successfully',
  testComplete: 'Assessment completed successfully!',
  settingsSaved: 'Settings saved successfully',
} as const;
