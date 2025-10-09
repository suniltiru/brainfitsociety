/**
 * Service Verification Test
 * Verifies that the ServiceSwitcher is working correctly
 */

import { getAppConfig, USE_MOCK_DATA, AuthProvider, useAuth } from '../services/ServiceSwitcher';

export const verifyServiceSwitcher = () => {
  console.log('🔍 ServiceSwitcher Verification');
  console.log('================================');
  
  const config = getAppConfig();
  console.log('📊 App Configuration:', config);
  
  console.log('🎯 Mock Data Mode:', USE_MOCK_DATA);
  console.log('🔐 AuthProvider Type:', typeof AuthProvider);
  console.log('🪝 useAuth Hook Type:', typeof useAuth);
  
  if (USE_MOCK_DATA) {
    console.log('✅ Running in CRASH-FREE mode');
    console.log('   - No AsyncStorage dependencies');
    console.log('   - No network calls to backend');
    console.log('   - Safe for standalone APKs');
  } else {
    console.log('🔧 Running in DEVELOPMENT mode');
    console.log('   - Real backend integration');
    console.log('   - AsyncStorage enabled');
    console.log('   - Requires mock backend server');
  }
  
  console.log('================================');
  
  return {
    isWorking: typeof AuthProvider === 'function' && typeof useAuth === 'function',
    config,
    useMockData: USE_MOCK_DATA
  };
};