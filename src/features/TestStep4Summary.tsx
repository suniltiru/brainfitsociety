import React from 'react';
import { StyleSheet } from 'react-native';
import { Button, Card, Text as PaperText } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { completeTest } from '../store/testFlowSlice';
import { saveTestToBackend } from '../utils/api';
import type { RootState } from '../store/store';
import { useThemeMode } from '../app/ThemeContext';

const TestStep4Summary = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const { emotions, questions, behaviors, notes } = useSelector((state: RootState) => state.testFlow);
  const { theme } = useThemeMode();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
      backgroundColor: theme.colors.background,
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.roundness,
      padding: 24,
      elevation: 4,
      minWidth: 320,
      maxWidth: 400,
      alignItems: 'center',
      shadowColor: theme.colors.border,
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 16,
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      textAlign: 'center',
    },
    label: {
      color: theme.colors.text,
      fontSize: 16,
      marginBottom: 8,
      fontFamily: theme.fonts.regular,
    },
    item: {
      color: theme.colors.text,
      fontSize: 15,
      marginBottom: 4,
      fontFamily: theme.fonts.regular,
    },
    button: {
      marginTop: 18,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness,
      elevation: 2,
      width: 220,
    },
    buttonLabel: {
      color: theme.colors.surface,
      fontWeight: 'bold',
      fontSize: 17,
      fontFamily: theme.fonts.regular,
    },
  });

  const handleSave = async () => {
    try {
      await saveTestToBackend({ emotions, questions, behaviors, notes });
      import('../utils/offlineSync').then(({ clearDraft, queueSyncAction }) => {
        clearDraft();
        queueSyncAction({ type: 'completeTest' });
      });
    } catch (e) {
      // Optionally show error/snackbar
    }
    // Navigate to the finished screen instead of completing immediately
    navigation.navigate('TestFinished');
  };

  return (
    <Card style={styles.card}>
      <PaperText style={styles.title}>Step 4: Summary & Completion</PaperText>
      <PaperText style={styles.label}>Emotions: {emotions.join(', ')}</PaperText>
      <PaperText style={styles.label}>Questions & Answers:</PaperText>
      {questions.map((q, idx) => (
        <PaperText key={idx} style={styles.item}>- {q.question}: {q.answer}</PaperText>
      ))}
      <PaperText style={styles.label}>Behaviors:</PaperText>
      {behaviors.filter(b => b.selected).map((b, idx) => (
        <PaperText key={idx} style={styles.item}>- {b.behavior} {b.notes ? `(Notes: ${b.notes})` : ''}</PaperText>
      ))}
      <PaperText style={styles.label}>Notes: {notes}</PaperText>
      {/* TODO: Animation, allow editing by navigating back */}
      <Button
        mode="contained"
        onPress={handleSave}
        style={styles.button}
        labelStyle={styles.buttonLabel}
        accessibilityLabel="Save and finish test"
      >
        Save & Finish
      </Button>
    </Card>
  );
};

export default TestStep4Summary;
