import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { setQuestions, setStep } from '../store/testFlowSlice';
import type { RootState } from '../store/store';

const DYNAMIC_QUESTIONS = [
  'What made you feel this way?',
  'How did you respond?',
  'What would you like to change next time?'
];

const TestStep2Questions = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const reduxQuestions = useSelector((state: RootState) => state.testFlow.questions);
  const [answers, setAnswers] = useState<string[]>(reduxQuestions.length ? reduxQuestions.map(q => q.answer) : Array(DYNAMIC_QUESTIONS.length).fill(''));

  useEffect(() => {
    const questions = DYNAMIC_QUESTIONS.map((q, idx) => ({ question: q, answer: answers[idx] || '' }));
    dispatch(setQuestions(questions));
    dispatch(setStep(2));
    // Autosave to AsyncStorage for offline
    import('../utils/offlineSync').then(({ saveDraftLocally, queueSyncAction }) => {
      saveDraftLocally({
        emotions: [],
        questions,
        behaviors: [],
        notes: '',
        step: 2,
        inProgress: true,
      });
      queueSyncAction({ type: 'setQuestions', payload: questions });
    });
  }, [answers, dispatch]);

  return (
    <ScrollView style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Step 2: Answer Questions</Text>
      {DYNAMIC_QUESTIONS.map((q, idx) => (
        <View key={q} style={{ marginBottom: 16 }}>
          <Text style={{ fontWeight: 'bold' }}>{q}</Text>
          <TextInput
            value={answers[idx]}
            onChangeText={text => {
              const newAnswers = [...answers];
              newAnswers[idx] = text;
              setAnswers(newAnswers);
            }}
            placeholder="Your answer..."
          />
        </View>
      ))}
      {/* TODO: Add/delete questions, notes, progress bar */}
      <Button mode="contained" onPress={() => navigation.navigate('TestStep3Behaviors')} style={{ marginTop: 24 }}>
        Next: Behaviors
      </Button>
    </ScrollView>
  );
};

export default TestStep2Questions;
