import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme/useAppTheme';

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
  gradient,
}) => {
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();
  
  // Use default gradient if none provided
  const defaultGradient: [string, string] = [colors.primary.main, colors.primary.dark];
  const progressGradient = gradient || defaultGradient;
  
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

  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    container: {
      padding: spacing.lg,
      backgroundColor: colors.neutral.white,
      borderRadius: 16,
      margin: spacing.md,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    titleContainer: {
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    stepTitle: {
      ...typography.h5,
      textAlign: 'center',
      marginBottom: spacing.xs,
    },
    stepCounter: {
      ...typography.caption,
      opacity: 0.7,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    progressBarContainer: {
      height: 8,
      borderRadius: 4,
      overflow: 'hidden',
      marginBottom: spacing.sm,
    },
    progressBar: {
      height: '100%',
      borderRadius: 4,
    },
    percentage: {
      ...typography.caption,
      textAlign: 'center',
      marginBottom: spacing.md,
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

  return (
    <View style={styles.container}>
      {/* Step Title */}
      <View style={styles.titleContainer}>
        <Text style={[styles.stepTitle, { color: colors.neutral[900] }]}>
          {getStepTitle()}
        </Text>
        <Text style={[styles.stepCounter, { color: colors.neutral[600] }]}>
          Step {currentStep} of {totalSteps}
        </Text>
      </View>

      {/* Progress Bar Container */}
      <View style={[styles.progressBarContainer, { backgroundColor: colors.neutral[200] }]}>
        <LinearGradient
          colors={[progressGradient[0], progressGradient[1]]}
          style={[styles.progressBar, { width: `${progress}%` }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
      </View>

      {/* Percentage */}
      {showPercentage && (
        <Text style={[styles.percentage, { color: colors.neutral[700] }]}>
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
                  ? progressGradient[0] 
                  : colors.neutral[100],
                borderColor: index < currentStep 
                  ? progressGradient[0] 
                  : colors.neutral[300],
              }
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default StepProgressIndicator;
