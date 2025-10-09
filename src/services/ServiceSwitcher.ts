/**
 * 🎯 EASY MODE SWITCHER
 * 
 * Change ONE variable to switch between crash-free mock data and real APIs
 * Perfect for testing APKs vs development
 */

// 🔧 **MAIN CONFIGURATION** - Auto-detect build type for standalone APKs
const isStandaloneAPK = !__DEV__ && process.env.NODE_ENV === 'production';

// Auto-switch to MOCK mode for standalone APKs
export const APP_MODE = 'MOCK'; // Fixed for standalone APK

// 📱 Auto-detect if we should use mock data
export const USE_MOCK_DATA = APP_MODE === 'MOCK';

// 🚀 Import the right services based on mode
let authService: any;
let userService: any;
let dashboardService: any;
let brainTrainingService: any;
let communityService: any;
let notificationService: any;
let AuthProvider: any;
let useAppTheme: any;
let useAuth: any;
let apiUtils: any;
let thunks: any;

if (USE_MOCK_DATA) {
  console.log('🎯 CRASH-FREE MODE: Using mock data - Safe for APKs');
  
  // Import crash-free services
  const crashFreeServices = require('./index.crashfree');
  const crashFreeAuth = require('../contexts/AuthContext.crashfree');
  const crashFreeTheme = require('../theme/useAppTheme.crashfree');
  const crashFreeApi = require('../utils/api.crashfree');
  const crashFreeThunks = require('../store/thunks.crashfree');
  
  authService = crashFreeServices.authService;
  userService = crashFreeServices.userService;
  dashboardService = crashFreeServices.dashboardService;
  brainTrainingService = crashFreeServices.brainTrainingService;
  communityService = crashFreeServices.communityService;
  notificationService = crashFreeServices.notificationService;
  AuthProvider = crashFreeAuth.AuthProvider;
  useAuth = crashFreeAuth.useAuth;
  useAppTheme = crashFreeTheme.useAppTheme;
  apiUtils = crashFreeApi;
  thunks = crashFreeThunks.default;
  
} else {
  console.log('🔧 DEVELOPMENT MODE: Using real APIs - Requires backend server');
  
  // Import real services (your original ones)
  const realServices = require('./index');
  const realAuth = require('../contexts/AuthContext');
  const realTheme = require('../theme/useAppTheme');
  const realApi = require('../utils/api');
  const realThunks = require('../store/thunks');
  
  authService = realServices.authService;
  userService = realServices.userService;
  dashboardService = realServices.dashboardService;
  brainTrainingService = realServices.brainTrainingService;
  communityService = realServices.communityService;
  notificationService = realServices.notificationService;
  AuthProvider = realAuth.AuthProvider;
  useAuth = realAuth.useAuth;
  useAppTheme = realTheme.useAppTheme;
  apiUtils = realApi;
  thunks = realThunks;
}

// Export the selected services
export {
  authService,
  userService,
  dashboardService,
  brainTrainingService,
  communityService,
  notificationService,
  AuthProvider,
  useAuth,
  useAppTheme,
  apiUtils,
  thunks
};

// 📊 Configuration info
export const getAppConfig = () => ({
  mode: APP_MODE,
  useMockData: USE_MOCK_DATA,
  crashFree: USE_MOCK_DATA,
  apiEnabled: !USE_MOCK_DATA,
  asyncStorageEnabled: !USE_MOCK_DATA,
  externalApisEnabled: !USE_MOCK_DATA
});

// 🎛️ Easy switching functions
export const switchToMockMode = () => {
  console.log('⚠️ To switch to mock mode, change APP_MODE to "MOCK" and restart the app');
};

export const switchToRealMode = () => {
  console.log('⚠️ To switch to real mode, change APP_MODE to "REAL" and restart the app');
};

// 📋 Mode information
export const getModeInfo = () => {
  if (USE_MOCK_DATA) {
    return {
      mode: 'MOCK',
      description: 'Crash-free mode with mock data',
      benefits: [
        '✅ No crashes in standalone APKs',
        '✅ No AsyncStorage dependencies', 
        '✅ No external API requirements',
        '✅ Works offline',
        '✅ Fast and reliable'
      ],
      limitations: [
        '❌ Data doesn\'t persist between app restarts',
        '❌ No real backend integration',
        '❌ Limited to predefined mock data'
      ]
    };
  } else {
    return {
      mode: 'REAL',
      description: 'Development mode with real APIs',
      benefits: [
        '✅ Real data persistence',
        '✅ Full backend integration',
        '✅ Dynamic data updates',
        '✅ User data sync'
      ],
      limitations: [
        '❌ Requires backend server running',
        '❌ AsyncStorage dependency (crashes in APKs)',
        '❌ External API dependencies',
        '❌ Network connectivity required'
      ]
    };
  }
};

console.log('🔧 Mode Info:', getModeInfo());

export default {
  authService,
  userService, 
  dashboardService,
  brainTrainingService,
  communityService,
  notificationService,
  AuthProvider,
  config: getAppConfig(),
  modeInfo: getModeInfo()
};