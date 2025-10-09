import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Appbar, Button } from 'react-native-paper';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { useAppTheme } from '../../theme';
import GradientBackground from '../../app-utils/GradientBackground';

const DashboardScreen = ({ navigation }: any) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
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
      backgroundColor: colors.neutral[50],
    },
    content: {
      flex: 1,
      padding: 16,
    },
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 16,
      color: colors.primary.main,
      fontFamily: typography.h2.fontFamily,
    },
    error: {
      color: colors.semantic.error,
      marginBottom: 8,
      fontFamily: typography.body1.fontFamily,
    },
    button: {
      marginBottom: 12,
      backgroundColor: colors.secondary.main,
      borderRadius: borderRadius.md,
      elevation: 2,
    },
    card: {
      backgroundColor: colors.neutral.white,
      borderRadius: borderRadius.md,
      padding: 12,
      marginBottom: 12,
      shadowColor: colors.neutral[300],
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
        {loading && <Text style={{ color: colors.neutral[900] }}>Loading...</Text>}
        {error && <Text style={styles.error}>{error}</Text>}
        <View style={styles.card}>
          <Button mode="contained" onPress={() => navigation.navigate('EmotionsTestExplanation')} style={styles.button} disabled={loading} accessibilityLabel="Start New Test">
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
