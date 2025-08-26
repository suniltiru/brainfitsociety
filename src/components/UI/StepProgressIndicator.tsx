import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem, GradientPresets } from '../../theme/DesignSystem';
import { useThemeMode } from '../../app/ThemeContext';

interface StepProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepTitles?: string[];
  showPercentage?: boolean;
  gradient?: [string, string];
}

export const StepProgressIndicator: React.FC<StepProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
  stepTitles = [],
  showPercentage = true,
  gradient = GradientPresets.primary,
}) => {
  const { theme } = useThemeMode();
  const progress = (currentStep / totalSteps) * 100;

  const getStepTitle = () => {
    if (stepTitles.length > currentStep - 1) {
      return stepTitles[currentStep - 1];
    }
    
    const defaultTitles = [
      'How are you feeling?',
      'Tell us more about yourself',
      'Your daily habits',
      'Your results'
    ];
    
    return defaultTitles[currentStep - 1] || `Step ${currentStep}`;
  };

  return (
    <View style={styles.container}>
      {/* Step Title */}
      <View style={styles.titleContainer}>
        <Text style={[styles.stepTitle, { color: theme.colors.text }]}>
          {getStepTitle()}
        </Text>
        <Text style={[styles.stepCounter, { color: theme.colors.text }]}>
          Step {currentStep} of {totalSteps}
        </Text>
      </View>

      {/* Progress Bar Container */}
      <View style={[styles.progressBarContainer, { backgroundColor: theme.colors.background }]}>
        <LinearGradient
          colors={[gradient[0], gradient[1]]}
          style={[styles.progressBar, { width: `${progress}%` }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
      </View>

      {/* Percentage */}
      {showPercentage && (
        <Text style={[styles.percentage, { color: theme.colors.text }]}>
          {Math.round(progress)}% Complete
        </Text>
      )}

      {/* Step Dots */}
      <View style={styles.dotsContainer}>
        {Array.from({ length: totalSteps }, (_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index < currentStep 
                  ? gradient[0] 
                  : theme.colors.background,
                borderColor: index < currentStep 
                  ? gradient[0] 
                  : DesignSystem.colors.neutral.gray300,
              }
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: DesignSystem.spacing.lg,
    backgroundColor: DesignSystem.colors.neutral.white,
    borderRadius: DesignSystem.borderRadius.lg,
    margin: DesignSystem.spacing.md,
    ...DesignSystem.shadows.md,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: DesignSystem.spacing.md,
  },
  stepTitle: {
    ...DesignSystem.typography.h5,
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.xs,
  },
  stepCounter: {
    ...DesignSystem.typography.caption,
    opacity: 0.7,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  progressBarContainer: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: DesignSystem.spacing.sm,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  percentage: {
    ...DesignSystem.typography.caption,
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.md,
    opacity: 0.8,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    borderWidth: 1,
  },
});

export default StepProgressIndicator;
