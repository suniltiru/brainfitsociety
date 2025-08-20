import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Button, Card, FAB, Portal, Chip, Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeMode } from '../app/ThemeContext';
import { useSelector, useDispatch } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { startTest } from '../store/testFlowSlice';
import TestInProgressModal from './TestInProgressModal';
import LottieView from 'lottie-react-native';
import type { RootState } from '../store/store';
import MainLayout from '../components/MainLayout';
import OverviewScreen from './OverviewScreen';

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
  TestStep1Emotions: undefined;
  TestStep2Questions: undefined;
  TestStep3Behaviors: undefined;
  TestStep4Summary: undefined;
  TestFinished: undefined;
  Settings: undefined;
  Activation: undefined;
  TwoFA: undefined;
  ForgotPassword: undefined;
  Register: undefined;
};

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useThemeMode();
  const dispatch = useDispatch();
  const { inProgress, step } = useSelector((state: RootState) => state.testFlow);
  const [showTestModal, setShowTestModal] = useState(false);
  const { width } = Dimensions.get('window');

  useEffect(() => {
    // Check if there's a test in progress and show modal
    if (inProgress) {
      setShowTestModal(true);
    }
  }, [inProgress]);

  const handleStartTest = () => {
    if (inProgress) {
      setShowTestModal(true);
    } else {
      dispatch(startTest());
      navigation.navigate('TestStep1Emotions');
    }
  };

  const handleResumeTest = () => {
    setShowTestModal(false);
    // Navigate to the appropriate step
    switch (step) {
      case 1:
        navigation.navigate('TestStep1Emotions');
        break;
      case 2:
        navigation.navigate('TestStep2Questions');
        break;
      case 3:
        navigation.navigate('TestStep3Behaviors');
        break;
      case 4:
        navigation.navigate('TestStep4Summary');
        break;
      default:
        navigation.navigate('TestStep1Emotions');
    }
  };

  const handleCancelTest = () => {
    setShowTestModal(false);
    // TODO: Add cancel test action to clear progress
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      padding: 20,
      paddingBottom: 100,
    },
    headerCard: {
      marginBottom: 24,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 4,
      overflow: 'hidden',
    },
    headerGradient: {
      padding: 32,
      alignItems: 'center',
    },
    welcomeText: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      textAlign: 'center',
      marginBottom: 8,
    },
    subtitleText: {
      fontSize: 16,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      opacity: 0.9,
    },
    startTestCard: {
      marginBottom: 24,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 4,
    },
    startTestContent: {
      padding: 24,
      alignItems: 'center',
    },
    startTestTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      marginBottom: 12,
      textAlign: 'center',
    },
    startTestDescription: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 20,
      lineHeight: 20,
    },
    startButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
      elevation: 3,
      minWidth: 200,
    },
    startButtonLabel: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.colors.surface,
      fontFamily: theme.fonts.regular,
    },
    progressChip: {
      marginTop: 12,
      backgroundColor: theme.colors.accent,
    },
    quickActionsCard: {
      marginBottom: 24,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
    },
    quickActionsTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      padding: 20,
      paddingBottom: 12,
    },
    actionButton: {
      marginHorizontal: 20,
      marginBottom: 12,
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
      elevation: 1,
    },
    actionButtonLabel: {
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
    },
    divider: {
      marginVertical: 8,
      marginHorizontal: 20,
    },
    fab: {
      position: 'absolute',
      margin: 16,
      right: 0,
      bottom: 0,
      backgroundColor: theme.colors.primary,
    },
  });

  return (
    <MainLayout 
      headerTitle="BrainFit Society"
      showBottomNavigation={true}
      showProfileInfo={true}
    >
      <OverviewScreen />
      
      {/* Test In Progress Modal */}
      <Portal>
        <TestInProgressModal
          visible={showTestModal}
          onResume={handleResumeTest}
          onCancel={handleCancelTest}
          step={step}
        />
      </Portal>
    </MainLayout>
  );
};

export default HomeScreen;
