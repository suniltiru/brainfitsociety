/**
 * Crash-Free Environment Configuration
 * 
 * Automatically switches between development and production modes
 * Safe for standalone APKs - no network dependencies
 */

// Environment detection
const __DEV__ = process.env.NODE_ENV !== 'production';
const isStandaloneAPK = !__DEV__;

// API Configuration
export const API_CONFIG = {
  // Base URLs - automatically switch based on environment
  baseURL: isStandaloneAPK 
    ? 'mock://localhost' // Mock URL for standalone APKs
    : (process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/api'),
  
  // Timeout settings
  timeout: isStandaloneAPK ? 100 : 10000, // Short timeout for mock, longer for real APIs
  
  // Enable/disable features based on build type
  enableNetworking: !isStandaloneAPK,
  enableAsyncStorage: !isStandaloneAPK,
  enablePersistence: !isStandaloneAPK,
  enableAnalytics: !isStandaloneAPK,
  enableCrashReporting: !isStandaloneAPK,
};

// App Configuration
export const APP_CONFIG = {
  // Build information
  isDevelopment: __DEV__,
  isProduction: !__DEV__,
  isStandaloneAPK,
  
  // Feature flags
  useMockData: isStandaloneAPK,
  crashFreeMode: isStandaloneAPK,
  
  // Debug settings
  enableLogging: __DEV__,
  enableDebugMessages: __DEV__,
  
  // Performance settings
  enableOptimizations: !__DEV__,
  enableLazyLoading: true,
};

// Service URLs
export const SERVICE_URLS = {
  auth: isStandaloneAPK ? 'mock://auth' : `${API_CONFIG.baseURL}/auth`,
  user: isStandaloneAPK ? 'mock://user' : `${API_CONFIG.baseURL}/user`,
  dashboard: isStandaloneAPK ? 'mock://dashboard' : `${API_CONFIG.baseURL}/dashboard`,
  brainTraining: isStandaloneAPK ? 'mock://brain-training' : `${API_CONFIG.baseURL}/brain-training`,
  community: isStandaloneAPK ? 'mock://community' : `${API_CONFIG.baseURL}/community`,
  notifications: isStandaloneAPK ? 'mock://notifications' : `${API_CONFIG.baseURL}/notifications`,
  subscription: isStandaloneAPK ? 'mock://subscription' : `${API_CONFIG.baseURL}/subscription`,
};

// Storage Configuration
export const STORAGE_CONFIG = {
  useAsyncStorage: !isStandaloneAPK,
  useMemoryStorage: isStandaloneAPK,
  enableEncryption: !isStandaloneAPK,
  
  // Keys
  tokenKey: 'auth_token',
  refreshTokenKey: 'refresh_token',
  userKey: 'user_data',
  themeKey: 'theme_preference',
  settingsKey: 'app_settings',
};

// Error Handling
export const ERROR_CONFIG = {
  enableErrorBoundary: true,
  enableGlobalErrorHandler: true,
  logErrors: __DEV__,
  reportErrors: !isStandaloneAPK,
  
  // Fallback behavior
  fallbackToMockOnError: isStandaloneAPK,
  retryFailedRequests: !isStandaloneAPK,
};

// Export utility functions
export const getEnvironmentInfo = () => ({
  ...APP_CONFIG,
  apiConfig: API_CONFIG,
  serviceUrls: SERVICE_URLS,
  storageConfig: STORAGE_CONFIG,
  errorConfig: ERROR_CONFIG,
});

export const isNetworkingEnabled = () => API_CONFIG.enableNetworking;
export const isAsyncStorageEnabled = () => API_CONFIG.enableAsyncStorage;
export const isCrashFreeMode = () => APP_CONFIG.crashFreeMode;

// Console logging for debugging
if (__DEV__) {
  console.log('🚀 Environment Configuration:');
  console.log(`📱 Build Type: ${isStandaloneAPK ? 'Standalone APK' : 'Development'}`);
  console.log(`🌐 Networking: ${API_CONFIG.enableNetworking ? 'Enabled' : 'Disabled'}`);
  console.log(`💾 AsyncStorage: ${API_CONFIG.enableAsyncStorage ? 'Enabled' : 'Disabled'}`);
  console.log(`🎯 Crash-Free Mode: ${APP_CONFIG.crashFreeMode ? 'ON' : 'OFF'}`);
}