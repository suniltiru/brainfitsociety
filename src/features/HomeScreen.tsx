import React from 'react';
import { View, Text } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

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
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 24 }}>Welcome to BrainFit Society</Text>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('Profile')}>Profile</Button>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('MyTests')}>My Tests</Button>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('Invoices')}>Invoices</Button>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('Subscription')}>Subscription</Button>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('EmotionalThermometer')}>Thermometer</Button>
      <Button mode="contained" style={{ marginBottom: 12 }} onPress={() => navigation.navigate('Settings')}>Settings</Button>
    </View>
  );
};

export default HomeScreen;
