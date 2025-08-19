import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { Appbar, Button } from 'react-native-paper';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

const DashboardScreen = ({ navigation }: any) => {
  const lastTest = useSelector((state: RootState) => state.testFlow);
  const [draft, setDraft] = useState<any>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    setLoading(true);
    try {
      const localDraft = localStorage.getItem('testFlowDraft');
      if (localDraft) setDraft(JSON.parse(localDraft));
      setLoading(false);
    } catch {
      setError('Failed to load dashboard');
      setLoading(false);
    }
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Dashboard" />
      </Appbar.Header>
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>Overview</Text>
        {loading && <Text>Loading...</Text>}
        {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
        <Button mode="contained" onPress={() => navigation.navigate('TestStep1Emotions')} style={{ marginBottom: 12 }} disabled={loading}>
          Start New Test
        </Button>
        {draft && (
          <Button mode="outlined" onPress={() => navigation.navigate(`TestStep${draft.step}Emotions`)} style={{ marginBottom: 12 }} disabled={loading}>
            Resume In-Progress Test
          </Button>
        )}
        <Text style={{ fontWeight: 'bold', marginTop: 16 }}>Last Test Summary:</Text>
        {lastTest && !lastTest.inProgress && lastTest.emotions.length > 0 ? (
          <View style={{ marginVertical: 8 }}>
            <Text>Emotions: {lastTest.emotions.join(', ')}</Text>
            <Text>Questions:</Text>
            {lastTest.questions.map((q, idx) => (
              <Text key={idx}>- {q.question}: {q.answer}</Text>
            ))}
            <Text>Behaviors:</Text>
            {lastTest.behaviors.filter(b => b.selected).map((b, idx) => (
              <Text key={idx}>- {b.behavior} {b.notes ? `(Notes: ${b.notes})` : ''}</Text>
            ))}
            <Text>Notes: {lastTest.notes}</Text>
          </View>
        ) : (
          <Text>No completed test yet.</Text>
        )}
        {/* Quick access tiles, tabs, etc. */}
      </View>
    </View>
  );
};

export default DashboardScreen;
