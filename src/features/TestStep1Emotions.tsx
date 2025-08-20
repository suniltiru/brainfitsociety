import React, { useState, useEffect } from 'react';
import { View, FlatList } from 'react-native';
import { Button, Chip, TextInput, Card, Text as PaperText } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';
import { useDispatch, useSelector } from 'react-redux';
import { setEmotions, setStep } from '../store/testFlowSlice';
import type { RootState } from '../store/store';

const EMOTIONS = ['Happy', 'Sad', 'Angry', 'Excited', 'Anxious', 'Calm', 'Frustrated', 'Grateful'];

const TestStep1Emotions = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const reduxSelected = useSelector((state: RootState) => state.testFlow.emotions);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>(reduxSelected || []);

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

  const { theme } = useThemeMode();
  return (
    <Card style={{ flex: 1, padding: 24, backgroundColor: theme.colors.card, borderRadius: theme.roundness, elevation: 4 }}>
      <PaperText style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: theme.colors.primary, fontFamily: theme.fonts.heading }}>
        Step 1: Select & Rank Emotions
      </PaperText>
      <TextInput
        label="Search Emotions"
        value={search}
        onChangeText={setSearch}
        style={{ marginBottom: 12, backgroundColor: theme.colors.surface, borderRadius: theme.roundness, color: theme.colors.text, fontFamily: theme.fonts.regular }}
        outlineColor={theme.colors.primary}
        activeOutlineColor={theme.colors.primary}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <Chip
            selected={selected.includes(item)}
            onPress={() => setSelected(selected.includes(item) ? selected.filter(e => e !== item) : [...selected, item])}
            style={{ margin: 4, backgroundColor: selected.includes(item) ? theme.colors.primary : theme.colors.surface, borderRadius: theme.roundness }}
            textStyle={{ color: selected.includes(item) ? theme.colors.surface : theme.colors.text, fontFamily: theme.fonts.regular }}
          >
            {item}
          </Chip>
        )}
        horizontal
      />
      <PaperText style={{ marginTop: 16, color: theme.colors.text, fontFamily: theme.fonts.regular }}>
        Selected Emotions:
      </PaperText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
        {selected.map(e => (
          <Chip key={e} style={{ margin: 4, backgroundColor: theme.colors.accent, borderRadius: theme.roundness }} textStyle={{ color: theme.colors.surface, fontFamily: theme.fonts.regular }}>{e}</Chip>
        ))}
      </View>
      {/* TODO: Drag/drop ranking, confirm */}
      <Button
        mode="contained"
        onPress={() => navigation.navigate('TestStep2Questions')}
        disabled={selected.length === 0}
        style={{ marginTop: 24, backgroundColor: theme.colors.primary, borderRadius: theme.roundness }}
        labelStyle={{ color: theme.colors.surface, fontFamily: theme.fonts.regular }}
      >
        Next: Questions
      </Button>
    </Card>
  );
};

export default TestStep1Emotions;
