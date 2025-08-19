import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../features/SplashScreen';
import LoginScreen from '../features/auth/LoginScreen';
import HomeScreen from '../features/HomeScreen';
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
    <Stack.Screen name="Activation" component={ActivationScreen} options={{ title: 'Activate Account' }} />
    <Stack.Screen name="TwoFA" component={TwoFAScreen} options={{ title: '2FA Verification' }} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: 'Forgot Password' }} />
    <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
  </Stack.Navigator>
);

export default RootNavigator;
