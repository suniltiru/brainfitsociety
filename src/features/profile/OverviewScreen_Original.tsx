import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Text as PaperText, Button, Chip, Divider, FAB } from 'react-native-paper';
import { useThemeMode } from '../../app/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import type { RootState } from '../../store/store';

const OverviewScreen = () => {
  const { theme } = useThemeMode();
  const navigation = useNavigation<any>();
  const testFlow = useSelector((state: RootState) => state.testFlow);
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      padding: 16,
      paddingBottom: 100,
    },
    quickStatsCard: {
      marginBottom: 16,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      overflow: 'hidden',
    },
    statsGradient: {
      padding: 20,
    },
    statsTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      marginBottom: 12,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    statItem: {
      alignItems: 'center',
      flex: 1,
    },
    statValue: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
    },
    statLabel: {
      fontSize: 12,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      opacity: 0.9,
      marginTop: 4,
    },
    actionCard: {
      marginBottom: 16,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      padding: 20,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      marginBottom: 12,
    },
    testInProgressSection: {
      backgroundColor: theme.colors.accent + '20',
      borderRadius: theme.roundness,
      padding: 16,
      marginBottom: 16,
    },
    inProgressTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      marginBottom: 8,
    },
    inProgressText: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      marginBottom: 12,
    },
    lastTestCard: {
      marginBottom: 16,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      padding: 20,
    },
    emotionChip: {
      margin: 4,
      backgroundColor: theme.colors.primary + '20',
    },
    chipContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 8,
    },
    actionButton: {
      marginBottom: 12,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
    },
    outlineButton: {
      marginBottom: 12,
      borderColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
    },
    fab: {
      position: 'absolute',
      margin: 16,
      right: 0,
      bottom: 0,
      backgroundColor: theme.colors.primary,
    },
  });

  const hasInProgressTest = testFlow.inProgress && testFlow.step > 0;
  const lastCompletedTest = {
    date: '15-08-2025',
    emotions: ['Anxious', 'Hopeful', 'Determined'],
    summary: 'Focused on breathing exercises and positive thinking'
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Quick Stats */}
        <Card style={styles.quickStatsCard}>
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.statsGradient}
          >
            <PaperText style={styles.statsTitle}>Your Progress</PaperText>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <PaperText style={styles.statValue}>12</PaperText>
                <PaperText style={styles.statLabel}>Tests Completed</PaperText>
              </View>
              <View style={styles.statItem}>
                <PaperText style={styles.statValue}>7.2</PaperText>
                <PaperText style={styles.statLabel}>Avg. Wellness</PaperText>
              </View>
              <View style={styles.statItem}>
                <PaperText style={styles.statValue}>28</PaperText>
                <PaperText style={styles.statLabel}>Day Streak</PaperText>
              </View>
            </View>
          </LinearGradient>
        </Card>

        {/* Test in Progress */}
        {hasInProgressTest && (
          <Card style={styles.actionCard}>
            <PaperText style={styles.cardTitle}>Test in Progress</PaperText>
            <View style={styles.testInProgressSection}>
              <PaperText style={styles.inProgressTitle}>Continue Your Assessment</PaperText>
              <PaperText style={styles.inProgressText}>
                You're on step {testFlow.step} of 4. Don't lose your progress!
              </PaperText>
              <Button
                mode="contained"
                style={styles.actionButton}
                onPress={() => {
                  // Navigate to appropriate step
                  const stepScreens = ['', 'TestStep1Emotions', 'TestStep2Questions', 'TestStep3Behaviors', 'TestStep4Summary'];
                  navigation.navigate(stepScreens[testFlow.step] || 'TestStep1Emotions');
                }}
                icon="play"
              >
                Continue Test
              </Button>
            </View>
          </Card>
        )}

        {/* Quick Actions */}
        <Card style={styles.actionCard}>
          <PaperText style={styles.cardTitle}>Quick Actions</PaperText>
          
          {!hasInProgressTest && (
            <Button
              mode="contained"
              style={styles.actionButton}
              onPress={() => navigation.navigate('TestStep1Emotions')}
              icon="plus"
            >
              Start New Test
            </Button>
          )}
          
          <Button
            mode="outlined"
            style={styles.outlineButton}
            onPress={() => navigation.navigate('EmotionalThermometer')}
            icon="thermometer"
          >
            Emotional Thermometer
          </Button>
          
          <Button
            mode="outlined"
            style={styles.outlineButton}
            onPress={() => navigation.navigate('MyTests')}
            icon="chart-line"
          >
            View Progress
          </Button>
        </Card>

        {/* Last Test Summary */}
        <Card style={styles.lastTestCard}>
          <PaperText style={styles.cardTitle}>Last Completed Test</PaperText>
          <PaperText style={{ color: theme.colors.text, marginBottom: 8 }}>
            Date: {lastCompletedTest.date}
          </PaperText>
          <PaperText style={{ color: theme.colors.text, marginBottom: 8 }}>
            Main Emotions:
          </PaperText>
          <View style={styles.chipContainer}>
            {lastCompletedTest.emotions.map((emotion, index) => (
              <Chip key={index} style={styles.emotionChip} compact>
                {emotion}
              </Chip>
            ))}
          </View>
          <Divider style={{ marginVertical: 12 }} />
          <PaperText style={{ color: theme.colors.text, fontSize: 14 }}>
            {lastCompletedTest.summary}
          </PaperText>
        </Card>

      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        style={styles.fab}
        icon={hasInProgressTest ? "play" : "plus"}
        onPress={() => {
          if (hasInProgressTest) {
            const stepScreens = ['', 'TestStep1Emotions', 'TestStep2Questions', 'TestStep3Behaviors', 'TestStep4Summary'];
            navigation.navigate(stepScreens[testFlow.step] || 'TestStep1Emotions');
          } else {
            navigation.navigate('TestStep1Emotions');
          }
        }}
        label={hasInProgressTest ? "Continue" : "New Test"}
      />
    </View>
  );
};

export default OverviewScreen;
