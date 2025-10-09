// Emotions Test Explanation Screen
import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '../../theme';
import { BFButton } from '../../components/UI';
import AppHeader from '../../components/layout/AppHeader';
import ModernTestScreen from '../../components/layout/ModernTestScreen';
import type { RootStackParamList } from '../../types';

const EmotionsTestExplanationScreen: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);

  // Scroll to top when screen mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleHome = useCallback(() => {
    try {
      navigation.navigate('Dashboard');
    } catch (error) {
      console.log('Navigation error:', error);
      navigation.goBack();
    }
  }, [navigation]);

  const handleStartTest = useCallback(() => {
    navigation.navigate('TestStep1Emotions');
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
        Emotions Test Guide
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        This assessment helps understand your current emotional state.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        Take your time and select emotions that truly resonate with you.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666' }}>
        There are no right or wrong answers - be honest with yourself.
      </Text>
    </View>
  );

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <ModernTestScreen
      title="Emotions Test"
      step={1}
      totalSteps={5}
      onBack={handleBack}
      onNext={handleStartTest}
      nextLabel="Start Test"
      backLabel="Back"
      onInfo={handleHome} // Use info button as home
      helpContent={helpContent}
      showProgress={true}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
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
              name="emoticon-happy-outline"
              size={80}
              color={colors.primary.main}
            />
          </View>
        </View>

        {/* Title and Description */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>How are you feeling today?</Text>
          <Text style={styles.description}>
            This test helps us understand your current emotional state. 
            Select emotions that best describe how you're feeling right now.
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
              <Text style={styles.stepTitle}>Select emotions</Text>
              <Text style={styles.stepDescription}>
                Choose up to 5 emotions from our emotion wheel
              </Text>
            </View>
          </View>

          <View style={styles.instructionItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Rate intensity</Text>
              <Text style={styles.stepDescription}>
                Rate how strongly you feel each selected emotion
              </Text>
            </View>
          </View>

          <View style={styles.instructionItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Review & continue</Text>
              <Text style={styles.stepDescription}>
                Confirm your selections and move to the next step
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
            <Text style={styles.tipItem}>• Be honest about your feelings</Text>
            <Text style={styles.tipItem}>• It's okay to feel multiple emotions</Text>
            <Text style={styles.tipItem}>• Choose your current state, not how you want to feel</Text>
            <Text style={styles.tipItem}>• Take your time to reflect</Text>
          </View>
        </View>

        {/* Time Estimate */}
        <View style={styles.timeContainer}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={16}
            color={colors.neutral[500]}
          />
          <Text style={styles.timeText}>Takes about 2-3 minutes</Text>
        </View>
      </ScrollView>
    </ModernTestScreen>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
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
    width: 40,
    height: 40,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: spacing.md,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  illustrationBackground: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary.main + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.neutral[900],
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: spacing.md,
  },
  instructionsCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  instructionsTitle: {
    ...typography.body1,
    color: colors.neutral[900],
    fontWeight: '700',
    marginBottom: spacing.lg,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  stepNumberText: {
    ...typography.caption,
    color: colors.neutral.white,
    fontWeight: '700',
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
    borderRadius: 16,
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
  tipItem: {
    ...typography.caption,
    color: colors.neutral[700],
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  timeText: {
    ...typography.caption,
    color: colors.neutral[500],
    marginLeft: spacing.xs,
  },
  bottomActions: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral.white,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
  },
  startButton: {
    marginBottom: 0,
  },
});

export default EmotionsTestExplanationScreen;