// Clean Root Navigator - Production-Ready Navigation
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';

import { useAuth } from '../contexts/AuthContext';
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

// Loading Component
const LoadingScreen: React.FC = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' }}>
    <Text style={{ fontSize: 18, color: '#6B46C1' }}>Loading BrainFit Society...</Text>
  </View>
);

const RootNavigator: React.FC = () => {
  const { state: authState } = useAuth();

  // Show loading screen during auth state determination
  if (authState.isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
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
