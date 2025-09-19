/**
 * Authentication Debug and Fix Utility
 * 
 * This script provides debugging utilities for authentication issues:
 * 1. Inspect current auth state
 * 2. Clear all auth data
 * 3. Test auth flow
 */

// For React Native environment - run this in Metro console or debugger
if (typeof require !== 'undefined' && typeof AsyncStorage === 'undefined') {
  console.log('📱 Loading AsyncStorage for React Native...');
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  global.AsyncStorage = AsyncStorage;
}

const DEBUG_UTILS = {
  /**
   * Inspect all authentication-related storage data
   */
  async inspectAuthState() {
    try {
      console.log('🔍 Inspecting authentication state...');
      console.log('==========================================');
      
      const allKeys = await AsyncStorage.getAllKeys();
      console.log('📋 All storage keys:', allKeys);
      
      const authKeys = allKeys.filter(key => 
        key.includes('auth') || 
        key.includes('token') || 
        key.includes('user') || 
        key.includes('session')
      );
      
      console.log('🔐 Auth-related keys:', authKeys);
      
      for (const key of authKeys) {
        try {
          const value = await AsyncStorage.getItem(key);
          console.log(`📝 ${key}:`, value ? JSON.parse(value) : 'null');
        } catch (e) {
          console.log(`📝 ${key}:`, value, '(not JSON)');
        }
      }
      
      // Check specific BrainFit Society auth keys
      const bfsAuthKeys = [
        '@brainfitsociety:auth_token',
        '@brainfitsociety:refresh_token', 
        '@brainfitsociety:user',
        '@brainfitsociety:remember_me',
        '@pending_2fa_session',
        '@pending_login_data'
      ];
      
      console.log('🧠 BrainFit Society auth keys:');
      for (const key of bfsAuthKeys) {
        try {
          const value = await AsyncStorage.getItem(key);
          if (value) {
            console.log(`✅ ${key}:`, JSON.parse(value));
          } else {
            console.log(`❌ ${key}: null`);
          }
        } catch (e) {
          console.log(`⚠️ ${key}:`, value, '(parse error)');
        }
      }
      
      console.log('==========================================');
      
    } catch (error) {
      console.error('❌ Error inspecting auth state:', error);
    }
  },

  /**
   * Clear ALL authentication data - use this to reset stuck auth state
   */
  async clearAllAuthData() {
    try {
      console.log('🧹 Clearing ALL authentication data...');
      
      // Get all keys first
      const allKeys = await AsyncStorage.getAllKeys();
      const authKeys = allKeys.filter(key => 
        key.includes('auth') || 
        key.includes('token') || 
        key.includes('user') || 
        key.includes('session') ||
        key.includes('pending') ||
        key.includes('brainfitsociety')
      );
      
      console.log('🗑️ Removing keys:', authKeys);
      await AsyncStorage.multiRemove(authKeys);
      
      console.log('✅ All authentication data cleared successfully');
      console.log('🔄 App should now show login screen on next restart');
      
      return true;
    } catch (error) {
      console.error('❌ Error clearing auth data:', error);
      return false;
    }
  },

  /**
   * Test current backend connectivity
   */
  async testBackendConnectivity() {
    try {
      console.log('🌐 Testing backend connectivity...');
      
      const testUrls = [
        'http://localhost:3001/health',
        'http://localhost:3001/api/health',
        'http://localhost:3000/health',
        'http://localhost:3000/api/health'
      ];
      
      for (const url of testUrls) {
        try {
          console.log(`🔍 Testing: ${url}`);
          const response = await fetch(url);
          const data = await response.json();
          console.log(`✅ ${url}:`, data);
          return { success: true, url, data };
        } catch (error) {
          console.log(`❌ ${url}: Failed -`, error.message);
        }
      }
      
      console.log('🚫 No backend endpoints accessible');
      return { success: false };
      
    } catch (error) {
      console.error('❌ Error testing connectivity:', error);
      return { success: false, error };
    }
  },

  /**
   * Test 2FA flow with mock data
   */
  async test2FAFlow() {
    try {
      console.log('🔐 Testing 2FA flow...');
      
      // Check if there's pending 2FA data
      const pendingData = await AsyncStorage.getItem('@pending_2fa_session');
      if (pendingData) {
        const parsed = JSON.parse(pendingData);
        console.log('📱 Found pending 2FA session:', parsed);
        
        // Test 2FA verification
        const testCodes = ['123456', '000000', '111142'];
        for (const code of testCodes) {
          console.log(`🔑 Testing code: ${code}`);
          // You would call the actual 2FA verification here
        }
      } else {
        console.log('❌ No pending 2FA session found');
      }
      
    } catch (error) {
      console.error('❌ Error testing 2FA:', error);
    }
  }
};

// Export for use in React Native
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DEBUG_UTILS;
}

// Make available globally in browser/debugger
if (typeof window !== 'undefined') {
  window.AuthDebug = DEBUG_UTILS;
  console.log('🛠️ AuthDebug utilities available globally');
  console.log('Usage:');
  console.log('- AuthDebug.inspectAuthState() - inspect current auth state');
  console.log('- AuthDebug.clearAllAuthData() - clear all auth data');
  console.log('- AuthDebug.testBackendConnectivity() - test backend');
  console.log('- AuthDebug.test2FAFlow() - test 2FA flow');
}

console.log('🛠️ Authentication Debug Utilities Loaded');
console.log('Available functions:');
console.log('- inspectAuthState() - inspect current state');
console.log('- clearAllAuthData() - clear all data');
console.log('- testBackendConnectivity() - test backend');
console.log('- test2FAFlow() - test 2FA flow');