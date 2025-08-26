// Enhanced Test Step 2 - Questions Screen - Design-Compliant
import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing } from '../../theme/EnhancedDesignSystem';
import type { RootStackParamList } from '../../types';

const { width } = Dimensions.get('window');

interface Question {
  id: string;
  text: string;
  type: 'scale' | 'multiple-choice';
  options?: string[];
  answer?: string | number;
}

const questions: Question[] = [
  {
    id: '1',
    text: 'How would you rate your overall well-being today?',
    type: 'scale',
  },
  {
    id: '2',
    text: 'Which statement best describes your energy level?',
    type: 'multiple-choice',
    options: [
      'I feel energetic and motivated',
      'I have moderate energy',
      'I feel somewhat tired',
      'I feel exhausted or drained',
    ],
  },
  {
    id: '3',
    text: 'How well are you managing stress currently?',
    type: 'scale',
  },
  {
    id: '4',
    text: 'Which area would you most like to improve?',
    type: 'multiple-choice',
    options: [
      'Sleep quality',
      'Stress management',
      'Physical health',
      'Emotional wellness',
      'Relationships',
    ],
  },
  {
    id: '5',
    text: 'How satisfied are you with your work-life balance?',
    type: 'scale',
  },
];

const TestStep2QuestionsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});

  const currentQuestion = questions[currentQuestionIndex];
  const progress = (currentQuestionIndex + 1) / questions.length;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswer = useCallback((answer: string | number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer,
    }));
  }, [currentQuestion.id]);

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      // Navigate to next step with answers
      navigation.navigate('TestStep3Behaviors');
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [isLastQuestion, navigation]);

  const handleBack = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  }, [currentQuestionIndex, navigation]);

  const renderScaleQuestion = () => {
    const scaleValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const currentAnswer = answers[currentQuestion.id] as number;

    return (
      <View style={styles.scaleContainer}>
        <Text style={styles.scaleLabel}>Rate from 1 (Poor) to 10 (Excellent)</Text>
        <View style={styles.scaleButtons}>
          {scaleValues.map((value) => (
            <TouchableOpacity
              key={value}
              style={[
                styles.scaleButton,
                currentAnswer === value && styles.scaleButtonSelected,
              ]}
              onPress={() => handleAnswer(value)}
            >
              <Text
                style={[
                  styles.scaleButtonText,
                  currentAnswer === value && styles.scaleButtonTextSelected,
                ]}
              >
                {value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.scaleLegend}>
          <Text style={styles.scaleLegendText}>Poor</Text>
          <Text style={styles.scaleLegendText}>Excellent</Text>
        </View>
      </View>
    );
  };

  const renderMultipleChoiceQuestion = () => {
    const currentAnswer = answers[currentQuestion.id] as string;

    return (
      <View style={styles.optionsContainer}>
        {currentQuestion.options?.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionButton,
              currentAnswer === option && styles.optionButtonSelected,
            ]}
            onPress={() => handleAnswer(option)}
          >
            <View style={[
              styles.optionRadio,
              currentAnswer === option && styles.optionRadioSelected,
            ]}>
              {currentAnswer === option && (
                <View style={styles.optionRadioDot} />
              )}
            </View>
            <Text
              style={[
                styles.optionText,
                currentAnswer === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const hasAnswer = currentQuestion.id in answers;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary.main, Colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.stepIndicator}>
              Step 2 of 4 • Question {currentQuestionIndex + 1} of {questions.length}
            </Text>
            <Text style={styles.headerTitle}>Quick Assessment</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>{Math.round(progress * 100)}% complete</Text>
        </View>

        {/* Question Card */}
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.questionCard}>
            <Text style={styles.questionText}>{currentQuestion.text}</Text>
            
            {currentQuestion.type === 'scale' 
              ? renderScaleQuestion() 
              : renderMultipleChoiceQuestion()
            }
          </View>
        </ScrollView>

        {/* Navigation */}
        <View style={styles.footer}>
          <Button
            mode="contained"
            onPress={handleNext}
            disabled={!hasAnswer}
            style={[styles.nextButton, !hasAnswer && styles.nextButtonDisabled]}
            contentStyle={styles.buttonContent}
            buttonColor={hasAnswer ? Colors.primary.main : Colors.neutral[300]}
            textColor={Colors.neutral.white}
          >
            {isLastQuestion ? 'Continue to Behaviors' : 'Next Question'}
          </Button>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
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
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.neutral.white + '30',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.neutral.white,
    borderRadius: 3,
  },
  progressText: {
    ...Typography.caption,
    color: Colors.neutral.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  questionCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  questionText: {
    ...Typography.h3,
    color: Colors.neutral[900],
    marginBottom: Spacing.xl,
    lineHeight: 32,
  },
  scaleContainer: {
    alignItems: 'center',
  },
  scaleLabel: {
    ...Typography.body2,
    color: Colors.neutral[600],
    marginBottom: Spacing.lg,
  },
  scaleButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  scaleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.neutral[100],
    borderWidth: 2,
    borderColor: Colors.neutral[300],
    justifyContent: 'center',
    alignItems: 'center',
  },
  scaleButtonSelected: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  scaleButtonText: {
    ...Typography.body1,
    fontWeight: '600',
    color: Colors.neutral[700],
  },
  scaleButtonTextSelected: {
    color: Colors.neutral.white,
  },
  scaleLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  scaleLegendText: {
    ...Typography.caption,
    color: Colors.neutral[500],
  },
  optionsContainer: {
    gap: Spacing.md,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.neutral[50],
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
  },
  optionButtonSelected: {
    backgroundColor: Colors.primary.main + '10',
    borderColor: Colors.primary.main,
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.neutral[400],
    marginRight: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionRadioSelected: {
    borderColor: Colors.primary.main,
  },
  optionRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary.main,
  },
  optionText: {
    ...Typography.body1,
    color: Colors.neutral[700],
    flex: 1,
  },
  optionTextSelected: {
    color: Colors.primary.main,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  nextButton: {
    borderRadius: 12,
    elevation: 0,
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  buttonContent: {
    height: 48,
  },
});

export default TestStep2QuestionsScreen;
