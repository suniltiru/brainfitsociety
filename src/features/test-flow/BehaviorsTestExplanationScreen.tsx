// Behaviors Test Explanation Screen
import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '../../theme/useAppTheme';
import { BFButton } from '../../components/UI';
import AppHeader from '../../components/layout/AppHeader';
import ModernTestScreen from '../../components/layout/ModernTestScreen';
import type { RootStackParamList } from '../../types';

const BehaviorsTestExplanationScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();

  // Dynamic styles using theme values
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral[50],
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
    },
    illustrationContainer: {
      alignItems: 'center',
      paddingVertical: spacing.xl,
      marginBottom: spacing.lg,
    },
    illustrationBackground: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: colors.primary.main + '20',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.md,
    },
    contentContainer: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl,
    },
    title: {
      ...typography.h2,
      color: colors.neutral[900],
      textAlign: 'center',
      marginBottom: spacing.md,
    },
    description: {
      ...typography.body1,
      color: colors.neutral[600],
      textAlign: 'center',
      marginBottom: spacing.xl,
      lineHeight: 24,
    },
    instructionsCard: {
      backgroundColor: colors.neutral.white,
      borderRadius: 16,
      padding: spacing.lg,
      marginBottom: spacing.lg,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    instructionsTitle: {
      ...typography.h3,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    instructionItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: spacing.lg,
    },
    stepNumber: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.primary.main,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.md,
    },
    stepNumberText: {
      ...typography.caption,
      color: colors.neutral.white,
      fontWeight: '600',
    },
    stepContent: {
      flex: 1,
    },
    stepTitle: {
      ...typography.body2,
      color: colors.neutral[900],
      fontWeight: '600',
      marginBottom: spacing.xs,
    },
    stepDescription: {
      ...typography.caption,
      color: colors.neutral[600],
      lineHeight: 18,
    },
    tipsCard: {
      backgroundColor: colors.secondary.main + '10',
      borderRadius: 12,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.secondary.main + '20',
      marginBottom: spacing.lg,
    },
    tipsHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    tipsTitle: {
      ...typography.body2,
      color: colors.secondary.main,
      fontWeight: '600',
      marginLeft: spacing.sm,
    },
    tipsList: {
      paddingLeft: spacing.sm,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.neutral.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    backButton: {
      padding: spacing.sm,
    },
    headerTitle: {
      ...typography.h3,
      color: colors.neutral[900],
      flex: 1,
      textAlign: 'center',
      marginHorizontal: spacing.md,
    },
    heroSection: {
      alignItems: 'center',
      marginBottom: spacing.xl,
      padding: spacing.xl,
      backgroundColor: colors.primary.main + '20',
      borderRadius: 20,
      marginHorizontal: -spacing.md,
    },
    heroIconContainer: {
      marginBottom: spacing.xl,
    },
    subtitle: {
      ...typography.body1,
      color: colors.neutral[600],
      textAlign: 'center',
      paddingHorizontal: spacing.md,
    },
    stepCard: {
      backgroundColor: colors.neutral.white,
      borderRadius: 16,
      padding: spacing.lg,
      marginBottom: spacing.lg,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    stepText: {
      ...typography.body1,
      color: colors.neutral[900],
      lineHeight: 24,
      marginBottom: spacing.lg,
    },
    stepList: {
      marginBottom: spacing.lg,
    },
    keyPointsContainer: {
      backgroundColor: colors.primary.main,
      borderRadius: 12,
      padding: spacing.md,
      marginRight: spacing.md,
    },
    keyPointsLabel: {
      ...typography.caption,
      color: colors.neutral.white,
      fontWeight: '600',
      textTransform: 'uppercase',
    },
    pointItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: spacing.sm,
    },
    pointText: {
      ...typography.body2,
      color: colors.neutral[900],
      flex: 1,
      marginBottom: spacing.xs,
    },
    pointSubtext: {
      ...typography.caption,
      color: colors.neutral[600],
    },
    tipCard: {
      backgroundColor: colors.secondary.main + '10',
      borderRadius: 12,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.secondary.main + '20',
      marginBottom: spacing.lg,
    },
    tipTitle: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    tipTitleText: {
      ...typography.body2,
      color: colors.secondary.main,
      fontWeight: '600',
      marginLeft: spacing.sm,
    },
    tipContent: {
      paddingLeft: spacing.sm,
    },
    tipText: {
      ...typography.caption,
      color: colors.neutral[700],
      lineHeight: 18,
      marginBottom: spacing.xs,
    },
    readySection: {
      alignItems: 'center',
      marginBottom: spacing.md,
      paddingTop: spacing.lg,
    },
    readyText: {
      ...typography.caption,
      color: colors.neutral[600],
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    tipItem: {
      ...typography.caption,
      color: colors.neutral[700],
      lineHeight: 18,
      marginBottom: spacing.xs,
    },
    timeContainer: {
      backgroundColor: colors.neutral[50],
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: 8,
      alignItems: 'center',
    },
    timeText: {
      ...typography.caption,
      color: colors.neutral[600],
      fontWeight: '500',
    },
  });

  // Scroll to top when screen mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleStartTest = useCallback(() => {
    navigation.navigate('TestStep3Behaviors');
  }, [navigation]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // Modern swipe handlers
  const handleSwipeLeft = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSwipeRight = useCallback(() => {
    handleStartTest();
  }, [handleStartTest]);

  // Help content for modern UI
  const helpContent = (
    <View>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' }}>
        Behaviors Test Guide
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        Select behaviors and patterns that apply to your situation.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        This helps us understand your daily habits and responses.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666' }}>
        Choose what feels most accurate for you.
      </Text>
    </View>
  );

  return (
    <ModernTestScreen
      title="Behaviors Test"
      step={3}
      totalSteps={5}
      onNext={handleStartTest}
      nextLabel="Start Behaviors Test"
      onBack={handleSwipeLeft}
      backLabel="Go Back"
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
      helpContent={helpContent}
      showProgress={true}
    >
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationBackground}>
            <MaterialCommunityIcons
              name="account-check-outline"
              size={80}
              color={colors.primary.main}
            />
          </View>
        </View>

        {/* Title and Description */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Track your behaviors</Text>
          <Text style={styles.description}>
            This section helps us understand your daily habits and behaviors 
            that may impact your mental well-being and personal growth.
          </Text>
        </View>

        {/* Instructions Card */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>What you'll do:</Text>
          
          <View style={styles.instructionItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Review behavior categories</Text>
              <Text style={styles.stepDescription}>
                See different areas like sleep, exercise, social activities
              </Text>
            </View>
          </View>

          <View style={styles.instructionItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Rate your frequency</Text>
              <Text style={styles.stepDescription}>
                Indicate how often you engage in each behavior
              </Text>
            </View>
          </View>

          <View style={styles.instructionItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Note any challenges</Text>
              <Text style={styles.stepDescription}>
                Optional: Add context about barriers or goals
              </Text>
            </View>
          </View>
        </View>

        {/* Tips Card */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsHeader}>
            <MaterialCommunityIcons
              name="lightbulb-outline"
              size={20}
              color={colors.secondary.main}
            />
            <Text style={styles.tipsTitle}>Tips for accurate results</Text>
          </View>
          <View style={styles.tipsList}>
            <Text style={styles.tipItem}>• Think about your typical week</Text>
            <Text style={styles.tipItem}>• Consider recent patterns, not just today</Text>
            <Text style={styles.tipItem}>• Be realistic about your habits</Text>
            <Text style={styles.tipItem}>• Remember this helps create your action plan</Text>
          </View>
        </View>

        {/* Time Estimate */}
        <View style={styles.timeContainer}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={16}
            color={colors.neutral[500]}
          />
          <Text style={styles.timeText}>Takes about 2-4 minutes</Text>
        </View>
      </ScrollView>
    </ModernTestScreen>
  );
};


export default BehaviorsTestExplanationScreen;
