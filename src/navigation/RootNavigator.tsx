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
import ActivationScreen from '../features/auth/ActivationScreen';
import TwoFAScreen from '../features/auth/TwoFAScreen';
import ForgotPasswordScreen from '../features/auth/ForgotPasswordScreen';
import RegisterScreen from '../features/auth/RegisterScreen';

const Stack = createNativeStackNavigator();

const RootNavigator = () => (
  <Stack.Navigator initialRouteName="Splash">
    <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
    <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
  <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: 'Welcome', headerShown: false }} />
  <Stack.Screen name="DashboardScreen" component={DashboardScreen} options={{ title: 'Dashboard', headerShown: false }} />
  <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
  <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ title: 'Change Password' }} />
  <Stack.Screen name="MyTests" component={MyTestsScreen} options={{ title: 'My Tests' }} />
  <Stack.Screen name="EmotionalThermometer" component={EmotionalThermometerScreen} options={{ title: 'Emotional Thermometer' }} />
  <Stack.Screen name="Invoices" component={InvoicesScreen} options={{ title: 'Invoices' }} />
  <Stack.Screen name="Subscription" component={SubscriptionScreen} options={{ title: 'Subscription' }} />
  <Stack.Screen name="TestInProgressModal" component={TestInProgressModal} options={{ presentation: 'modal', headerShown: false }} />
  <Stack.Screen name="TestStep1Emotions" component={TestStep1Emotions} options={{ title: 'Step 1: Emotions' }} />
  <Stack.Screen name="TestStep2Questions" component={TestStep2Questions} options={{ title: 'Step 2: Questions' }} />
  <Stack.Screen name="TestStep3Behaviors" component={TestStep3Behaviors} options={{ title: 'Step 3: Behaviors' }} />
  <Stack.Screen name="TestStep4Summary" component={TestStep4Summary} options={{ title: 'Step 4: Summary' }} />
  <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    <Stack.Screen name="Activation" component={ActivationScreen} options={{ title: 'Activate Account' }} />
    <Stack.Screen name="TwoFA" component={TwoFAScreen} options={{ title: '2FA Verification' }} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: 'Forgot Password' }} />
    <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
  </Stack.Navigator>
);

export default RootNavigator;
