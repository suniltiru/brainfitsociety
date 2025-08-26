// Enhanced Test Step 3 - Behaviors Screen - Design-Compliant
import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing } from '../../theme/EnhancedDesignSystem';
import type { RootStackParamList } from '../../types';

const { width } = Dimensions.get('window');

interface Behavior {
  id: string;
  name: string;
  impact: 'positive' | 'negative';
  frequency: number;
  icon: string;
}

const behaviors: Omit<Behavior, 'frequency'>[] = [
  { id: '1', name: 'Regular Exercise', impact: 'positive', icon: '🏃‍♂️' },
  { id: '2', name: 'Meditation/Mindfulness', impact: 'positive', icon: '🧘‍♀️' },
  { id: '3', name: 'Healthy Eating', impact: 'positive', icon: '🥗' },
  { id: '4', name: 'Good Sleep Schedule', impact: 'positive', icon: '😴' },
  { id: '5', name: 'Social Activities', impact: 'positive', icon: '👥' },
  { id: '6', name: 'Reading/Learning', impact: 'positive', icon: '📚' },
  { id: '7', name: 'Excessive Screen Time', impact: 'negative', icon: '📱' },
  { id: '8', name: 'Procrastination', impact: 'negative', icon: '⏰' },
  { id: '9', name: 'Unhealthy Eating', impact: 'negative', icon: '🍔' },
  { id: '10', name: 'Poor Sleep Habits', impact: 'negative', icon: '🌙' },
  { id: '11', name: 'Social Isolation', impact: 'negative', icon: '😔' },
  { id: '12', name: 'Stress/Anxiety', impact: 'negative', icon: '😰' },
];

const frequencyLabels = ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'];

const TestStep3BehaviorsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [selectedBehaviors, setSelectedBehaviors] = useState<Behavior[]>([]);

  const handleBehaviorSelect = useCallback((behavior: typeof behaviors[0]) => {
    setSelectedBehaviors(prev => {
      const exists = prev.find(b => b.id === behavior.id);
      if (exists) {
        return prev.filter(b => b.id !== behavior.id);
      } else if (prev.length < 8) {
        return [...prev, { ...behavior, frequency: 3 }];
      }
      return prev;
    });
  }, []);

  const handleFrequencyChange = useCallback((behaviorId: string, frequency: number) => {
    setSelectedBehaviors(prev =>
      prev.map(b => b.id === behaviorId ? { ...b, frequency } : b)
    );
  }, []);

  const handleNext = useCallback(() => {
    navigation.navigate('TestStep4Summary');
  }, [navigation]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const isBehaviorSelected = (behaviorId: string) => 
    selectedBehaviors.some(b => b.id === behaviorId);

  const canProceed = selectedBehaviors.length > 0;
  const progress = 0.75;

  const positiveBehaviors = behaviors.filter(b => b.impact === 'positive');
  const negativeBehaviors = behaviors.filter(b => b.impact === 'negative');

  const renderBehaviorCard = (behavior: typeof behaviors[0], isPositive: boolean) => {
    const isSelected = isBehaviorSelected(behavior.id);
    
    return (
      <TouchableOpacity
        key={behavior.id}
        style={[
          styles.behaviorCard,
          isPositive ? styles.positiveBehaviorCard : styles.negativeBehaviorCard,
          isSelected && (isPositive ? styles.positiveBehaviorSelected : styles.negativeBehaviorSelected),
        ]}
        onPress={() => handleBehaviorSelect(behavior)}
      >
        <Text style={styles.behaviorIcon}>{behavior.icon}</Text>
        <Text
          style={[
            styles.behaviorText,
            isSelected && styles.behaviorTextSelected,
          ]}
        >
          {behavior.name}
        </Text>
        {isSelected && (
          <View style={[
            styles.checkmark,
            isPositive ? styles.checkmarkPositive : styles.checkmarkNegative,
          ]}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderFrequencySelector = (behavior: Behavior) => (
    <View key={behavior.id} style={styles.frequencyItem}>
      <View style={styles.frequencyHeader}>
        <Text style={styles.frequencyIcon}>{behavior.icon}</Text>
        <Text style={styles.frequencyLabel}>{behavior.name}</Text>
      </View>
      
      <View style={styles.frequencySelector}>
        {[1, 2, 3, 4, 5].map(frequency => (
          <TouchableOpacity
            key={frequency}
            style={[
              styles.frequencyButton,
              behavior.frequency === frequency && styles.frequencyButtonSelected,
            ]}
            onPress={() => handleFrequencyChange(behavior.id, frequency)}
          >
            <Text
              style={[
                styles.frequencyButtonText,
                behavior.frequency === frequency && styles.frequencyButtonTextSelected,
              ]}
            >
              {frequency}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={styles.frequencyDescription}>
        {frequencyLabels[behavior.frequency - 1]}
      </Text>
    </View>
  );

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
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.stepIndicator}>Step 3 of 4</Text>
            <Text style={styles.headerTitle}>Your Behaviors</Text>
            <Text style={styles.headerSubtitle}>
              Select behaviors and rate their frequency
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>{Math.round(progress * 100)}% complete</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Positive Behaviors Section */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>✨</Text>
              <Text style={styles.sectionTitle}>Positive Behaviors</Text>
            </View>
            <Text style={styles.sectionSubtitle}>Select healthy habits you practice</Text>
            
            <View style={styles.behaviorsGrid}>
              {positiveBehaviors.map(behavior => renderBehaviorCard(behavior, true))}
            </View>
          </View>

          {/* Negative Behaviors Section */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>⚠️</Text>
              <Text style={styles.sectionTitle}>Areas to Improve</Text>
            </View>
            <Text style={styles.sectionSubtitle}>Select challenges you want to work on</Text>
            
            <View style={styles.behaviorsGrid}>
              {negativeBehaviors.map(behavior => renderBehaviorCard(behavior, false))}
            </View>
          </View>

          {/* Frequency Rating Section */}
          {selectedBehaviors.length > 0 && (
            <View style={styles.frequencyCard}>
              <Text style={styles.frequencyTitle}>
                How often do you engage in these behaviors?
              </Text>
              {selectedBehaviors.map(renderFrequencySelector)}
            </View>
          )}

          <View style={styles.spacer} />
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.selectionIndicator}>
            <Text style={styles.selectionText}>
              {selectedBehaviors.length} behavior{selectedBehaviors.length !== 1 ? 's' : ''} selected
            </Text>
          </View>
          
          <Button
            mode="contained"
            onPress={handleNext}
            disabled={!canProceed}
            style={[styles.nextButton, !canProceed && styles.nextButtonDisabled]}
            contentStyle={styles.buttonContent}
            buttonColor={canProceed ? Colors.primary.main : Colors.neutral[300]}
            textColor={Colors.neutral.white}
          >
            Complete Assessment
          </Button>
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: Colors.neutral.white,
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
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
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    ...Typography.body2,
    color: Colors.neutral.white,
    opacity: 0.9,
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
  },
  sectionSubtitle: {
    ...Typography.body2,
    color: Colors.neutral[600],
    marginBottom: Spacing.lg,
  },
  behaviorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  behaviorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
    backgroundColor: Colors.neutral[50],
    marginBottom: Spacing.sm,
    minHeight: 44,
  },
  positiveBehaviorCard: {
    backgroundColor: Colors.semantic.success + '20',
    borderColor: Colors.semantic.success,
  },
  negativeBehaviorCard: {
    backgroundColor: Colors.semantic.warning + '20',
    borderColor: Colors.semantic.warning,
  },
  positiveBehaviorSelected: {
    backgroundColor: Colors.semantic.success + '30',
    borderColor: Colors.semantic.success,
  },
  negativeBehaviorSelected: {
    backgroundColor: Colors.semantic.warning + '30',
    borderColor: Colors.semantic.warning,
  },
  behaviorIcon: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  behaviorText: {
    ...Typography.body2,
    color: Colors.neutral[700],
    flex: 1,
  },
  behaviorTextSelected: {
    color: Colors.neutral[900],
    fontWeight: '600',
  },
  checkmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.sm,
  },
  checkmarkPositive: {
    backgroundColor: Colors.semantic.success,
  },
  checkmarkNegative: {
    backgroundColor: Colors.semantic.warning,
  },
  checkmarkText: {
    color: Colors.neutral.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  frequencyCard: {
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
  frequencyTitle: {
    ...Typography.h3,
    color: Colors.neutral[900],
    marginBottom: Spacing.xl,
    textAlign: 'center',
  },
  frequencyItem: {
    marginBottom: Spacing.xl,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  frequencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  frequencyIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
  },
  frequencyLabel: {
    ...Typography.body1,
    color: Colors.neutral[900],
    fontWeight: '600',
    flex: 1,
  },
  frequencySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  frequencyButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.neutral[100],
    borderWidth: 2,
    borderColor: Colors.neutral[300],
    justifyContent: 'center',
    alignItems: 'center',
  },
  frequencyButtonSelected: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  frequencyButtonText: {
    ...Typography.body1,
    fontWeight: '600',
    color: Colors.neutral[700],
  },
  frequencyButtonTextSelected: {
    color: Colors.neutral.white,
  },
  frequencyDescription: {
    ...Typography.caption,
    color: Colors.neutral[500],
    textAlign: 'center',
    fontStyle: 'italic',
  },
  spacer: {
    height: Spacing.xl,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  selectionIndicator: {
    backgroundColor: Colors.neutral.white + '20',
    borderRadius: 12,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  selectionText: {
    ...Typography.caption,
    color: Colors.neutral.white,
    opacity: 0.9,
  },
  nextButton: {
    borderRadius: 12,
    elevation: 0,
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  buttonContent: {
    height: 48,
  },
});

export default TestStep3BehaviorsScreen;
