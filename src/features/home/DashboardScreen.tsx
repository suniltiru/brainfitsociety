import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Appbar, Button } from 'react-native-paper';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { useThemeMode } from '../../app/ThemeContext';
import GradientBackground from '../../app/GradientBackground';

const DashboardScreen = ({ navigation }: any) => {
  const { theme } = useThemeMode();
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

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 16,
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
    },
    error: {
      color: theme.colors.error,
      marginBottom: 8,
      fontFamily: theme.fonts.regular,
    },
    button: {
      marginBottom: 12,
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
      elevation: 2,
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.roundness,
      padding: 12,
      marginBottom: 12,
      shadowColor: theme.colors.border,
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
  });
  return (
    <GradientBackground style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Dashboard" />
      </Appbar.Header>
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">Overview</Text>
        {loading && <Text style={{ color: theme.colors.text }}>Loading...</Text>}
        {error && <Text style={styles.error}>{error}</Text>}
        <View style={styles.card}>
          <Button mode="contained" onPress={() => navigation.navigate('TestStep1Emotions')} style={styles.button} disabled={loading} accessibilityLabel="Start New Test">
            Start New Test
          </Button>
          {draft && (
            <Button mode="outlined" onPress={() => navigation.navigate(`TestStep${draft.step}Emotions`)} style={styles.button} disabled={loading} accessibilityLabel="Resume In-Progress Test">
              Resume In-Progress Test
            </Button>
          )}
        </View>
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
    </GradientBackground>
  );
};

export default DashboardScreen;
