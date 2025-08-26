import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, RadioButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem, GradientPresets } from '../../theme/DesignSystem';
import { useThemeMode } from '../../app/ThemeContext';

interface QuestionCardProps {
  question: string;
  options: string[];
  selectedAnswer?: string;
  onAnswerSelect: (answer: string) => void;
  questionNumber: number;
  totalQuestions: number;
  category?: string;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  options,
  selectedAnswer,
  onAnswerSelect,
  questionNumber,
  totalQuestions,
  category = 'General',
}) => {
  const { theme } = useThemeMode();

  const getCategoryEmoji = (cat: string): string => {
    const emojiMap: { [key: string]: string } = {
      general: '🤔',
      sleep: '😴',
      stress: '😰',
      mood: '😊',
      relationships: '👥',
      work: '💼',
      health: '🏥',
      lifestyle: '🌱',
    };
    return emojiMap[cat.toLowerCase()] || '❓';
  };

  const getCategoryGradient = (cat: string): [string, string] => {
    const gradientMap: { [key: string]: [string, string] } = {
      general: [GradientPresets.primary[0], GradientPresets.primary[1]],
      sleep: [GradientPresets.calm[0], GradientPresets.calm[1]],
      stress: [GradientPresets.warning[0], GradientPresets.warning[1]],
      mood: [GradientPresets.emotional[0], GradientPresets.emotional[1]],
      relationships: [GradientPresets.success[0], GradientPresets.success[1]],
      work: [GradientPresets.info[0], GradientPresets.info[1]],
      health: [GradientPresets.wellness[0], GradientPresets.wellness[1]],
      lifestyle: [GradientPresets.energetic[0], GradientPresets.energetic[1]],
    };
    return gradientMap[cat.toLowerCase()] || [GradientPresets.primary[0], GradientPresets.primary[1]];
  };

  const categoryEmoji = getCategoryEmoji(category);
  const categoryGradient = getCategoryGradient(category);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      {/* Question Header */}
      <LinearGradient
        colors={categoryGradient}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.categoryText}>{categoryEmoji} {category}</Text>
          <Text style={styles.questionNumber}>
            Question {questionNumber} of {totalQuestions}
          </Text>
        </View>
      </LinearGradient>

      {/* Question Content */}
      <View style={styles.content}>
        <Text style={[styles.questionText, { color: theme.colors.text }]}>
          {question}
        </Text>

        {/* Answer Options */}
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionRow,
                {
                  backgroundColor: selectedAnswer === option 
                    ? `${categoryGradient[0]}20` 
                    : theme.colors.background,
                  borderColor: selectedAnswer === option 
                    ? categoryGradient[0] 
                    : DesignSystem.colors.neutral.gray200,
                }
              ]}
              onPress={() => onAnswerSelect(option)}
              activeOpacity={0.7}
            >
              <RadioButton
                value={option}
                status={selectedAnswer === option ? 'checked' : 'unchecked'}
                onPress={() => onAnswerSelect(option)}
                color={categoryGradient[0]}
              />
              <Text 
                style={[
                  styles.optionText, 
                  { 
                    color: selectedAnswer === option 
                      ? categoryGradient[0] 
                      : theme.colors.text,
                    fontWeight: selectedAnswer === option ? '600' : '400',
                  }
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Helper Text */}
        <Text style={[styles.helperText, { color: theme.colors.text }]}>
          💡 Choose the option that best describes your experience
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: DesignSystem.borderRadius.lg,
    marginVertical: DesignSystem.spacing.md,
    marginHorizontal: DesignSystem.spacing.md,
    overflow: 'hidden',
    ...DesignSystem.shadows.md,
  },
  header: {
    padding: DesignSystem.spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryText: {
    ...DesignSystem.typography.h6,
    color: DesignSystem.colors.neutral.white,
    fontWeight: '600',
  },
  questionNumber: {
    ...DesignSystem.typography.caption,
    color: DesignSystem.colors.neutral.white,
    opacity: 0.9,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  content: {
    padding: DesignSystem.spacing.lg,
  },
  questionText: {
    ...DesignSystem.typography.h5,
    lineHeight: 28,
    marginBottom: DesignSystem.spacing.lg,
    fontWeight: '500',
  },
  optionsContainer: {
    marginBottom: DesignSystem.spacing.md,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: DesignSystem.spacing.md,
    marginVertical: DesignSystem.spacing.xs,
    borderRadius: DesignSystem.borderRadius.md,
    borderWidth: 2,
    minHeight: 56,
  },
  optionText: {
    ...DesignSystem.typography.body1,
    marginLeft: DesignSystem.spacing.sm,
    flex: 1,
    lineHeight: 22,
  },
  helperText: {
    ...DesignSystem.typography.caption,
    textAlign: 'center',
    opacity: 0.7,
    fontStyle: 'italic',
  },
});

export default QuestionCard;
