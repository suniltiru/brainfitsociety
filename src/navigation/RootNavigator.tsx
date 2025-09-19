// Clean Root Navigator - Production-Ready Navigation
import React, { useEffect, useRef } from 'react';
import { NavigationContainer, DefaultTheme, NavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../contexts/AuthContext';
import { EnhancedLoadingScreen } from '../components/feedback/LoadingComponents';
import type { RootStackParamList } from '../types';

// Screens
import SplashScreen from '../features/SplashScreen';
import LoginScreen from '../features/auth/LoginScreen';
import RegisterScreen from '../features/auth/RegisterScreen';
import ForgotPasswordScreen from '../features/auth/ForgotPasswordScreen';
import TwoFactorAuthScreen from '../features/auth/TwoFactorAuthScreen';
import HomeScreen from '../features/home/HomeScreen';
import DashboardScreen from '../features/home/DashboardScreen';
import WelcomeScreen from '../features/home/WelcomeScreen';
import ProfileScreen from '../features/profile/ProfileScreen';
import MyTestsScreen from '../features/profile/MyTestsScreen';
import MyAccountScreen from '../features/profile/MyAccountScreen';
import ChangePasswordScreen from '../features/profile/ChangePasswordScreen';
import FavoritesScreen from '../features/profile/FavoritesScreen';
import EmotionalThermometerScreen from '../features/home/EmotionalThermometerScreen';
import SettingsScreen from '../features/settings/SettingsScreen';
import SubscriptionScreen from '../features/settings/SubscriptionScreen';

// Test Flow Screens
import TestStep1EmotionsScreen from '../features/test-flow/TestStep1EmotionsScreen';
import TestStep2QuestionsScreen from '../features/test-flow/TestStep2QuestionsScreen';
import TestStep3BehaviorsScreen from '../features/test-flow/TestStep3BehaviorsScreen';
import TestStep4SummaryScreen from '../features/test-flow/TestStep4SummaryScreen';
import TestFinishedScreen from '../features/test-flow/TestFinishedScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Navigation Theme
const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#6B46C1',
    background: '#F8FAFC',
    card: '#FFFFFF',
    text: '#1E293B',
    border: '#E2E8F0',
    notification: '#EF4444',
  },
};

const RootNavigator: React.FC = () => {
  const { state: authState } = useAuth();
  const navigationRef = useRef<NavigationContainerRef<RootStackParamList>>(null);

  // Handle navigation reset when auth state changes
  useEffect(() => {
    console.log('🧭 RootNavigator: Auth state changed:', JSON.stringify({
      isInitialized: authState.isInitialized,
      isAuthenticated: authState.isAuthenticated,
      requires2FA: authState.requires2FA,
      isLoading: authState.isLoading
    }));
    
    if (authState.isInitialized && navigationRef.current) {
      if (!authState.isAuthenticated && !authState.requires2FA) {
        console.log('🧭 RootNavigator: Resetting navigation to Splash');
        // User logged out or session expired, reset to login
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'Splash' }],
        });
      }
    }
  }, [authState.isAuthenticated, authState.isInitialized, authState.requires2FA]);

  // Show enhanced loading screen during auth state determination
  if (authState.isLoading) {
    return (
      <EnhancedLoadingScreen
        message="Welcome to BrainFit Society"
        subtitle="Preparing your wellness journey..."
      />
    );
  }

  return (
    <NavigationContainer theme={navigationTheme} ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={authState.isAuthenticated ? "Welcome" : "Splash"}
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {!authState.isAuthenticated ? (
          // Auth Stack - User not authenticated
          <Stack.Group>
            <Stack.Screen
              name="Splash"
              component={SplashScreen}
              options={{ gestureEnabled: false }}
            />
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ gestureEnabled: false }}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ gestureEnabled: true }}
            />
            <Stack.Screen
              name="ForgotPassword"
              component={ForgotPasswordScreen}
              options={{ gestureEnabled: true }}
            />
            <Stack.Screen
              name="TwoFactorAuth"
              component={TwoFactorAuthScreen}
              options={{ gestureEnabled: false }}
            />
          </Stack.Group>
        ) : (
          // Main App Stack - User authenticated
          <>
            {/* Main Navigation */}
            <Stack.Group>
              <Stack.Screen
                name="Home"
                component={HomeScreen}
              />
              <Stack.Screen
                name="Dashboard"
                component={DashboardScreen}
              />
              <Stack.Screen
                name="Welcome"
                component={WelcomeScreen}
              />
              <Stack.Screen
                name="Profile"
                component={ProfileScreen}
              />
              <Stack.Screen
                name="MyTests"
                component={MyTestsScreen}
              />
              <Stack.Screen
                name="MyAccount"
                component={MyAccountScreen}
              />
              <Stack.Screen
                name="ChangePassword"
                component={ChangePasswordScreen}
              />
              <Stack.Screen
                name="Favorites"
                component={FavoritesScreen}
              />
              <Stack.Screen
                name="EmotionalThermometer"
                component={EmotionalThermometerScreen}
                options={{ animation: 'slide_from_bottom' }}
              />
              <Stack.Screen
                name="Settings"
                component={SettingsScreen}
              />
              <Stack.Screen
                name="Subscription"
                component={SubscriptionScreen}
              />
            </Stack.Group>

            {/* Test Flow Stack - Modal Presentation */}
            <Stack.Group screenOptions={{ presentation: 'modal' }}>
              <Stack.Screen
                name="TestStep1Emotions"
                component={TestStep1EmotionsScreen}
                options={{ gestureEnabled: false }}
              />
              <Stack.Screen
                name="TestStep2Questions"
                component={TestStep2QuestionsScreen}
                options={{ gestureEnabled: false }}
              />
              <Stack.Screen
                name="TestStep3Behaviors"
                component={TestStep3BehaviorsScreen}
                options={{ gestureEnabled: false }}
              />
              <Stack.Screen
                name="TestStep4Summary"
                component={TestStep4SummaryScreen}
                options={{ gestureEnabled: false }}
              />
              <Stack.Screen
                name="TestFinished"
                component={TestFinishedScreen}
                options={{ 
                  gestureEnabled: false,
                  animation: 'slide_from_bottom'
                }}
              />
            </Stack.Group>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
