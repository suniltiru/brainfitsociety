import React, { useState } from 'react';
import { Button } from 'react-native-paper';
import { useThemeMode } from '../../hooks/useTheme';
import { useAuth } from '../../contexts/AuthContext';

const LogoutButton = () => {
  const { theme } = useThemeMode();
  const { logout } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    console.log('🔘 LogoutButton: handleLogout called');
    try {
      setIsLoading(true);
      console.log('🔘 LogoutButton: calling logout()');
      
      // Call logout from AuthContext which handles backend API call
      // Navigation will be handled automatically by RootNavigator when auth state changes
      await logout();
      console.log('🔘 LogoutButton: logout() completed');
      
    } catch (error) {
      console.error('🔘 LogoutButton: logout failed:', error);
      // Navigation will still be handled by RootNavigator when auth state changes
    } finally {
      setIsLoading(false);
      console.log('🔘 LogoutButton: setIsLoading(false)');
    }
  };

  return (
    <Button
      mode="contained"
      style={{ backgroundColor: theme.colors.primary, marginTop: 16 }}
      labelStyle={{ color: theme.colors.text }}
      onPress={handleLogout}
      loading={isLoading}
      disabled={isLoading}
      accessibilityLabel="Logout"
    >
      {isLoading ? 'Logging out...' : 'Logout'}
    </Button>
  );
};

export default LogoutButton;
