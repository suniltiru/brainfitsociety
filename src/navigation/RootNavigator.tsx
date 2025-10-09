// Clean Root Navigator - Production-Ready Navigation
import React, { useEffect, useRef } from 'react';
import { NavigationContainer, DefaultTheme, NavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../services/ServiceSwitcher';
import { EnhancedLoadingScreen } from '../components/feedback/LoadingComponents';
import type { RootStackParamList } from '../types';

// Navigation Components
import BottomTabNavigator from './BottomTabNavigator';

// Screens
import SplashScreen from '../features/SplashScreen';
import LoginScreen from '../features/auth/LoginScreen';
import RegisterScreen from '../features/auth/RegisterScreen';
import ForgotPasswordScreen from '../features/auth/ForgotPasswordScreen';
import TwoFactorAuthScreen from '../features/auth/TwoFactorAuthScreen';
import WelcomeScreen from '../features/home/WelcomeScreen';
import ProfileScreen from '../features/profile/ProfileScreen';
import ChangePasswordScreen from '../features/profile/ChangePasswordScreen';
import FavoritesScreen from '../features/profile/FavoritesScreen';
import SettingsScreen from '../features/settings/SettingsScreen';
import SubscriptionScreen from '../features/settings/SubscriptionScreen';
import InvoicesScreen from '../features/settings/InvoicesScreen';

// Test Flow Screens
import TestStep1EmotionsScreen from '../features/test-flow/TestStep1EmotionsScreen';
import TestStep1SelectedEmotionsScreen from '../features/test-flow/TestStep1SelectedEmotionsScreen';
import TestStep2QuestionsScreen from '../features/test-flow/TestStep2QuestionsScreen';
import TestStep3BehaviorsScreen from '../features/test-flow/TestStep3BehaviorsScreen';
import TestStep4SummaryScreen from '../features/test-flow/TestStep4SummaryScreen';
import TestSummaryEditScreen from '../features/test-flow/TestSummaryEditScreen';
import TestFinishedScreen from '../features/test-flow/TestFinishedScreen';

// Test Explanation Screens
import EmotionsTestExplanationScreen from '../features/test-flow/EmotionsTestExplanationScreen';
import QuestionsTestExplanationScreen from '../features/test-flow/QuestionsTestExplanationScreen';
import BehaviorsTestExplanationScreen from '../features/test-flow/BehaviorsTestExplanationScreen';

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
        initialRouteName={authState.isAuthenticated ? "MainTabs" : "Splash"}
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
            {/* Main Tab Navigation */}
            <Stack.Screen
              name="MainTabs"
              component={BottomTabNavigator}
              options={{ gestureEnabled: false }}
            />
            
            {/* Additional Screens outside tabs */}
            <Stack.Group>
              <Stack.Screen
                name="Welcome"
                component={WelcomeScreen}
              />
              <Stack.Screen
                name="Profile"
                component={ProfileScreen}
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
                name="Settings"
                component={SettingsScreen}
              />
              <Stack.Screen
                name="Subscription"
                component={SubscriptionScreen}
              />
              <Stack.Screen
                name="Invoices"
                component={InvoicesScreen}
              />
            </Stack.Group>

            {/* Test Flow Stack - Modal Presentation */}
            <Stack.Group screenOptions={{ presentation: 'modal' }}>
              {/* Test Explanation Screens */}
              <Stack.Screen
                name="EmotionsTestExplanation"
                component={EmotionsTestExplanationScreen}
                options={{ gestureEnabled: false }}
              />
              <Stack.Screen
                name="QuestionsTestExplanation"
                component={QuestionsTestExplanationScreen}
                options={{ gestureEnabled: false }}
              />
              <Stack.Screen
                name="BehaviorsTestExplanation"
                component={BehaviorsTestExplanationScreen}
                options={{ gestureEnabled: false }}
              />
              
              {/* Actual Test Screens */}
              <Stack.Screen
                name="TestStep1Emotions"
                component={TestStep1EmotionsScreen}
                options={{ gestureEnabled: false }}
              />
              <Stack.Screen
                name="TestStep1SelectedEmotions"
                component={TestStep1SelectedEmotionsScreen}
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
                name="TestSummaryEdit"
                component={TestSummaryEditScreen}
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
