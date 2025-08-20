import React from 'react';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { Button } from 'react-native-paper';
import { useThemeMode } from '../../app/ThemeContext';

type RootStackParamList = {
  Login: undefined;
  // add other routes if needed
};

const LogoutButton = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { theme } = useThemeMode();

  const handleLogout = () => {
    // Clear user session/token logic here
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <Button
      mode="contained"
      style={{ backgroundColor: theme.colors.primary, marginTop: 16 }}
      labelStyle={{ color: theme.colors.text }}
      onPress={handleLogout}
      accessibilityLabel="Logout"
    >
      Logout
    </Button>
  );
};

export default LogoutButton;
