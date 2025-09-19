/**
 * Debug script to manually clear authentication storage
 * Run this in React Native debugger console or as a standalone script
 */

// For React Native environment
if (typeof require !== 'undefined') {
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  
  const clearAllAuthData = async () => {
    try {
      console.log('🧹 Clearing all authentication data...');
      
      // Clear all possible auth keys
      const keysToRemove = [
        // AuthContext keys
        '@brainfitsociety:auth_token',
        '@brainfitsociety:refresh_token', 
        '@brainfitsociety:user',
        '@brainfitsociety:remember_me',
        
        // Old AuthService keys (just in case)
        '@auth_token',
        '@refresh_token',
        '@auth_user',
        
        // 2FA and session keys
        '@pending_2fa_session',
        '@pending_login_data',
        
        // Additional keys that might exist
        'auth_token',
        'refresh_token',
        'user_data'
      ];
      
      await AsyncStorage.multiRemove(keysToRemove);
      console.log('✅ All authentication data cleared successfully');
      console.log('🔄 You should now be able to navigate to login screen');
      
      // Verify clearance
      const remainingKeys = await AsyncStorage.getAllKeys();
      const authRelatedKeys = remainingKeys.filter(key => 
        key.includes('auth') || key.includes('token') || key.includes('user')
      );
      
      if (authRelatedKeys.length > 0) {
        console.log('⚠️  Some auth-related keys still exist:', authRelatedKeys);
      } else {
        console.log('✨ No auth-related keys found - clean slate!');
      }
      
    } catch (error) {
      console.error('❌ Error clearing auth data:', error);
    }
  };

  // Export for use
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clearAllAuthData };
  }
  
  // Auto-run if this is the main script
  if (require.main === module) {
    clearAllAuthData();
  }
}

// For browser/debugger console
if (typeof window !== 'undefined') {
  window.clearAllAuthData = async () => {
    console.log('🧹 This script is for React Native AsyncStorage');
    console.log('💡 Run this in React Native debugger or Metro console');
  };
}