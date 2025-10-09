// Enhanced Test Step 3 - Behaviors Screen - Modern Clean UI with Descriptions
import React, { useState, useCallback, useEffect, useRef } from 'react';
import AppHeader from '../../components/layout/AppHeader';
import { ModernTestScreen } from '../../components/layout';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';

const { width } = Dimensions.get('window');

interface Behavior {
  id: string;
  name: string;
  impact: 'positive' | 'negative';
  frequency: number;
  icon: string;
  description?: string; // Add description field
}

const behaviors: Omit<Behavior, 'frequency' | 'description'>[] = [
  { id: '1', name: 'Regular Exercise', impact: 'positive', icon: 'run' },
  { id: '2', name: 'Meditation/Mindfulness', impact: 'positive', icon: 'meditation' },
  { id: '3', name: 'Healthy Eating', impact: 'positive', icon: 'food-apple' },
  { id: '4', name: 'Good Sleep Schedule', impact: 'positive', icon: 'sleep' },
  { id: '5', name: 'Social Activities', impact: 'positive', icon: 'account-group' },
  { id: '6', name: 'Reading/Learning', impact: 'positive', icon: 'book-open-variant' },
  { id: '7', name: 'Excessive Screen Time', impact: 'negative', icon: 'cellphone' },
  { id: '8', name: 'Procrastination', impact: 'negative', icon: 'clock-alert' },
  { id: '9', name: 'Unhealthy Eating', impact: 'negative', icon: 'food' },
  { id: '10', name: 'Poor Sleep Habits', impact: 'negative', icon: 'sleep-off' },
  { id: '11', name: 'Social Isolation', impact: 'negative', icon: 'account-remove' },
  { id: '12', name: 'Stress/Anxiety', impact: 'negative', icon: 'emoticon-stressed' },
];

const frequencyLabels = ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'];

const TestStep3BehaviorsScreen: React.FC = () => {
  const user = useSelector((state: any) => state.user);
  const { behaviors: existingBehaviors } = useSelector((state: RootState) => state.testFlow);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const [selectedBehaviors, setSelectedBehaviors] = useState<Behavior[]>([]);
  const [showHelpModal, setShowHelpModal] = useState(false);
  // Confirmation modal state removed - direct navigation for better UX
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [activeInputId, setActiveInputId] = useState<string | null>(null);

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  // Keyboard event listeners
  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
      setActiveInputId(null);
    });

    return () => {
      showSubscription?.remove();
      hideSubscription?.remove();
    };
  }, []);

  // Load existing behaviors from Redux when component mounts
  useEffect(() => {
    if (existingBehaviors && existingBehaviors.length > 0) {
      const selected = existingBehaviors
        .filter(b => b.selected)
        .map((b, index) => ({
          id: `${index + 1}`,
          name: b.behavior,
          impact: 'positive' as const, // Default to positive, could be enhanced to store this
          frequency: 3, // Default frequency, could be enhanced to store this
          icon: 'help-circle', // Default icon, could be enhanced to store this
          description: b.notes || ''
        }));
      if (selected.length > 0) {
        setSelectedBehaviors(selected);
      }
    }
  }, [existingBehaviors]);

  // Scroll to top when screen mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleBehaviorSelect = useCallback((behavior: typeof behaviors[0]) => {
    setSelectedBehaviors(prev => {
      const exists = prev.find(b => b.id === behavior.id);
      if (exists) {
        return prev.filter(b => b.id !== behavior.id);
      } else if (prev.length < 8) {
        return [...prev, { ...behavior, frequency: 3, description: '' }];
      }
      return prev;
    });
  }, []);

  const handleFrequencyChange = useCallback((behaviorId: string, frequency: number) => {
    setSelectedBehaviors(prev =>
      prev.map(b => b.id === behaviorId ? { ...b, frequency } : b)
    );
  }, []);

  const handleDescriptionChange = useCallback((behaviorId: string, description: string) => {
    setSelectedBehaviors(prev =>
      prev.map(b => b.id === behaviorId ? { ...b, description } : b)
    );
  }, []);

  const handleTextInputFocus = useCallback((behaviorId: string) => {
    setActiveInputId(behaviorId);
    // Scroll to bottom with extra offset when text input is focused
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
      // Additional scroll after a delay to ensure it's above keyboard
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }, 50);
  }, []);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleHome = useCallback(() => {
    try {
      navigation.navigate('Dashboard');
    } catch (error) {
      console.log('Navigation error:', error);
      navigation.goBack();
    }
  }, [navigation]);

  const handleNext = useCallback(() => {
    navigation.navigate('TestStep4Summary');
  }, [navigation]);

  // Modern handlers
  const handleSwipeLeft = useCallback(() => {
    if (selectedBehaviors.length > 0) {
      navigation.navigate('TestStep4Summary');
    }
  }, [selectedBehaviors.length, navigation]);

  const handleSwipeRight = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleModernNext = useCallback(() => {
    if (selectedBehaviors.length > 0) {
      navigation.navigate('TestStep4Summary');
    }
  }, [selectedBehaviors.length, navigation]);

  const isBehaviorSelected = (behaviorId: string) => 
    selectedBehaviors.some(b => b.id === behaviorId);

  const canProceed = selectedBehaviors.length > 0;
  const progress = 0.75;

  // Modern features
  const helpContent = (
    <View style={{ padding: 16 }}>
      <Text style={[styles.sectionTitle, { fontSize: 18, fontWeight: 'bold', marginBottom: 12 }]}>
        Behavior Assessment Guide
      </Text>
      <Text style={styles.sectionTitle}>
        • Select behaviors that impact your wellness{"\n"}
        • Focus on current patterns (last 2 weeks){"\n"}
        • Include both positive and negative habits{"\n"}
        • Select at least 1 behavior to continue
      </Text>
    </View>
  );

  // FloatingActions removed - using clean ModernTestScreen controls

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
        <MaterialCommunityIcons 
          name={behavior.icon as any} 
          size={20} 
          color={isSelected ? colors.neutral[900] : colors.neutral[600]} 
        />
        <Text
          style={[
            styles.behaviorText,
            isSelected && styles.behaviorTextSelected,
          ]}
        >
          {behavior.name}
        </Text>
        {isSelected && (
          <View style={[styles.checkmark, isPositive ? styles.checkmarkPositive : styles.checkmarkNegative]}>
            <MaterialCommunityIcons 
              name="check" 
              size={14} 
              color={colors.neutral.white} 
            />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderFrequencySelector = (behavior: Behavior) => {
    return (
      <View key={behavior.id} style={styles.frequencyItem}>
        <View style={styles.frequencyHeader}>
          <MaterialCommunityIcons 
            name={behavior.icon as any} 
            size={20} 
            color={behavior.impact === 'positive' ? colors.semantic.success : colors.semantic.warning} 
          />
          <Text style={styles.frequencyLabel}>{behavior.name}</Text>
        </View>
        
        {/* Simplified Frequency Selection - Scale 1-5 */}
        <View style={styles.frequencySelector}>
          <Text style={styles.frequencyPrompt}>How often?</Text>
          <View style={styles.scaleContainer}>
            {[1, 2, 3, 4, 5].map((value) => {
              const isSelected = behavior.frequency === value;
              return (
                <TouchableOpacity
                  key={value}
                  style={[
                    styles.scaleButton,
                    isSelected && styles.scaleButtonSelected,
                  ]}
                  onPress={() => handleFrequencyChange(behavior.id, value)}
                >
                  <Text
                    style={[
                      styles.scaleButtonText,
                      isSelected && styles.scaleButtonTextSelected,
                    ]}
                  >
                    {value}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.scaleLabels}>
            <Text style={styles.scaleLabel}>Never</Text>
            <Text style={styles.scaleLabel}>Always</Text>
          </View>
        </View>

        {/* Simplified Description Input */}
        <View style={styles.descriptionContainer}>
          <TextInput
            style={styles.descriptionInput}
            placeholder="Add a note about this behavior (optional)"
            value={behavior.description || ''}
            onChangeText={(text) => handleDescriptionChange(behavior.id, text)}
            onFocus={() => handleTextInputFocus(behavior.id)}
            onBlur={() => setActiveInputId(null)}
            multiline
            numberOfLines={3}
            placeholderTextColor={colors.neutral[400]}
            textAlignVertical="top"
            returnKeyType="done"
            blurOnSubmit={true}
          />
        </View>
      </View>
    );
  };

  return (
    <ModernTestScreen
      title="Behaviors"
      step={4}
      totalSteps={5}
      onBack={handleBack}
      onNext={handleNext}
      nextLabel="Continue"
      backLabel="Back"
      onInfo={handleHome}
      nextDisabled={!canProceed}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
      helpContent={helpContent}
    >
      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollView} 
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(200, keyboardHeight + 100) }
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        {/* Positive Behaviors Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons 
              name="heart" 
              size={24} 
              color={colors.semantic.success} 
            />
            <Text style={styles.sectionTitle}>Healthy Habits</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Select healthy habits you practice</Text>
          <View style={styles.behaviorsGrid}>
            {positiveBehaviors.map(behavior => renderBehaviorCard(behavior, true))}
          </View>
        </View>

        {/* Negative Behaviors Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons 
              name="alert-circle" 
              size={24} 
              color={colors.semantic.warning} 
            />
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
              Rate Your Behaviors
            </Text>
            <Text style={styles.frequencySubtitle}>
              Rate how often you do these behaviors (1 = Never, 5 = Always)
            </Text>
            {selectedBehaviors.map(behavior => renderFrequencySelector(behavior))}
          </View>
        )}
      </ScrollView>

      {/* Footer removed - using ModernTestScreen controls only */}

      {/* Help Modal */}
      <Modal
        visible={showHelpModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowHelpModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Behaviors Guide</Text>
              <TouchableOpacity
                onPress={() => setShowHelpModal(false)}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={colors.neutral[600]}
                />
              </TouchableOpacity>
            </View>
            
            <View style={styles.helpContent}>
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="heart"
                  size={24}
                  color={colors.semantic.success}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Healthy Habits:</Text> Select positive behaviors that contribute to your wellbeing
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="alert-circle"
                  size={24}
                  color={colors.semantic.warning}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Areas to Improve:</Text> Choose behaviors you'd like to work on changing
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="chart-line"
                  size={24}
                  color={colors.primary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Frequency & Context:</Text> Rate how often you do these behaviors and describe what they mean to you
                </Text>
              </View>
            </View>
            
            <Button
              mode="contained"
              onPress={() => setShowHelpModal(false)}
              style={styles.modalButton}
              buttonColor={colors.primary.main}
              textColor={colors.neutral.white}
            >
              Got it!
            </Button>
          </View>
        </View>
      </Modal>

      {/* Confirmation modal removed - direct navigation for better UX */}
    </ModernTestScreen>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },

  // Header - Compact
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
    height: 56,
  },
  backButton: {
    padding: spacing.xs,
    borderRadius: 20,
    minWidth: 40,
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  headerTitle: {
    ...typography.h5,
    color: colors.neutral[900],
    fontWeight: '600',
    textAlign: 'center',
  },
  helpButton: {
    padding: spacing.xs,
    borderRadius: 20,
    minWidth: 40,
    alignItems: 'center',
  },

  // Progress
  progressContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.neutral[200],
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.main,
    borderRadius: 3,
  },
  progressText: {
    ...typography.caption,
    color: colors.neutral[600],
    textAlign: 'center',
  },

  // Content - More compact with keyboard space
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    // paddingBottom is now dynamic based on keyboard height
    flexGrow: 1,
  },

  // Section Cards - Clean and compact
  sectionCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.neutral[900],
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  sectionSubtitle: {
    ...typography.body2,
    color: colors.neutral[600],
    marginBottom: spacing.md,
  },

  // Behaviors Grid - Horizontal cards
  behaviorsGrid: {
    gap: spacing.sm,
  },
  behaviorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.neutral[200],
    backgroundColor: colors.neutral[50],
    marginBottom: spacing.sm,
    minHeight: 48,
    width: '100%',
  },
  positiveBehaviorCard: {
    backgroundColor: colors.semantic.success + '15',
    borderColor: colors.semantic.success + '40',
  },
  negativeBehaviorCard: {
    backgroundColor: colors.semantic.warning + '15',
    borderColor: colors.semantic.warning + '40',
  },
  positiveBehaviorSelected: {
    backgroundColor: colors.semantic.success + '25',
    borderColor: colors.semantic.success,
  },
  negativeBehaviorSelected: {
    backgroundColor: colors.semantic.warning + '25',
    borderColor: colors.semantic.warning,
  },
  behaviorText: {
    ...typography.body2,
    color: colors.neutral[700],
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 15,
    lineHeight: 18,
  },
  behaviorTextSelected: {
    color: colors.neutral[900],
    fontWeight: '600',
  },
  checkmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  checkmarkPositive: {
    backgroundColor: colors.semantic.success,
  },
  checkmarkNegative: {
    backgroundColor: colors.semantic.warning,
  },

  // Frequency Card - Compact
  frequencyCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  frequencyTitle: {
    ...typography.h5,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  frequencySubtitle: {
    ...typography.body2,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  frequencyItem: {
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
  },
  frequencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  frequencyLabel: {
    ...typography.body1,
    color: colors.neutral[900],
    fontWeight: '600',
    flex: 1,
    marginLeft: spacing.xs,
  },
  frequencySelector: {
    marginBottom: spacing.sm,
  },
  frequencyPrompt: {
    ...typography.body2,
    color: colors.neutral[700],
    fontWeight: '500',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  scaleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  scaleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral[100],
    borderWidth: 1.5,
    borderColor: colors.neutral[300],
    justifyContent: 'center',
    alignItems: 'center',
  },
  scaleButtonSelected: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
  },
  scaleButtonText: {
    ...typography.body2,
    fontWeight: '600',
    color: colors.neutral[700],
  },
  scaleButtonTextSelected: {
    color: colors.neutral.white,
  },
  scaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },
  scaleLabel: {
    ...typography.caption,
    color: colors.neutral[500],
  },

  // Description Input - Simplified
  descriptionContainer: {
    marginTop: spacing.sm,
  },
  descriptionInput: {
    backgroundColor: colors.neutral[50],
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    padding: spacing.sm,
    ...typography.body2,
    color: colors.neutral[900],
    textAlignVertical: 'top',
    minHeight: 80,
    maxHeight: 120,
  },

  // Footer - Compact
  footer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.neutral.white,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
  },
  selectionIndicator: {
    backgroundColor: colors.neutral[100],
    borderRadius: 8,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  selectionText: {
    ...typography.caption,
    color: colors.neutral[600],
    fontWeight: '500',
  },
  nextButton: {
    borderRadius: 8,
    elevation: 0,
  },
  buttonContent: {
    height: 50,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  modalContent: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    width: '100%',
    maxWidth: 400,
    elevation: 8,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  modalTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    fontWeight: '600',
  },
  closeButton: {
    padding: spacing.xs,
    borderRadius: 20,
  },
  helpContent: {
    marginBottom: spacing.lg,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  helpIcon: {
    marginRight: spacing.md,
    marginTop: 2,
  },
  helpText: {
    ...typography.body2,
    color: colors.neutral[700],
    flex: 1,
    lineHeight: 20,
  },
  helpTextBold: {
    fontWeight: '600',
    color: colors.neutral[900],
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  modalButton: {
    borderRadius: 12,
    flex: 1,
  },
});

export default TestStep3BehaviorsScreen;
