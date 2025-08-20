import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeMode } from '../app/ThemeContext';
import GradientBackground from '../app/GradientBackground';

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
  Welcome: undefined;
  DashboardScreen: undefined;
  Profile: undefined;
  ChangePassword: undefined;
  MyTests: undefined;
  EmotionalThermometer: undefined;
  Invoices: undefined;
  Subscription: undefined;
  TestInProgressModal: undefined;
  TestStep1Emotions: undefined;
  TestStep2Questions: undefined;
  TestStep3Behaviors: undefined;
  TestStep4Summary: undefined;
  Settings: undefined;
  Activation: undefined;
  TwoFA: undefined;
  ForgotPassword: undefined;
  Register: undefined;
};

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useThemeMode();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 24,
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
    },
    button: {
      marginBottom: 12,
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
      elevation: 2,
    },
  });
  return (
    <GradientBackground style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">Welcome to BrainFit Society</Text>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('Profile')} accessibilityLabel="Go to Profile">Profile</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('MyTests')} accessibilityLabel="Go to My Tests">My Tests</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('Invoices')} accessibilityLabel="Go to Invoices">Invoices</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('Subscription')} accessibilityLabel="Go to Subscription">Subscription</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('EmotionalThermometer')} accessibilityLabel="Go to Thermometer">Thermometer</Button>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('Settings')}>Settings</Button>
    </GradientBackground>
  );
};

export default HomeScreen;
