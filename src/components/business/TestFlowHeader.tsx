// TestFlowHeader - Common Header for Test Flow Screens (XD Design)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme/useAppTheme';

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
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();
  
  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    headerGradient: {
      paddingTop: spacing.md,
      paddingBottom: spacing.lg,
      paddingHorizontal: spacing.lg,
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
      backgroundColor: colors.neutral.white + '20',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    backButtonText: {
      fontSize: 20,
      color: colors.neutral.white,
      fontWeight: '600',
    },
    headerContent: {
      flex: 1,
    },
    stepIndicator: {
      ...typography.caption,
      color: colors.neutral.white,
      opacity: 0.8,
      marginBottom: spacing.xs,
    },
    headerTitle: {
      ...typography.h2,
      color: colors.neutral.white,
    },
    headerSubtitle: {
      ...typography.body2,
      color: colors.neutral.white,
      opacity: 0.9,
      marginTop: spacing.xs,
    },
  });
  
  return (
    <LinearGradient
      colors={[colors.primary.main, colors.primary.main]}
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

export default TestFlowHeader;
