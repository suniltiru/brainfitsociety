import React, { useState, useEffect } from 'react';
import { View, FlatList } from 'react-native';
import { Button, Chip, TextInput, Card, Text as PaperText } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';
import { useDispatch, useSelector } from 'react-redux';
import { setBehaviors, setNotes, setStep } from '../store/testFlowSlice';
import type { RootState } from '../store/store';

const BEHAVIORS = ['Talked to someone', 'Went for a walk', 'Meditated', 'Ate comfort food', 'Worked out', 'Listened to music'];

const TestStep3Behaviors = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const reduxBehaviors = useSelector((state: RootState) => state.testFlow.behaviors);
  const reduxNotes = useSelector((state: RootState) => state.testFlow.notes);
  const [selected, setSelected] = useState<string[]>(reduxBehaviors.length ? reduxBehaviors.filter(b => b.selected).map(b => b.behavior) : []);
  const [notes, setNotesState] = useState(reduxNotes || '');

  useEffect(() => {
    const behaviors = BEHAVIORS.map(b => ({ behavior: b, selected: selected.includes(b), notes: notes }));
    dispatch(setBehaviors(behaviors));
    dispatch(setNotes(notes));
    dispatch(setStep(3));
    // Autosave to AsyncStorage for offline
    import('../utils/offlineSync').then(({ saveDraftLocally, queueSyncAction }) => {
      saveDraftLocally({
        emotions: [],
        questions: [],
        behaviors,
        notes,
        step: 3,
        inProgress: true,
      });
      queueSyncAction({ type: 'setBehaviors', payload: behaviors });
      queueSyncAction({ type: 'setNotes', payload: notes });
    });
  }, [selected, notes, dispatch]);

  const { theme } = useThemeMode();
  return (
    <Card style={{ flex: 1, padding: 24, backgroundColor: theme.colors.card, borderRadius: theme.roundness, elevation: 4 }}>
      <PaperText style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: theme.colors.primary, fontFamily: theme.fonts.heading }}>
        Step 3: Select Behaviors
      </PaperText>
      <FlatList
        data={BEHAVIORS}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <Chip
            selected={selected.includes(item)}
            onPress={() => setSelected(selected.includes(item) ? selected.filter(b => b !== item) : [...selected, item])}
            style={{ margin: 4, backgroundColor: selected.includes(item) ? theme.colors.primary : theme.colors.surface, borderRadius: theme.roundness }}
            textStyle={{ color: selected.includes(item) ? theme.colors.surface : theme.colors.text, fontFamily: theme.fonts.regular }}
          >
            {item}
          </Chip>
        )}
        horizontal
      />
      <TextInput
        label="Notes"
        value={notes}
        onChangeText={setNotesState}
        style={{ marginTop: 16, backgroundColor: theme.colors.surface, borderRadius: theme.roundness, color: theme.colors.text, fontFamily: theme.fonts.regular }}
        outlineColor={theme.colors.primary}
        activeOutlineColor={theme.colors.primary}
        multiline
      />
      {/* TODO: Add/delete behaviors */}
      <Button
        mode="contained"
        onPress={() => navigation.navigate('TestStep4Summary')}
        style={{ marginTop: 24, backgroundColor: theme.colors.primary, borderRadius: theme.roundness }}
        labelStyle={{ color: theme.colors.surface, fontFamily: theme.fonts.regular }}
      >
        Next: Summary
      </Button>
    </Card>
  );
};

export default TestStep3Behaviors;
