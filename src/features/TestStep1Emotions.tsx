import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { Button, Chip, TextInput, Card, Text as PaperText, ProgressBar, Divider } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';
import { useDispatch, useSelector } from 'react-redux';
import { setEmotions, setStep } from '../store/testFlowSlice';
import type { RootState } from '../store/store';
import { LinearGradient } from 'expo-linear-gradient';
import MainLayout from '../components/MainLayout';

const EMOTIONS = [
  'Happy', 'Sad', 'Angry', 'Anxious', 'Excited', 'Frustrated', 
  'Calm', 'Overwhelmed', 'Grateful', 'Lonely', 'Confident', 'Worried',
  'Content', 'Stressed', 'Hopeful', 'Disappointed', 'Energetic', 'Tired'
];

const TestStep1Emotions = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const reduxSelected = useSelector((state: RootState) => state.testFlow.emotions);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>(reduxSelected || []);
  const { theme } = useThemeMode();
  const { width } = Dimensions.get('window');

  useEffect(() => {
    dispatch(setEmotions(selected));
    dispatch(setStep(1));
    // Autosave to AsyncStorage for offline
    import('../utils/offlineSync').then(({ saveDraftLocally, queueSyncAction }) => {
      saveDraftLocally({
        emotions: selected,
        questions: [],
        behaviors: [],
        notes: '',
        step: 1,
        inProgress: true,
      });
      queueSyncAction({ type: 'setEmotions', payload: selected });
    });
  }, [selected, dispatch]);

  const filtered = EMOTIONS.filter(e => e.toLowerCase().includes(search.toLowerCase()));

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
    content: {
      padding: 20,
      flex: 1,
    },
    instructionText: {
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 20,
      lineHeight: 22,
    },
    searchInput: {
      marginBottom: 16,
      backgroundColor: theme.colors.background,
      borderRadius: theme.roundness,
    },
    emotionsContainer: {
      flex: 1,
      marginBottom: 20,
    },
    emotionChip: {
      margin: 4,
      borderRadius: theme.roundness,
    },
    selectedChip: {
      backgroundColor: theme.colors.primary,
    },
    unselectedChip: {
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.border,
      borderWidth: 1,
    },
    selectedChipText: {
      color: theme.colors.surface,
      fontFamily: theme.fonts.regular,
      fontWeight: 'bold',
    },
    unselectedChipText: {
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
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
    selectedContainer: {
      marginBottom: 16,
    },
    selectedTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      marginBottom: 8,
    },
    selectedEmotions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    selectedEmotionChip: {
      margin: 4,
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
    },
    divider: {
      marginVertical: 16,
    },
    nextButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
      elevation: 3,
    },
    nextButtonLabel: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.surface,
      fontFamily: theme.fonts.regular,
    },
    disabledButton: {
      backgroundColor: theme.colors.border,
    },
  });

  const handleEmotionPress = (emotion: string) => {
    setSelected(prev => 
      prev.includes(emotion) 
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    );
  };

  const clearSelection = () => {
    setSelected([]);
  };

  const canProceed = selected.length > 0;

  return (
    <MainLayout 
      headerTitle="Emotions Assessment"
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
          <PaperText style={styles.headerTitle}>How are you feeling?</PaperText>
          <PaperText style={styles.headerSubtitle}>
            Select all emotions that apply to you right now
          </PaperText>
        </LinearGradient>
      </Card>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <PaperText style={styles.progressLabel}>Step 1 of 4 - Emotions</PaperText>
        <ProgressBar progress={0.25} style={styles.progressBar} color={theme.colors.primary} />
      </View>

      {/* Content */}
      <Card style={styles.contentCard}>
        <View style={styles.content}>
          <PaperText style={styles.instructionText}>
            Take a moment to identify your current emotional state. You can select multiple emotions.
          </PaperText>

          {/* Search */}
          <TextInput
            label="Search emotions..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            left={<TextInput.Icon icon="magnify" />}
            right={search ? <TextInput.Icon icon="close" onPress={() => setSearch('')} /> : null}
          />

          {/* Selection Info */}
          <View style={styles.selectionInfo}>
            <PaperText style={styles.selectionText}>
              {selected.length} emotion{selected.length !== 1 ? 's' : ''} selected
            </PaperText>
            {selected.length > 0 && (
              <PaperText style={styles.clearButton} onPress={clearSelection}>
                Clear all
              </PaperText>
            )}
          </View>

          {/* Available Emotions */}
          <FlatList
            data={filtered}
            keyExtractor={item => item}
            numColumns={2}
            style={styles.emotionsContainer}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = selected.includes(item);
              return (
                <Chip
                  selected={isSelected}
                  onPress={() => handleEmotionPress(item)}
                  style={[
                    styles.emotionChip,
                    isSelected ? styles.selectedChip : styles.unselectedChip
                  ]}
                  textStyle={isSelected ? styles.selectedChipText : styles.unselectedChipText}
                  icon={isSelected ? "check" : undefined}
                >
                  {item}
                </Chip>
              );
            }}
          />

          {/* Selected Emotions */}
          {selected.length > 0 && (
            <View style={styles.selectedContainer}>
              <PaperText style={styles.selectedTitle}>Selected Emotions:</PaperText>
              <View style={styles.selectedEmotions}>
                {selected.map(emotion => (
                  <Chip 
                    key={emotion} 
                    style={styles.selectedEmotionChip}
                    textStyle={{ color: theme.colors.surface, fontFamily: theme.fonts.regular }}
                  >
                    {emotion}
                  </Chip>
                ))}
              </View>
            </View>
          )}

          <Divider style={styles.divider} />

          {/* Next Button */}
          <Button
            mode="contained"
            style={[styles.nextButton, !canProceed && styles.disabledButton]}
            labelStyle={styles.nextButtonLabel}
            onPress={() => navigation.navigate('TestStep2Questions')}
            disabled={!canProceed}
            accessibilityLabel="Proceed to questions"
            icon="arrow-right"
          >
            Next: Questions
          </Button>
        </View>
      </Card>
    </View>
    </MainLayout>
  );
};

export default TestStep1Emotions;
