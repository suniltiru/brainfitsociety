import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, RadioButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme/useAppTheme';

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
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();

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
      general: [colors.primary.main, colors.primary.dark],
      sleep: [colors.accent.main, colors.accent.dark],
      stress: [colors.semantic.error, colors.semantic.error],
      mood: [colors.secondary.main, colors.secondary.dark],
      relationships: [colors.semantic.success, colors.semantic.success],
      work: [colors.semantic.info, colors.semantic.info],
      health: [colors.semantic.success, colors.semantic.success],
      lifestyle: [colors.primary.light, colors.primary.main],
    };
    return gradientMap[cat.toLowerCase()] || [colors.primary.main, colors.primary.dark];
  };
  
  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    container: {
      borderRadius: 16,
      marginVertical: spacing.md,
      marginHorizontal: spacing.md,
      overflow: 'hidden',
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    header: {
      padding: spacing.lg,
    },
    headerContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    categoryText: {
      ...typography.h6,
      color: colors.neutral.white,
      fontWeight: '600',
    },
    questionNumber: {
      ...typography.caption,
      color: colors.neutral.white,
      opacity: 0.9,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    content: {
      padding: spacing.lg,
    },
    questionText: {
      ...typography.h5,
      lineHeight: 28,
      marginBottom: spacing.lg,
      fontWeight: '500',
    },
    optionsContainer: {
      marginBottom: spacing.md,
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.md,
      marginVertical: spacing.xs,
      borderRadius: 12,
      borderWidth: 2,
      minHeight: 56,
    },
    optionText: {
      ...typography.body1,
      marginLeft: spacing.sm,
      flex: 1,
      lineHeight: 22,
    },
    helperText: {
      ...typography.caption,
      textAlign: 'center',
      opacity: 0.7,
      fontStyle: 'italic',
    },
  });

  const categoryEmoji = getCategoryEmoji(category);
  const categoryGradient = getCategoryGradient(category);

  return (
    <View style={[styles.container, { backgroundColor: colors.neutral.white }]}>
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
        <Text style={[styles.questionText, { color: colors.neutral[900] }]}>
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
                    : colors.neutral[50],
                  borderColor: selectedAnswer === option 
                    ? categoryGradient[0] 
                    : colors.neutral[200],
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
                      : colors.neutral[900],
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
        <Text style={[styles.helperText, { color: colors.neutral[600] }]}>
          💡 Choose the option that best describes your experience
        </Text>
      </View>
    </View>
  );
};

export default QuestionCard;
