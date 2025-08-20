import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { Button, Chip, TextInput, Card, Text as PaperText, ProgressBar, Divider, Checkbox } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';
import { useDispatch, useSelector } from 'react-redux';
import { setBehaviors, setNotes, setStep } from '../store/testFlowSlice';
import type { RootState } from '../store/store';
import { LinearGradient } from 'expo-linear-gradient';
import MainLayout from '../components/MainLayout';

const BEHAVIORS = [
  'Talked to someone I trust',
  'Went for a walk or exercise',
  'Practiced meditation or mindfulness',
  'Ate comfort food',
  'Listened to music',
  'Took a warm bath or shower',
  'Wrote in a journal',
  'Watched a movie or TV show',
  'Did breathing exercises',
  'Spent time in nature',
  'Called a friend or family member',
  'Did a hobby I enjoy'
];

const TestStep3Behaviors = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const reduxBehaviors = useSelector((state: RootState) => state.testFlow.behaviors);
  const reduxNotes = useSelector((state: RootState) => state.testFlow.notes);
  const selectedEmotions = useSelector((state: RootState) => state.testFlow.emotions);
  const [selected, setSelected] = useState<string[]>(
    reduxBehaviors.length ? reduxBehaviors.filter(b => b.selected).map(b => b.behavior) : []
  );
  const [notes, setNotesState] = useState(reduxNotes || '');
  const { theme } = useThemeMode();
  const { width } = Dimensions.get('window');

  useEffect(() => {
    const behaviors = BEHAVIORS.map(b => ({ 
      behavior: b, 
      selected: selected.includes(b), 
      notes: selected.includes(b) ? notes : '' 
    }));
    dispatch(setBehaviors(behaviors));
    dispatch(setNotes(notes));
    dispatch(setStep(3));
    // Autosave to AsyncStorage for offline
    import('../utils/offlineSync').then(({ saveDraftLocally, queueSyncAction }) => {
      saveDraftLocally({
        emotions: selectedEmotions,
        questions: [],
        behaviors,
        notes,
        step: 3,
        inProgress: true,
      });
      queueSyncAction({ type: 'setBehaviors', payload: behaviors });
      queueSyncAction({ type: 'setNotes', payload: notes });
    });
  }, [selected, notes, dispatch, selectedEmotions]);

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
    selectionInfo: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
      paddingHorizontal: 4,
    },
    selectionText: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
    },
    clearButton: {
      fontSize: 14,
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      fontWeight: 'bold',
    },
    behaviorItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      padding: 12,
      marginBottom: 8,
      borderRadius: theme.roundness,
      borderWidth: 1,
      borderColor: 'transparent',
    },
    selectedBehaviorItem: {
      backgroundColor: theme.colors.accent + '20',
      borderColor: theme.colors.primary,
    },
    behaviorText: {
      flex: 1,
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      marginLeft: 12,
    },
    selectedBehaviorText: {
      fontWeight: 'bold',
      color: theme.colors.primary,
    },
    notesSection: {
      marginTop: 20,
    },
    notesTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      marginBottom: 12,
    },
    notesInput: {
      backgroundColor: theme.colors.background,
      borderRadius: theme.roundness,
      marginBottom: 8,
    },
    notesLength: {
      fontSize: 12,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'right',
      opacity: 0.7,
    },
    divider: {
      marginVertical: 20,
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

  const handleBehaviorToggle = (behavior: string) => {
    setSelected(prev => 
      prev.includes(behavior) 
        ? prev.filter(b => b !== behavior)
        : [...prev, behavior]
    );
  };

  const clearSelection = () => {
    setSelected([]);
  };

  const canProceed = selected.length > 0;

  return (
    <MainLayout 
      headerTitle="Helpful Behaviors"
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
          <PaperText style={styles.headerTitle}>Helpful Behaviors</PaperText>
          <PaperText style={styles.headerSubtitle}>
            What actions helped you cope or feel better?
          </PaperText>
        </LinearGradient>
      </Card>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <PaperText style={styles.progressLabel}>Step 3 of 4 - Behaviors</PaperText>
        <ProgressBar progress={0.75} style={styles.progressBar} color={theme.colors.primary} />
      </View>

      {/* Content */}
      <Card style={styles.contentCard}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <PaperText style={styles.instructionText}>
            Select the behaviors that helped you manage your emotions or that you found beneficial.
          </PaperText>

          {/* Selection Info */}
          <View style={styles.selectionInfo}>
            <PaperText style={styles.selectionText}>
              {selected.length} behavior{selected.length !== 1 ? 's' : ''} selected
            </PaperText>
            {selected.length > 0 && (
              <PaperText style={styles.clearButton} onPress={clearSelection}>
                Clear all
              </PaperText>
            )}
          </View>

          {/* Behaviors List */}
          {BEHAVIORS.map((behavior, index) => {
            const isSelected = selected.includes(behavior);
            return (
              <View 
                key={behavior}
                style={[
                  styles.behaviorItem,
                  isSelected && styles.selectedBehaviorItem
                ]}
              >
                <Checkbox
                  status={isSelected ? 'checked' : 'unchecked'}
                  onPress={() => handleBehaviorToggle(behavior)}
                  color={theme.colors.primary}
                />
                <PaperText 
                  style={[
                    styles.behaviorText,
                    isSelected && styles.selectedBehaviorText
                  ]}
                  onPress={() => handleBehaviorToggle(behavior)}
                >
                  {behavior}
                </PaperText>
              </View>
            );
          })}

          {/* Notes Section */}
          <View style={styles.notesSection}>
            <PaperText style={styles.notesTitle}>Additional Notes (Optional)</PaperText>
            <TextInput
              label="Any other behaviors or thoughts you'd like to share?"
              value={notes}
              onChangeText={setNotesState}
              style={styles.notesInput}
              multiline
              numberOfLines={4}
              placeholder="Share any other strategies that helped you or thoughts about your experience..."
              left={<TextInput.Icon icon="note-text" />}
            />
            <PaperText style={styles.notesLength}>
              {notes.length}/500 characters
            </PaperText>
          </View>

          <Divider style={styles.divider} />

          {/* Navigation Buttons */}
          <View style={styles.buttonContainer}>
            <Button
              mode="outlined"
              style={styles.backButton}
              labelStyle={[styles.buttonLabel, styles.backButtonLabel]}
              onPress={() => navigation.goBack()}
              accessibilityLabel="Go back to questions"
              icon="arrow-left"
            >
              Back
            </Button>
            
            <Button
              mode="contained"
              style={[styles.nextButton, !canProceed && styles.disabledButton]}
              labelStyle={styles.nextButtonLabel}
              onPress={() => navigation.navigate('TestFinished')}
              disabled={!canProceed}
              accessibilityLabel="Proceed to finish test"
              icon="arrow-right"
            >
              Finish Test
            </Button>
          </View>
        </ScrollView>
      </Card>
    </View>
    </MainLayout>
  );
};

export default TestStep3Behaviors;
