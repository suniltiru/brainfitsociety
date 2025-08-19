import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getMe } from '../utils/api';
// import * as SecureStore from 'expo-secure-store';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const checkAuth = async () => {
      // Replace with SecureStore in real app
      const token = null; // await SecureStore.getItemAsync('token');
      if (token) {
        try {
          const res = await getMe(token);
          if (res.user) {
            navigation.reset({ index: 0, routes: [{ name: 'Home' as never }] });
            return;
          }
        } catch (e) {}
      }
      navigation.reset({ index: 0, routes: [{ name: 'Login' as never }] });
    };
    checkAuth();
  }, [navigation]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
      <Text style={{ marginTop: 16 }}>BrainfitSociety</Text>
    </View>
  );
};

export default SplashScreen;
