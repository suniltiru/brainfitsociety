import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
};
// import SecureStore from 'expo-secure-store'; // Use for real token storage

const SplashAuthCheck = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    // Simulate token check
    setTimeout(() => {
      // Replace with actual token check logic
      const token = null; // e.g. await SecureStore.getItemAsync('token');
      if (token) {
        // Validate token with backend
  navigation.reset({ index: 0, routes: [{ name: 'Home' as keyof RootStackParamList }] });
      } else {
  navigation.reset({ index: 0, routes: [{ name: 'Login' as keyof RootStackParamList }] });
      }
    }, 1200);
  }, [navigation]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
};

export default SplashAuthCheck;
