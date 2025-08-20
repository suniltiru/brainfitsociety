import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Button, TextInput, Card, Text as PaperText, ProgressBar, Divider, Chip } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { setQuestions, setStep } from '../store/testFlowSlice';
import type { RootState } from '../store/store';
import { useThemeMode } from '../app/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import MainLayout from '../components/MainLayout';

const DYNAMIC_QUESTIONS = [
  'What made you feel this way today?',
  'How did you respond to these emotions?',
  'What would you like to change or improve next time?',
  'What positive moment stood out to you today?'
];

const TestStep2Questions = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const reduxQuestions = useSelector((state: RootState) => state.testFlow.questions);
  const selectedEmotions = useSelector((state: RootState) => state.testFlow.emotions);
  const [answers, setAnswers] = useState<string[]>(
    reduxQuestions.length ? reduxQuestions.map(q => q.answer) : Array(DYNAMIC_QUESTIONS.length).fill('')
  );
  const { theme } = useThemeMode();
  const { width } = Dimensions.get('window');

  useEffect(() => {
    const questions = DYNAMIC_QUESTIONS.map((q, idx) => ({ question: q, answer: answers[idx] || '' }));
    dispatch(setQuestions(questions));
    dispatch(setStep(2));
    // Autosave to AsyncStorage for offline
    import('../utils/offlineSync').then(({ saveDraftLocally, queueSyncAction }) => {
      saveDraftLocally({
        emotions: selectedEmotions,
        questions,
        behaviors: [],
        notes: '',
        step: 2,
        inProgress: true,
      });
      queueSyncAction({ type: 'setQuestions', payload: questions });
    });
  }, [answers, dispatch, selectedEmotions]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    headerCard: {
      margin: 16,
      marginBottom: 8,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 4,
      overflow: 'hidden',
    },
    headerGradient: {
      padding: 20,
      alignItems: 'center',
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      textAlign: 'center',
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 14,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      opacity: 0.9,
    },
    progressContainer: {
      padding: 16,
      backgroundColor: theme.colors.surface,
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: theme.roundness,
      elevation: 2,
    },
    progressLabel: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      marginBottom: 8,
      textAlign: 'center',
    },
    progressBar: {
      height: 6,
      borderRadius: 3,
    },
    contentCard: {
      margin: 16,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      flex: 1,
    },
    scrollContent: {
      padding: 20,
    },
    instructionText: {
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 20,
      lineHeight: 22,
    },
    emotionSummary: {
      marginBottom: 20,
      padding: 16,
      backgroundColor: theme.colors.background,
      borderRadius: theme.roundness,
    },
    emotionTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      marginBottom: 8,
    },
    emotionChips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    emotionChip: {
      margin: 4,
      backgroundColor: theme.colors.accent,
    },
    questionContainer: {
      marginBottom: 24,
    },
    questionNumber: {
      fontSize: 14,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      marginBottom: 8,
    },
    questionText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      marginBottom: 12,
    },
    answerInput: {
      backgroundColor: theme.colors.background,
      borderRadius: theme.roundness,
      marginBottom: 8,
    },
    answerLength: {
      fontSize: 12,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'right',
      opacity: 0.7,
    },
    progressInfo: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
      paddingHorizontal: 4,
    },
    progressText: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
    },
    completionText: {
      fontSize: 14,
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      fontWeight: 'bold',
    },
    divider: {
      marginVertical: 16,
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: 12,
    },
    backButton: {
      flex: 1,
      borderColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
    },
    nextButton: {
      flex: 2,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
      elevation: 3,
    },
    buttonLabel: {
      fontSize: 16,
      fontWeight: 'bold',
      fontFamily: theme.fonts.regular,
    },
    backButtonLabel: {
      color: theme.colors.primary,
    },
    nextButtonLabel: {
      color: theme.colors.surface,
    },
    disabledButton: {
      backgroundColor: theme.colors.border,
    },
  });

  const handleAnswerChange = (index: number, text: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = text;
    setAnswers(newAnswers);
  };

  const answeredQuestions = answers.filter(answer => answer.trim().length > 0).length;
  const canProceed = answeredQuestions >= 2; // Require at least 2 answers

  return (
    <MainLayout 
      headerTitle="Reflection Questions"
      showBottomNavigation={false}
      showBackButton={true}
      showProfileInfo={false}
    >
      <View style={styles.container}>
      {/* Header */}
      <Card style={styles.headerCard}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <PaperText style={styles.headerTitle}>Reflection Questions</PaperText>
          <PaperText style={styles.headerSubtitle}>
            Help us understand your experience better
          </PaperText>
        </LinearGradient>
      </Card>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <PaperText style={styles.progressLabel}>Step 2 of 4 - Questions</PaperText>
        <ProgressBar progress={0.5} style={styles.progressBar} color={theme.colors.primary} />
      </View>

      {/* Content */}
      <Card style={styles.contentCard}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <PaperText style={styles.instructionText}>
            Based on your emotions, please answer these reflection questions. At least 2 responses are required.
          </PaperText>

          {/* Emotion Summary */}
          {selectedEmotions.length > 0 && (
            <View style={styles.emotionSummary}>
              <PaperText style={styles.emotionTitle}>Your selected emotions:</PaperText>
              <View style={styles.emotionChips}>
                {selectedEmotions.map((emotion, idx) => (
                  <Chip key={idx} style={styles.emotionChip} icon="heart">
                    {emotion}
                  </Chip>
                ))}
              </View>
            </View>
          )}

          {/* Progress Info */}
          <View style={styles.progressInfo}>
            <PaperText style={styles.progressText}>
              {answeredQuestions} of {DYNAMIC_QUESTIONS.length} questions answered
            </PaperText>
            <PaperText style={styles.completionText}>
              {canProceed ? 'Ready to continue' : 'Need 2+ answers'}
            </PaperText>
          </View>

          {/* Questions */}
          {DYNAMIC_QUESTIONS.map((question, index) => (
            <View key={index} style={styles.questionContainer}>
              <PaperText style={styles.questionNumber}>Question {index + 1}</PaperText>
              <PaperText style={styles.questionText}>{question}</PaperText>
              <TextInput
                value={answers[index]}
                onChangeText={(text) => handleAnswerChange(index, text)}
                placeholder="Share your thoughts..."
                multiline
                numberOfLines={4}
                style={styles.answerInput}
                left={<TextInput.Icon icon="comment-text" />}
              />
              <PaperText style={styles.answerLength}>
                {answers[index].length}/500 characters
              </PaperText>
            </View>
          ))}

          <Divider style={styles.divider} />

          {/* Navigation Buttons */}
          <View style={styles.buttonContainer}>
            <Button
              mode="outlined"
              style={styles.backButton}
              labelStyle={[styles.buttonLabel, styles.backButtonLabel]}
              onPress={() => navigation.goBack()}
              accessibilityLabel="Go back to emotions"
              icon="arrow-left"
            >
              Back
            </Button>
            
            <Button
              mode="contained"
              style={[styles.nextButton, !canProceed && styles.disabledButton]}
              labelStyle={styles.nextButtonLabel}
              onPress={() => navigation.navigate('TestStep3Behaviors')}
              disabled={!canProceed}
              accessibilityLabel="Proceed to behaviors"
              icon="arrow-right"
            >
              Next: Behaviors
            </Button>
          </View>
        </ScrollView>
      </Card>
    </View>
    </MainLayout>
  );
};

export default TestStep2Questions;
