import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { Button, Chip, TextInput } from 'react-native-paper';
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

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Step 1: Select & Rank Emotions</Text>
      <TextInput
        label="Search Emotions"
        value={search}
        onChangeText={setSearch}
        style={{ marginBottom: 12 }}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <Chip
            selected={selected.includes(item)}
            onPress={() => setSelected(selected.includes(item) ? selected.filter(e => e !== item) : [...selected, item])}
            style={{ margin: 4 }}
          >
            {item}
          </Chip>
        )}
        horizontal
      />
      <Text style={{ marginTop: 16 }}>Selected Emotions:</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
        {selected.map(e => (
          <Chip key={e} style={{ margin: 4 }}>{e}</Chip>
        ))}
      </View>
      {/* TODO: Drag/drop ranking, confirm */}
      <Button
        mode="contained"
        onPress={() => navigation.navigate('TestStep2Questions')}
        disabled={selected.length === 0}
        style={{ marginTop: 24 }}
      >
        Next: Questions
      </Button>
    </View>
  );
};

export default TestStep1Emotions;
