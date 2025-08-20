import SettingsScreen from '../features/SettingsScreen';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../features/SplashScreen';
import ProfileScreen from '../features/ProfileScreen';
import ChangePasswordScreen from '../features/ChangePasswordScreen';
import MyTestsScreen from '../features/MyTestsScreen';
import EmotionalThermometerScreen from '../features/EmotionalThermometerScreen';
import InvoicesScreen from '../features/InvoicesScreen';
import SubscriptionScreen from '../features/SubscriptionScreen';
import LoginScreen from '../features/auth/LoginScreen';
import HomeScreen from '../features/HomeScreen';
import WelcomeScreen from '../features/WelcomeScreen';
import DashboardScreen from '../features/DashboardScreen';
import TestInProgressModal from '../features/TestInProgressModal';
import TestStep1Emotions from '../features/TestStep1Emotions';
import TestStep2Questions from '../features/TestStep2Questions';
import TestStep3Behaviors from '../features/TestStep3Behaviors';
import TestStep4Summary from '../features/TestStep4Summary';
import TestFinishedScreen from '../features/TestFinishedScreen';
import ActivationScreen from '../features/auth/ActivationScreen';
import TwoFAScreen from '../features/auth/TwoFAScreen';
import ForgotPasswordScreen from '../features/auth/ForgotPasswordScreen';
import RegisterScreen from '../features/auth/RegisterScreen';

const Stack = createNativeStackNavigator();

const RootNavigator = () => (
  <Stack.Navigator 
    initialRouteName="Splash"
    screenOptions={{
      headerShown: false,
      presentation: 'card',
      animationTypeForReplace: 'push',
    }}
  >
    {/* Auth Flow - Full Screen (No Headers) */}
    <Stack.Screen 
      name="Splash" 
      component={SplashScreen} 
      options={{ 
        headerShown: false,
        presentation: 'card',
        gestureEnabled: false 
      }} 
    />
    <Stack.Screen 
      name="Login" 
      component={LoginScreen} 
      options={{ 
        headerShown: false,
        presentation: 'card',
        gestureEnabled: false 
      }} 
    />
    <Stack.Screen 
      name="Register" 
      component={RegisterScreen} 
      options={{ 
        headerShown: false,
        presentation: 'card',
        gestureEnabled: false 
      }} 
    />
    <Stack.Screen 
      name="Activation" 
      component={ActivationScreen} 
      options={{ 
        headerShown: false,
        presentation: 'card',
        gestureEnabled: false 
      }} 
    />
    <Stack.Screen 
      name="TwoFA" 
      component={TwoFAScreen} 
      options={{ 
        headerShown: false,
        presentation: 'card',
        gestureEnabled: false 
      }} 
    />
    <Stack.Screen 
      name="ForgotPassword" 
      component={ForgotPasswordScreen} 
      options={{ 
        headerShown: false,
        presentation: 'card',
        gestureEnabled: false 
      }} 
    />
    
    {/* Main App Flow - Custom Headers via MainLayout */}
    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="DashboardScreen" component={DashboardScreen} options={{ headerShown: false }} />
    
    {/* Profile & Settings - Custom Headers */}
    <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
    <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
    
    {/* Test Flow - Custom Headers */}
    <Stack.Screen name="MyTests" component={MyTestsScreen} options={{ headerShown: false }} />
    <Stack.Screen name="EmotionalThermometer" component={EmotionalThermometerScreen} options={{ headerShown: false }} />
    <Stack.Screen name="TestStep1Emotions" component={TestStep1Emotions} options={{ headerShown: false }} />
    <Stack.Screen name="TestStep2Questions" component={TestStep2Questions} options={{ headerShown: false }} />
    <Stack.Screen name="TestStep3Behaviors" component={TestStep3Behaviors} options={{ headerShown: false }} />
    <Stack.Screen name="TestStep4Summary" component={TestStep4Summary} options={{ headerShown: false }} />
    <Stack.Screen name="TestFinished" component={TestFinishedScreen} options={{ headerShown: false }} />
    
    {/* Billing & Subscription - Custom Headers */}
    <Stack.Screen name="Invoices" component={InvoicesScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Subscription" component={SubscriptionScreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);

export default RootNavigator;
