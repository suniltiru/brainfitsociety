import React, { useState, useEffect } from 'react';
import AppHeader from '../../components/layout/AppHeader';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Button, Card, Text as PaperText, Chip } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { completeTest } from '../../store/testFlowSlice';
import { saveTestToBackend } from '../../utils/api';
import type { RootState } from '../../store/store';
import { useThemeMode } from '../../hooks/useTheme';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';

const TestFinishedScreen = ({ navigation }: any) => {
  const user = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  const { emotions, questions, behaviors, notes } = useSelector((state: RootState) => state.testFlow);
  const { theme } = useThemeMode();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const { width } = Dimensions.get('window');

  useEffect(() => {
    // Auto-save the test results
    handleSave();
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      padding: 20,
      alignItems: 'center',
    },
    congratsCard: {
      marginBottom: 24,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 4,
      overflow: 'hidden',
      width: width - 40,
    },
    congratsGradient: {
      padding: 32,
      alignItems: 'center',
    },
    congratsTitle: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      textAlign: 'center',
      marginBottom: 8,
    },
    congratsSubtitle: {
      fontSize: 16,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      opacity: 0.9,
    },
    summaryCard: {
      marginBottom: 24,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      padding: 24,
      width: width - 40,
    },
    summaryTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      marginBottom: 16,
      textAlign: 'center',
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      marginBottom: 8,
      marginTop: 12,
    },
    emotionChip: {
      margin: 4,
      backgroundColor: theme.colors.accent,
    },
    emotionsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 12,
    },
    questionItem: {
      backgroundColor: theme.colors.background,
      padding: 12,
      borderRadius: theme.roundness,
      marginBottom: 8,
    },
    questionText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      marginBottom: 4,
    },
    answerText: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      fontStyle: 'italic',
    },
    behaviorItem: {
      backgroundColor: theme.colors.background,
      padding: 8,
      borderRadius: theme.roundness,
      marginBottom: 4,
    },
    behaviorText: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
    },
    notesText: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      fontStyle: 'italic',
      backgroundColor: theme.colors.background,
      padding: 12,
      borderRadius: theme.roundness,
      marginTop: 8,
    },
    actionCard: {
      marginBottom: 24,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      padding: 24,
      width: width - 40,
      alignItems: 'center',
    },
    actionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      marginBottom: 12,
      textAlign: 'center',
    },
    actionDescription: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 20,
      lineHeight: 20,
    },
    primaryButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
      elevation: 3,
      marginBottom: 12,
      minWidth: 200,
    },
    secondaryButton: {
      borderColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
      marginBottom: 12,
      minWidth: 200,
    },
    buttonLabel: {
      fontSize: 16,
      fontWeight: 'bold',
      fontFamily: theme.fonts.regular,
    },
    primaryButtonLabel: {
      color: theme.colors.surface,
    },
    secondaryButtonLabel: {
      color: theme.colors.primary,
    },
    statusChip: {
      marginTop: 12,
      backgroundColor: saved ? '#4CAF50' : theme.colors.accent,
    },
    lottieContainer: {
      height: 100,
      width: 100,
      marginBottom: 16,
    },
  });

  const handleSave = async () => {
    if (saved) return;
    
    setSaving(true);
    try {
      await saveTestToBackend({ emotions, questions, behaviors, notes });
      // Clear offline draft
      import('../../utils/offlineSync').then(({ clearDraft, queueSyncAction }) => {
        clearDraft();
        queueSyncAction({ type: 'completeTest' });
      });
      setSaved(true);
    } catch (error) {
      console.error('Failed to save test:', error);
      // Keep the data locally for retry
    } finally {
      setSaving(false);
    }
  };

  const handleFinish = () => {
    dispatch(completeTest());
    navigation.navigate('Home');
  };

  const handleViewProgress = () => {
    dispatch(completeTest());
    navigation.navigate('MyTests');
  };

  const selectedEmotions = emotions.filter(Boolean);
  const answeredQuestions = questions.filter(q => q.answer.trim());
  const selectedBehaviors = behaviors.filter(b => b.selected);


  return (
    <View style={styles.container}>
  <AppHeader />
      <View style={styles.scrollContent}>
        {/* Congratulations Header */}
        <Card style={styles.congratsCard}>
          <LinearGradient
            colors={['#4CAF50', '#45A049']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.congratsGradient}
          >
            <View style={styles.lottieContainer}>
              <LottieView
                source={require('../../../assets/animations/success-lottie.json')}
                autoPlay
                loop={false}
                style={{ width: 120, height: 120 }}
              />
            </View>
            <PaperText style={styles.congratsTitle}>🎉 Assessment Complete!</PaperText>
            <PaperText style={styles.congratsSubtitle}>
              Thank you for taking the time to explore your emotional wellness. Your insights have been saved successfully.
            </PaperText>
          </LinearGradient>
        </Card>

        {/* Test Summary */}
        <Card style={styles.summaryCard}>
          <PaperText style={styles.summaryTitle}>Your Journey Summary</PaperText>
          
          {/* Emotions */}
          <PaperText style={styles.sectionTitle}>Emotions Identified ({selectedEmotions.length})</PaperText>
          <View style={styles.emotionsContainer}>
            {selectedEmotions.map((emotion, idx) => (
              <Chip key={idx} style={styles.emotionChip} icon="heart">
                {emotion}
              </Chip>
            ))}
          </View>

          {/* Questions & Answers */}
          <PaperText style={styles.sectionTitle}>Reflections ({answeredQuestions.length})</PaperText>
          {answeredQuestions.map((q, idx) => (
            <View key={idx} style={styles.questionItem}>
              <PaperText style={styles.questionText}>{q.question}</PaperText>
              <PaperText style={styles.answerText}>"{q.answer}"</PaperText>
            </View>
          ))}

          {/* Behaviors */}
          <PaperText style={styles.sectionTitle}>Helpful Behaviors ({selectedBehaviors.length})</PaperText>
          {selectedBehaviors.map((b, idx) => (
            <View key={idx} style={styles.behaviorItem}>
              <PaperText style={styles.behaviorText}>• {b.behavior}</PaperText>
            </View>
          ))}

          {/* Notes */}
          {notes && (
            <>
              <PaperText style={styles.sectionTitle}>Additional Notes</PaperText>
              <PaperText style={styles.notesText}>"{notes}"</PaperText>
            </>
          )}
        </Card>

        {/* Action Section */}
        <Card style={styles.actionCard}>
          <PaperText style={styles.actionTitle}>What's Next?</PaperText>
          <PaperText style={styles.actionDescription}>
            Your responses have been saved. Continue tracking your progress or explore more features.
          </PaperText>
          
          <Button
            mode="contained"
            style={styles.primaryButton}
            labelStyle={[styles.buttonLabel, styles.primaryButtonLabel]}
            onPress={handleViewProgress}
            accessibilityLabel="View my progress"
            icon="chart-line"
          >
            View My Progress
          </Button>
          
          <Button
            mode="outlined"
            style={styles.secondaryButton}
            labelStyle={[styles.buttonLabel, styles.secondaryButtonLabel]}
            onPress={handleFinish}
            accessibilityLabel="Return to home"
            icon="home"
          >
            Return to Home
          </Button>

          {/* Save Status */}
          <Chip 
            icon={saved ? "check-circle" : saving ? "loading" : "cloud-upload"} 
            style={styles.statusChip}
          >
            {saved ? "Saved Successfully" : saving ? "Saving..." : "Not Saved"}
          </Chip>
        </Card>
      </View>
    </View>
  );
};

export default TestFinishedScreen;
