// API Configuration Constants

export const API_CONFIG = {
  version: '1.0.0',
  baseURL: {
    development: 'http://localhost:3000/api',
    production: 'https://api.brainfitsociety.com',
  },
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
  cacheTTL: 5 * 60 * 1000, // 5 minutes
  maxCacheSize: 100,
};

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    verify: '/auth/verify',
  },
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
    changePassword: '/user/change-password',
    deleteAccount: '/user/delete',
    preferences: '/user/preferences',
  },
  tests: {
    create: '/tests',
    update: '/tests',
    results: '/tests/results',
    history: '/tests/history',
    analytics: '/tests/analytics',
  },
  dashboard: {
    metrics: '/dashboard/metrics',
    activities: '/dashboard/activities',
    progress: '/dashboard/progress',
    insights: '/dashboard/insights',
  },
  wellness: {
    assessments: '/wellness/assessments',
    moods: '/wellness/moods',
    goals: '/wellness/goals',
    streaks: '/wellness/streaks',
  },
  subscriptions: {
    plans: '/subscriptions/plans',
    current: '/subscriptions/current',
    upgrade: '/subscriptions/upgrade',
    cancel: '/subscriptions/cancel',
  },
};

export const ERROR_CODES = {
  // Authentication
  INVALID_CREDENTIALS: 'AUTH001',
  TOKEN_EXPIRED: 'AUTH002',
  TOKEN_INVALID: 'AUTH003',
  ACCOUNT_LOCKED: 'AUTH004',
  EMAIL_NOT_VERIFIED: 'AUTH005',
  
  // Validation
  REQUIRED_FIELD: 'VAL001',
  INVALID_FORMAT: 'VAL002',
  VALUE_TOO_LONG: 'VAL003',
  VALUE_TOO_SHORT: 'VAL004',
  INVALID_ENUM: 'VAL005',
  
  // Business Logic
  DUPLICATE_EMAIL: 'BIZ001',
  ASSESSMENT_IN_PROGRESS: 'BIZ002',
  SUBSCRIPTION_REQUIRED: 'BIZ003',
  FEATURE_NOT_AVAILABLE: 'BIZ004',
  
  // System
  INTERNAL_ERROR: 'SYS001',
  SERVICE_UNAVAILABLE: 'SYS002',
  RATE_LIMIT_EXCEEDED: 'SYS003',
  MAINTENANCE_MODE: 'SYS004',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
} as const;
