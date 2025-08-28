// TestFlowHeader - Common Header for Test Flow Screens (XD Design)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing } from '../theme/EnhancedDesignSystem';

interface TestFlowHeaderProps {
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  showBack?: boolean;
}

const TestFlowHeader: React.FC<TestFlowHeaderProps> = ({
  step,
  totalSteps,
  title,
  subtitle,
  onBack,
  showBack = true,
}) => {
  return (
    <LinearGradient
      colors={[Colors.primary.main, Colors.primary.light]}
      style={styles.headerGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.headerContainer}>
        {showBack && (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
        )}
        <View style={styles.headerContent}>
          <Text style={styles.stepIndicator}>
            Step {step} of {totalSteps}
          </Text>
          <Text style={styles.headerTitle}>{title}</Text>
          {subtitle ? (
            <Text style={styles.headerSubtitle}>{subtitle}</Text>
          ) : null}
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  headerGradient: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: Colors.neutral.white,
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
  },
  stepIndicator: {
    ...Typography.caption,
    color: Colors.neutral.white,
    opacity: 0.8,
    marginBottom: Spacing.xs,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.neutral.white,
  },
  headerSubtitle: {
    ...Typography.body2,
    color: Colors.neutral.white,
    opacity: 0.9,
    marginTop: Spacing.xs,
  },
});

export default TestFlowHeader;
