import React from 'react';
import { View, Text } from 'react-native';
import { Button } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { completeTest } from '../store/testFlowSlice';
import { saveTestToBackend } from '../utils/api';
import type { RootState } from '../store/store';

const TestStep4Summary = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const { emotions, questions, behaviors, notes } = useSelector((state: RootState) => state.testFlow);

  const handleSave = async () => {
    // Save to backend and clear offline draft
    try {
      await saveTestToBackend({ emotions, questions, behaviors, notes });
      import('../utils/offlineSync').then(({ clearDraft, queueSyncAction }) => {
        clearDraft();
        queueSyncAction({ type: 'completeTest' });
      });
    } catch (e) {
      // Optionally show error/snackbar
    }
    dispatch(completeTest());
    navigation.navigate('DashboardScreen');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Step 4: Summary & Completion</Text>
      <Text style={{ marginBottom: 16 }}>Emotions: {emotions.join(', ')}</Text>
      <Text style={{ marginBottom: 16 }}>Questions & Answers:</Text>
      {questions.map((q, idx) => (
        <Text key={idx} style={{ marginBottom: 4 }}>- {q.question}: {q.answer}</Text>
      ))}
      <Text style={{ marginBottom: 16 }}>Behaviors:</Text>
      {behaviors.filter(b => b.selected).map((b, idx) => (
        <Text key={idx} style={{ marginBottom: 4 }}>- {b.behavior} {b.notes ? `(Notes: ${b.notes})` : ''}</Text>
      ))}
      <Text style={{ marginBottom: 16 }}>Notes: {notes}</Text>
      {/* TODO: Animation, allow editing by navigating back */}
      <Button mode="contained" onPress={handleSave}>
        Save & Finish
      </Button>
    </View>
  );
};

export default TestStep4Summary;
