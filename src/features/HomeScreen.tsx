import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeMode } from '../app/ThemeContext';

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
  const { mode } = useThemeMode();
  const themeColors = mode === 'dark'
    ? { bg: '#181a20', text: '#fff', accent: '#1976d2' }
    : { bg: '#f5f5f5', text: '#222', accent: '#1976d2' };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
      backgroundColor: themeColors.bg,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 24,
      color: themeColors.text,
    },
    button: {
      marginBottom: 12,
      backgroundColor: themeColors.accent,
    },
  });
  return (
    <View style={styles.container} accessible accessibilityLabel="Home screen">
      <Text style={styles.title} accessibilityRole="header">Welcome to BrainFit Society</Text>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('Profile')} accessibilityLabel="Go to Profile">Profile</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('MyTests')} accessibilityLabel="Go to My Tests">My Tests</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('Invoices')} accessibilityLabel="Go to Invoices">Invoices</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('Subscription')} accessibilityLabel="Go to Subscription">Subscription</Button>
      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('EmotionalThermometer')} accessibilityLabel="Go to Thermometer">Thermometer</Button>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('Settings')}>Settings</Button>
    </View>
  );
};

export default HomeScreen;
