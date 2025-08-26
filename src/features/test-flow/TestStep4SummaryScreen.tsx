// Enhanced Test Step 4 - Summary & Results Screen - Design-Compliant
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Dimensions,
  Animated,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing } from '../../theme/EnhancedDesignSystem';
import type { RootStackParamList } from '../../types';

const { width } = Dimensions.get('window');

interface WellnessResult {
  score: number;
  category: string;
  description: string;
  recommendations: string[];
  strengths: string[];
  improvementAreas: string[];
  insights: {
    emotionalWellbeing: number;
    physicalHealth: number;
    mindfulness: number;
    socialConnection: number;
  };
}

const TestStep4SummaryScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [animatedValue] = useState(new Animated.Value(0));
  const [scoreAnimation] = useState(new Animated.Value(0));
  const [circleAnimation] = useState(new Animated.Value(0));
  
  // Mock results - would come from actual test data
  const [results] = useState<WellnessResult>({
    score: 78,
    category: 'Good',
    description: 'Your overall wellness is in a good range. You have several positive habits that contribute to your well-being, with room for growth in specific areas.',
    recommendations: [
      'Continue your current positive behaviors - they\'re working well',
      'Focus on improving sleep quality for better recovery',
      'Consider adding 10 minutes of daily meditation',
      'Try to reduce screen time 1 hour before bed',
      'Schedule regular social activities to maintain connections',
    ],
    strengths: [
      'Regular Exercise',
      'Healthy Eating',
      'Social Activities',
      'Work-Life Balance',
    ],
    improvementAreas: [
      'Sleep Schedule',
      'Stress Management',
      'Screen Time',
    ],
    insights: {
      emotionalWellbeing: 75,
      physicalHealth: 85,
      mindfulness: 65,
      socialConnection: 82,
    },
  });

  useEffect(() => {
    // Animate components on load
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(scoreAnimation, {
          toValue: results.score,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(circleAnimation, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [animatedValue, scoreAnimation, circleAnimation, results.score]);

  const handleFinish = useCallback(() => {
    console.log('Complete & Continue pressed');
    navigation.navigate('TestFinished');
  }, [navigation]);

  const handleRetakeTest = useCallback(() => {
    console.log('Retake Assessment pressed');
    navigation.navigate('TestStep1Emotions');
  }, [navigation]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return Colors.semantic.success;
    if (score >= 60) return Colors.primary.main;
    if (score >= 40) return Colors.semantic.warning;
    return Colors.semantic.error;
  };

  const getScoreCategory = (score: number) => {
    if (score >= 85) return { label: 'Excellent', emoji: '🌟' };
    if (score >= 70) return { label: 'Good', emoji: '😊' };
    if (score >= 55) return { label: 'Fair', emoji: '🙂' };
    if (score >= 40) return { label: 'Needs Attention', emoji: '😐' };
    return { label: 'Needs Improvement', emoji: '😟' };
  };

  const renderInsightBar = (label: string, value: number, icon: string) => (
    <View style={styles.insightItem}>
      <View style={styles.insightHeader}>
        <Text style={styles.insightIcon}>{icon}</Text>
        <Text style={styles.insightLabel}>{label}</Text>
        <Text style={styles.insightValue}>{value}%</Text>
      </View>
      <View style={styles.insightBarContainer}>
        <Animated.View
          style={[
            styles.insightBar,
            {
              width: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', `${value}%`],
              }),
              backgroundColor: getScoreColor(value),
            },
          ]}
        />
      </View>
    </View>
  );

  const scoreCategory = getScoreCategory(results.score);
  const circleStrokeDasharray = 2 * Math.PI * 50; // circumference for radius 50

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary.main, Colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.stepIndicator}>Assessment Complete!</Text>
            <Text style={styles.headerTitle}>Your Wellness Report</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '100%' }]} />
          </View>
          <Text style={styles.progressText}>100% complete</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Score Card */}
          <Animated.View 
            style={[
              styles.scoreCard,
              {
                opacity: animatedValue,
                transform: [{
                  translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  }),
                }],
              },
            ]}
          >
            <View style={styles.scoreContainer}>
              <View style={styles.scoreCircle}>
                <Animated.Text style={[
                  styles.scoreText,
                  { color: getScoreColor(results.score) }
                ]}>
                  {Math.round(results.score)}
                </Animated.Text>
                <Text style={styles.scoreOutOf}>/100</Text>
              </View>
              
              <View style={styles.scoreDetails}>
                <Text style={styles.scoreEmoji}>{scoreCategory.emoji}</Text>
                <Text style={styles.categoryText}>{scoreCategory.label} Wellness</Text>
                <Text style={styles.descriptionText}>{results.description}</Text>
              </View>
            </View>
          </Animated.View>

          {/* Wellness Insights */}
          <Animated.View 
            style={[
              styles.sectionCard,
              {
                opacity: animatedValue,
                transform: [{
                  translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  }),
                }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>📊 Wellness Breakdown</Text>
            {renderInsightBar('Emotional Wellbeing', results.insights.emotionalWellbeing, '💚')}
            {renderInsightBar('Physical Health', results.insights.physicalHealth, '💪')}
            {renderInsightBar('Mindfulness', results.insights.mindfulness, '🧘‍♀️')}
            {renderInsightBar('Social Connection', results.insights.socialConnection, '👥')}
          </Animated.View>

          {/* Strengths */}
          <Animated.View 
            style={[
              styles.sectionCard,
              {
                opacity: animatedValue,
                transform: [{
                  translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  }),
                }],
              },
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>🌟</Text>
              <Text style={styles.sectionTitle}>Your Strengths</Text>
            </View>
            <Text style={styles.sectionSubtitle}>Keep up these positive habits!</Text>
            
            <View style={styles.itemsGrid}>
              {results.strengths.map((strength, index) => (
                <View key={index} style={[styles.itemCard, styles.strengthCard]}>
                  <Text style={styles.itemText}>{strength}</Text>
                  <View style={styles.strengthIndicator}>
                    <Text style={styles.strengthIcon}>✓</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Improvement Areas */}
          <Animated.View 
            style={[
              styles.sectionCard,
              {
                opacity: animatedValue,
                transform: [{
                  translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  }),
                }],
              },
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>🎯</Text>
              <Text style={styles.sectionTitle}>Areas to Focus On</Text>
            </View>
            <Text style={styles.sectionSubtitle}>Small improvements can make a big difference</Text>
            
            <View style={styles.itemsGrid}>
              {results.improvementAreas.map((area, index) => (
                <View key={index} style={[styles.itemCard, styles.improvementCard]}>
                  <Text style={styles.itemText}>{area}</Text>
                  <View style={styles.improvementIndicator}>
                    <Text style={styles.improvementIcon}>→</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Recommendations */}
          <Animated.View 
            style={[
              styles.sectionCard,
              {
                opacity: animatedValue,
                transform: [{
                  translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  }),
                }],
              },
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>💡</Text>
              <Text style={styles.sectionTitle}>Personalized Recommendations</Text>
            </View>
            <Text style={styles.sectionSubtitle}>Actionable steps for your wellness journey</Text>
            
            {results.recommendations.map((recommendation, index) => (
              <View key={index} style={styles.recommendationItem}>
                <View style={styles.recommendationBullet}>
                  <Text style={styles.recommendationNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.recommendationText}>{recommendation}</Text>
              </View>
            ))}
          </Animated.View>

          <View style={styles.spacer} />
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerButtons}>
            <TouchableOpacity
              style={styles.retakeButton}
              onPress={handleRetakeTest}
            >
              <Text style={styles.retakeButtonText}>Retake Assessment</Text>
            </TouchableOpacity>
            
            <Button
              mode="contained"
              onPress={handleFinish}
              style={styles.finishButton}
              contentStyle={styles.buttonContent}
              buttonColor={Colors.primary.main}
              textColor={Colors.neutral.white}
            >
              Complete & Continue
            </Button>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  stepIndicator: {
    ...Typography.caption,
    color: Colors.neutral.white,
    opacity: 0.8,
    marginBottom: Spacing.xs,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.neutral.white,
    textAlign: 'center',
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.neutral.white + '30',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.neutral.white,
    borderRadius: 3,
  },
  progressText: {
    ...Typography.caption,
    color: Colors.neutral.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  scoreCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: Colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 4,
    borderColor: Colors.primary.main + '20',
  },
  scoreText: {
    ...Typography.h1,
    fontSize: 48,
    lineHeight: 56,
  },
  scoreOutOf: {
    ...Typography.body2,
    color: Colors.neutral[500],
    marginTop: -Spacing.xs,
  },
  scoreDetails: {
    alignItems: 'center',
  },
  scoreEmoji: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  categoryText: {
    ...Typography.h3,
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  descriptionText: {
    ...Typography.body2,
    color: Colors.neutral[600],
    textAlign: 'center',
    lineHeight: 24,
  },
  sectionCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.neutral[900],
    flex: 1,
  },
  sectionSubtitle: {
    ...Typography.body2,
    color: Colors.neutral[600],
    marginBottom: Spacing.lg,
  },
  insightItem: {
    marginBottom: Spacing.lg,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  insightIcon: {
    fontSize: 16,
    marginRight: Spacing.sm,
  },
  insightLabel: {
    ...Typography.body2,
    color: Colors.neutral[700],
    flex: 1,
  },
  insightValue: {
    ...Typography.body2,
    color: Colors.neutral[900],
    fontWeight: '600',
  },
  insightBarContainer: {
    height: 8,
    backgroundColor: Colors.neutral[200],
    borderRadius: 4,
    overflow: 'hidden',
  },
  insightBar: {
    height: '100%',
    borderRadius: 4,
  },
  itemsGrid: {
    gap: Spacing.sm,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: 12,
    borderWidth: 2,
  },
  strengthCard: {
    backgroundColor: Colors.semantic.success + '10',
    borderColor: Colors.semantic.success + '30',
  },
  improvementCard: {
    backgroundColor: Colors.semantic.warning + '10',
    borderColor: Colors.semantic.warning + '30',
  },
  itemText: {
    ...Typography.body1,
    color: Colors.neutral[900],
    flex: 1,
  },
  strengthIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.semantic.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  strengthIcon: {
    color: Colors.neutral.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  improvementIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.semantic.warning,
    justifyContent: 'center',
    alignItems: 'center',
  },
  improvementIcon: {
    color: Colors.neutral.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  recommendationItem: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    alignItems: 'flex-start',
  },
  recommendationBullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
    marginTop: 2,
  },
  recommendationNumber: {
    ...Typography.caption,
    color: Colors.neutral.white,
    fontWeight: 'bold',
  },
  recommendationText: {
    ...Typography.body2,
    color: Colors.neutral[700],
    flex: 1,
    lineHeight: 22,
  },
  spacer: {
    height: Spacing.xl,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  footerButtons: {
    gap: Spacing.md,
  },
  retakeButton: {
    backgroundColor: Colors.neutral.white + '20',
    borderRadius: 12,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.neutral.white + '40',
  },
  retakeButtonText: {
    ...Typography.body1,
    color: Colors.neutral.white,
    fontWeight: '600',
  },
  finishButton: {
    borderRadius: 12,
    elevation: 0,
  },
  buttonContent: {
    height: 48,
  },
});

export default TestStep4SummaryScreen;
