import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getMe } from '../utils/api';
import ErrorBoundary from '../components/ErrorBoundary';
import NetInfo from '@react-native-community/netinfo';

const SplashScreen = () => {
  const navigation = useNavigation();
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setOffline(!state.isConnected);
    });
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
    return () => unsubscribe();
  }, [navigation]);

  return (
    <ErrorBoundary>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        {offline && (
          <View style={{ position: 'absolute', top: 0, width: '100%', backgroundColor: '#ff9800', padding: 8 }}>
            <Text style={{ color: '#fff', textAlign: 'center' }}>You are offline. Some features may not work.</Text>
          </View>
        )}
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 16 }}>BrainfitSociety</Text>
      </View>
    </ErrorBoundary>
  );
};

export default SplashScreen;
