// Enhanced Test Step 2 - Questions Screen - Design-Compliant
// Enhanced Test Step 2 - Questions Screen - Design-Compliant
import React, { useState, useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { ModernTestScreen } from '../../components/layout';
import type { RootState } from '../../store/store';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';

const { width } = Dimensions.get('window');

interface Question {
  id: string;
  text: string;
  type: 'scale' | 'multiple-choice';
  options?: string[];
  answer?: string | number;
  description?: string;
  privateNotes?: string;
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
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const user = useSelector((state: any) => state.user);
  const { questions: existingQuestions } = useSelector((state: RootState) => state.testFlow);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const scrollViewRef = React.useRef<ScrollView>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [descriptions, setDescriptions] = useState<Record<string, string>>({});
  const [privateNotes, setPrivateNotes] = useState<Record<string, string>>({});
  const [showHelpModal, setShowHelpModal] = useState(false);
  // State for questions navigation and answers
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [activeInputId, setActiveInputId] = useState<string | null>(null);

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  // Keyboard event listeners
  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
      setActiveInputId(null);
    });

    return () => {
      showSubscription?.remove();
      hideSubscription?.remove();
    };
  }, []);

  // Load existing questions from Redux when component mounts
  useEffect(() => {
    if (existingQuestions && existingQuestions.length > 0) {
      const answersMap: Record<string, string | number> = {};
      existingQuestions.forEach((q, index) => {
        if (q.answer && q.answer.trim()) {
          answersMap[`${index + 1}`] = q.answer; // Map to question IDs (1, 2, 3, etc.)
        }
      });
      if (Object.keys(answersMap).length > 0) {
        setAnswers(answersMap);
      }
    }
  }, [existingQuestions]);

  // Scroll to top when screen mounts or when question changes
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }, 100);
    return () => clearTimeout(timer);
  }, [currentQuestionIndex]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = (currentQuestionIndex + 1) / questions.length;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswer = useCallback((answer: string | number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer,
    }));
  }, [currentQuestion.id]);

  const handleDescriptionChange = useCallback((text: string) => {
    setDescriptions(prev => ({
      ...prev,
      [currentQuestion.id]: text,
    }));
  }, [currentQuestion.id]);

  const handleNotesChange = useCallback((text: string) => {
    setPrivateNotes(prev => ({
      ...prev,
      [currentQuestion.id]: text,
    }));
  }, [currentQuestion.id]);

  const handleTextInputFocus = useCallback((inputType: string) => {
    setActiveInputId(inputType);
    // Scroll to bottom when text input is focused
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
      // Additional scroll to ensure visibility above keyboard
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }, 50);
  }, []);

  // Navigation handlers with unified ModernTestScreen approach

  const handleBack = useCallback(() => {
    // Dismiss keyboard before navigation
    Keyboard.dismiss();
    
    if (currentQuestionIndex > 0) {
      // Navigate to previous question
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      // Navigate to previous test step
      navigation.goBack();
    }
  }, [currentQuestionIndex, navigation]);

  const handleHome = useCallback(() => {
    try {
      navigation.navigate('Dashboard');
    } catch (error) {
      console.log('Navigation error:', error);
      navigation.goBack();
    }
  }, [navigation]);

  // Computed values for modern features
  const answeredCount = Object.keys(answers).length;
  const canContinue = answeredCount >= Math.ceil(questions.length * 0.6); // 60% minimum
  const hasAnswer = currentQuestion.id in answers;

  // Modern features handlers
  const handleSwipeLeft = useCallback(() => {
    // Navigate to next if current question is answered
    if (hasAnswer && currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (canContinue) {
      navigation.navigate('TestStep3Behaviors');
    }
  }, [hasAnswer, currentQuestionIndex, questions.length, canContinue, navigation]);

  const handleSwipeRight = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  }, [currentQuestionIndex, navigation]);

  const handleModernNext = useCallback(() => {
    // Smart navigation: handle question progression or step transition
    if (isLastQuestion || canContinue) {
      // Ready to move to next test step
      navigation.navigate('TestStep3Behaviors');
    } else if (hasAnswer && currentQuestionIndex < questions.length - 1) {
      // Move to next question
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [isLastQuestion, canContinue, hasAnswer, currentQuestionIndex, questions.length, navigation]);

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

  // Floating actions and help content for modern features
  const helpContent = (
    <View style={{ padding: 16 }}>
      <Text style={[styles.questionText, { fontSize: 18, fontWeight: 'bold', marginBottom: 12 }]}>Assessment Guidelines</Text>
      <Text style={styles.questionText}>
        • Answer each question honestly based on how you feel right now{"\n"}
        • You need to answer at least {Math.ceil(questions.length * 0.6)} questions to continue{"\n"}
        • Use the scale from 1 (strongly disagree) to 5 (strongly agree){"\n"}
        • Add private notes to remember your thoughts
      </Text>
    </View>
  );

  const floatingActions = [
    {
      icon: 'help-circle-outline',
      label: 'Help',
      onPress: () => setShowHelpModal(true),
      backgroundColor: '#6B46C1',
    },
    {
      icon: 'note-edit-outline',
      label: 'Notes',
      onPress: () => {},
    },
    {
      icon: 'refresh',
      label: 'Reset',
      onPress: () => setAnswers({}),
    },
  ];

  return (
    <ModernTestScreen
      title="Questions"
      step={3}
      totalSteps={5}
      onBack={handleBack}
      onNext={handleModernNext}
      nextLabel={isLastQuestion || canContinue ? "Continue" : "Next"}
      backLabel={currentQuestionIndex > 0 ? "Previous" : "Back"}
      onInfo={handleHome}
      nextDisabled={!hasAnswer && !canContinue}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
      helpContent={helpContent}
    >
      {/* Question Card */}
      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(120, keyboardHeight + 50) }
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.questionCard}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <Text style={[styles.questionText, { fontSize: 14, color: colors.neutral[600] }]}>
              Question {currentQuestionIndex + 1} of {questions.length}
            </Text>
            <Text style={[styles.questionText, { fontSize: 14, color: colors.primary.main }]}>
              {answeredCount} answered
            </Text>
          </View>
          
          <Text style={styles.questionText}>{currentQuestion.text}</Text>
          
          {/* Answer Section */}
          {currentQuestion.type === 'scale' 
            ? renderScaleQuestion() 
            : renderMultipleChoiceQuestion()
          }
          
          {/* Description Section */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Description (Optional)</Text>
            <Text style={styles.inputHint}>Add context about your answer</Text>
            <TextInput
              style={styles.descriptionInput}
              placeholder="Describe what influenced your answer..."
              value={descriptions[currentQuestion.id] || ''}
              onChangeText={handleDescriptionChange}
              onFocus={() => handleTextInputFocus('description')}
              onBlur={() => setActiveInputId(null)}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              returnKeyType="done"
              blurOnSubmit={true}
            />
          </View>
          
          {/* Private Notes Section */}
          <View style={styles.inputSection}>
            <View style={styles.privateHeader}>
              <MaterialCommunityIcons
                name="lock"
                size={16}
                color={colors.neutral[500]}
              />
              <Text style={styles.inputLabel}>Private Notes</Text>
            </View>
            <Text style={styles.inputHint}>Personal thoughts (completely private)</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Your personal reflection..."
              value={privateNotes[currentQuestion.id] || ''}
              onChangeText={handleNotesChange}
              onFocus={() => handleTextInputFocus('notes')}
              onBlur={() => setActiveInputId(null)}
              multiline
              numberOfLines={2}
              textAlignVertical="top"
              returnKeyType="done"
              blurOnSubmit={true}
            />
          </View>
          
          {/* Question Navigation */}
          {/* Question navigation removed - using ModernTestScreen controls only */}
        </View>
      </ScrollView>
        
        {/* Fixed bottom navigation removed - using ModernTestScreen controls only */}

        {/* Help Modal */}
        <Modal
          visible={showHelpModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowHelpModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Quick Assessment Help</Text>
                <TouchableOpacity
                  onPress={() => setShowHelpModal(false)}
                  style={styles.closeButton}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color={colors.neutral[600]}
                  />
                </TouchableOpacity>
              </View>
              
              <View style={styles.helpContent}>
                <View style={styles.helpItem}>
                  <MaterialCommunityIcons
                    name="help-circle"
                    size={24}
                    color={colors.primary.main}
                    style={styles.helpIcon}
                  />
                  <Text style={styles.helpText}>
                    <Text style={styles.helpTextBold}>Answer honestly</Text> - there are no right or wrong answers
                  </Text>
                </View>
                
                <View style={styles.helpItem}>
                  <MaterialCommunityIcons
                    name="note-text"
                    size={24}
                    color={colors.primary.main}
                    style={styles.helpIcon}
                  />
                  <Text style={styles.helpText}>
                    <Text style={styles.helpTextBold}>Add descriptions</Text> to provide context for your answers
                  </Text>
                </View>
                
                <View style={styles.helpItem}>
                  <MaterialCommunityIcons
                    name="lock"
                    size={24}
                    color={colors.semantic.error}
                    style={styles.helpIcon}
                  />
                  <Text style={styles.helpText}>
                    <Text style={styles.helpTextBold}>Private notes</Text> are completely confidential and for your reflection only
                  </Text>
                </View>
              </View>
              
              <Button
                mode="contained"
                onPress={() => setShowHelpModal(false)}
                style={styles.modalButton}
                buttonColor={colors.primary.main}
                textColor={colors.neutral.white}
              >
                Got it!
              </Button>
            </View>
          </View>
        </Modal>

        {/* Confirmation modal removed - using direct navigation */}
    </ModernTestScreen>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
    height: 56, // Compact height
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    minWidth: 60,
  },
  backButtonText: {
    ...typography.body2,
    color: colors.primary.main,
    marginLeft: 4,
    fontWeight: '500',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  infoButton: {
    padding: spacing.xs,
    borderRadius: 20,
    minWidth: 40,
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.h5,
    color: colors.neutral[900],
    fontWeight: '600',
    textAlign: 'center',
  },

  // Progress
  progressContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.neutral[50],
  },
  progressBackground: {
    height: 4,
    backgroundColor: colors.neutral[200],
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.main,
    borderRadius: 2,
  },
  progressText: {
    ...typography.caption,
    color: colors.neutral[500],
    textAlign: 'center',
    fontSize: 12,
  },

  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.sm,
    minHeight: '100%',
  },
  questionCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 20,
    padding: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.md,
    marginHorizontal: spacing.xs,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
    minHeight: 400,
  },
  questionText: {
    ...typography.h3,
    color: colors.neutral[900],
    marginBottom: spacing.lg,
    lineHeight: 28,
    textAlign: 'left',
    fontSize: 20,
    fontWeight: '600',
  },
  
  // Scale Question
  scaleContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingVertical: spacing.sm,
  },
  scaleLabel: {
    ...typography.body2,
    color: colors.neutral[600],
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  scaleButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  scaleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.neutral[100],
    borderWidth: 2,
    borderColor: colors.neutral[300],
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
  },
  scaleButtonSelected: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
  },
  scaleButtonText: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.neutral[700],
  },
  scaleButtonTextSelected: {
    color: colors.neutral.white,
  },
  scaleLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  scaleLegendText: {
    ...typography.caption,
    color: colors.neutral[500],
  },
  
  // Multiple Choice
  optionsContainer: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.neutral[50],
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.neutral[200],
  },
  optionButtonSelected: {
    backgroundColor: colors.primary.main + '10',
    borderColor: colors.primary.main,
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.neutral[400],
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionRadioSelected: {
    borderColor: colors.primary.main,
  },
  optionRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary.main,
  },
  optionText: {
    ...typography.body1,
    color: colors.neutral[700],
    flex: 1,
  },
  optionTextSelected: {
    color: colors.primary.main,
    fontWeight: '600',
  },

  // Input Sections - Compact
  inputSection: {
    marginTop: spacing.md,
  },
  inputLabel: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.neutral[800],
    marginBottom: spacing.xs,
  },
  inputHint: {
    ...typography.caption,
    color: colors.neutral[500],
    marginBottom: spacing.sm,
  },
  privateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: 12,
    padding: spacing.md,
    minHeight: 80,
    maxHeight: 120,
    ...typography.body2,
    color: colors.neutral[800],
    backgroundColor: colors.neutral[50],
  },
  notesInput: {
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: 12,
    padding: spacing.md,
    minHeight: 60,
    maxHeight: 100,
    ...typography.body2,
    color: colors.neutral[800],
    backgroundColor: colors.neutral[50],
  },

  // Footer - Static and compact
  footer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.neutral.white,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
  },
  
  // Modal styles for help
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  modalContent: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    width: '100%',
    maxWidth: 400,
    elevation: 8,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  modalTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    fontWeight: '600',
  },
  closeButton: {
    padding: spacing.xs,
    borderRadius: 20,
  },
  helpContent: {
    marginBottom: spacing.lg,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  helpIcon: {
    marginRight: spacing.md,
    marginTop: 2,
  },
  helpText: {
    ...typography.body2,
    color: colors.neutral[700],
    flex: 1,
    lineHeight: 20,
  },
  helpTextBold: {
    fontWeight: '600',
    color: colors.neutral[900],
  },
  modalButton: {
    borderRadius: 12,
    flex: 1,
  },
  
  // Navigation-related styles removed - using ModernTestScreen controls only
});

export default TestStep2QuestionsScreen;
