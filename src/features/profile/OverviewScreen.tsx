// Enhanced Overview Screen - Design-Compliant  
import React from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootState } from '../../store/store';
import type { RootStackParamList } from '../../types';

const OverviewScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const testFlow = useSelector((state: RootState) => state.testFlow);
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  // Mock data - would come from API/Redux
  const stats = {
    testsCompleted: 12,
    dayStreak: 7,
    wellnessScore: 78,
    lastTestDate: '2025-08-20'
  };

  const quickActions = [
    {
      id: 'new-test',
      title: 'Take Assessment',
      description: 'Start a new wellness assessment',
      icon: '📋',
      onPress: () => navigation.navigate('EmotionsTestExplanation')
    },
    {
      id: 'view-history',
      title: 'Test History',
      description: 'View your previous assessments',
      icon: '📊',
      onPress: () => navigation.navigate('MyTests')
    },
    {
      id: 'favorites',
      title: 'My Favorites',
      description: 'Access your saved content',
      icon: '❤️',
      onPress: () => navigation.navigate('Favorites')
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary.main, colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Overview</Text>
          <Text style={styles.headerSubtitle}>Your wellness journey at a glance</Text>
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Quick Stats */}
          <View style={styles.statsCard}>
            <Text style={styles.sectionTitle}>Quick Stats</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.testsCompleted}</Text>
                <Text style={styles.statLabel}>Tests Completed</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.dayStreak}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.wellnessScore}</Text>
                <Text style={styles.statLabel}>Wellness Score</Text>
              </View>
            </View>
          </View>

          {/* Test Progress */}
          {testFlow.inProgress && (
            <View style={styles.progressCard}>
              <Text style={styles.progressTitle}>🔄 Test in Progress</Text>
              <Text style={styles.progressDescription}>
                Continue your wellness assessment from where you left off
              </Text>
              <Button
                mode="contained"
                onPress={() => navigation.navigate('EmotionsTestExplanation')}
                style={styles.continueButton}
                buttonColor={colors.secondary.main}
              >
                Continue Assessment
              </Button>
            </View>
          )}

          {/* Quick Actions */}
          <View style={styles.actionsCard}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            {quickActions.map(action => (
              <TouchableOpacity
                key={action.id}
                style={styles.actionItem}
                onPress={action.onPress}
              >
                <View style={styles.actionIcon}>
                  <Text style={styles.actionIconText}>{action.icon}</Text>
                </View>
                <View style={styles.actionContent}>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionDescription}>{action.description}</Text>
                </View>
                <Text style={styles.actionArrow}>→</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Last Test Results */}
          <View style={styles.lastTestCard}>
            <Text style={styles.sectionTitle}>Latest Assessment</Text>
            <View style={styles.lastTestContent}>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreText}>{stats.wellnessScore}</Text>
              </View>
              <View style={styles.lastTestInfo}>
                <Text style={styles.lastTestTitle}>Wellness Assessment</Text>
                <Text style={styles.lastTestDate}>
                  {new Date(stats.lastTestDate).toLocaleDateString()}
                </Text>
                <Text style={styles.lastTestStatus}>Good Progress</Text>
              </View>
            </View>
            <Button
              mode="outlined"
              onPress={() => navigation.navigate('MyTests')}
              style={styles.viewDetailsButton}
              textColor={colors.primary.main}
            >
              View Details
            </Button>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.h1,
    color: colors.neutral.white,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.body2,
    color: colors.neutral.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  statsCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginBottom: spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h1,
    color: colors.primary.main,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.caption,
    color: colors.neutral[600],
    textAlign: 'center',
  },
  progressCard: {
    backgroundColor: colors.secondary.main + '15',
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary.main,
  },
  progressTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginBottom: spacing.sm,
  },
  progressDescription: {
    ...typography.body2,
    color: colors.neutral[600],
    marginBottom: spacing.lg,
  },
  continueButton: {
    borderRadius: 12,
  },
  actionsCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary.main + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  actionIconText: {
    fontSize: 18,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    ...typography.body1,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  actionDescription: {
    ...typography.caption,
    color: colors.neutral[500],
  },
  actionArrow: {
    ...typography.h3,
    color: colors.neutral[400],
  },
  lastTestCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  lastTestContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary.main + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  scoreText: {
    ...typography.h3,
    color: colors.primary.main,
    fontWeight: 'bold',
  },
  lastTestInfo: {
    flex: 1,
  },
  lastTestTitle: {
    ...typography.body1,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  lastTestDate: {
    ...typography.caption,
    color: colors.neutral[500],
    marginBottom: spacing.xs,
  },
  lastTestStatus: {
    ...typography.caption,
    color: colors.semantic.success,
    fontWeight: '600',
  },
  viewDetailsButton: {
    borderRadius: 12,
    borderColor: colors.primary.main,
  },
});

export default OverviewScreen;
