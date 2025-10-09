// Enhanced Test Step 4 - Summary & Results Screen - Modern Clean UI
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Dimensions,
  Animated,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { RootState } from '../../store/store';
import { setEmotions, setQuestions, setBehaviors } from '../../store/testFlowSlice';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';
import AppHeader from '../../components/layout/AppHeader';
import { ModernTestScreen } from '../../components/layout';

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
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const [animatedValue] = useState(new Animated.Value(0));
  const [scoreAnimation] = useState(new Animated.Value(0));
  const [circleAnimation] = useState(new Animated.Value(0));
  const scrollRef = useRef<ScrollView>(null);
  // Confirmation modal state removed - direct navigation for better UX
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editSection, setEditSection] = useState<'emotions' | 'questions' | 'behaviors' | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{type: 'emotions' | 'questions' | 'behaviors', index?: number} | null>(null);
  
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const user = useSelector((state: any) => state.user);
  const { emotions, questions, behaviors } = useSelector((state: RootState) => state.testFlow);
  
  // Convert actual test data to display format
  const selectedEmotions = emotions;
  const answeredQuestions = questions.filter(q => q.answer.trim());
  const selectedBehaviors = behaviors.filter(b => b.selected);
  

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
        useNativeDriver: false, // Changed to false because animatedValue is used for width animations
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

  // Scroll to top when screen mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleHome = useCallback(() => {
    try {
      navigation.navigate('Dashboard');
    } catch (error) {
      console.log('Navigation error:', error);
      navigation.goBack();
    }
  }, [navigation]);

  const handleFinish = useCallback(() => {
    navigation.navigate('TestFinished');
  }, [navigation]);

  const handleRetakeTest = useCallback(() => {
    console.log('Retake Assessment pressed');
    navigation.navigate('EmotionsTestExplanation');
  }, [navigation]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // Modern handlers
  const handleSwipeLeft = useCallback(() => {
    navigation.navigate('TestFinished');
  }, [navigation]);

  const handleSwipeRight = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleModernNext = useCallback(() => {
    navigation.navigate('TestFinished');
  }, [navigation]);

  const handleHelp = useCallback(() => {
    setShowHelpModal(true);
  }, []);

  const handleEdit = useCallback((section: 'emotions' | 'questions' | 'behaviors') => {
    setEditSection(section);
    switch (section) {
      case 'emotions':
        navigation.navigate('TestStep1Emotions');
        break;
      case 'questions':
        navigation.navigate('TestStep2Questions');
        break;
      case 'behaviors':
        navigation.navigate('TestStep3Behaviors');
        break;
    }
  }, [navigation]);

  const handleDelete = useCallback((type: 'emotions' | 'questions' | 'behaviors', index?: number) => {
    setDeleteTarget({ type, index });
    setShowDeleteConfirm(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (!deleteTarget) return;

    switch (deleteTarget.type) {
      case 'emotions':
        if (deleteTarget.index !== undefined) {
          const newEmotions = emotions.filter((_, i) => i !== deleteTarget.index);
          dispatch(setEmotions(newEmotions));
        } else {
          dispatch(setEmotions([]));
        }
        break;
      case 'questions':
        if (deleteTarget.index !== undefined) {
          const newQuestions = questions.filter((_, i) => i !== deleteTarget.index);
          dispatch(setQuestions(newQuestions));
        } else {
          dispatch(setQuestions([]));
        }
        break;
      case 'behaviors':
        if (deleteTarget.index !== undefined) {
          const newBehaviors = behaviors.map((b, i) => 
            i === deleteTarget.index ? { ...b, selected: false } : b
          );
          dispatch(setBehaviors(newBehaviors));
        } else {
          const newBehaviors = behaviors.map(b => ({ ...b, selected: false }));
          dispatch(setBehaviors(newBehaviors));
        }
        break;
    }
    
    setShowDeleteConfirm(false);
    setDeleteTarget(null);
  }, [deleteTarget, emotions, questions, behaviors, dispatch]);

  const handleCancelDelete = useCallback(() => {
    setShowDeleteConfirm(false);
    setDeleteTarget(null);
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return colors.semantic.success;
    if (score >= 60) return colors.primary.main;
    if (score >= 40) return colors.semantic.warning;
    return colors.semantic.error;
  };

  const getScoreCategory = (score: number) => {
    if (score >= 85) return { label: 'Excellent', emoji: '🌟' };
    if (score >= 70) return { label: 'Good', emoji: '😊' };
    if (score >= 55) return { label: 'Fair', emoji: '🙂' };
    if (score >= 40) return { label: 'Needs Attention', emoji: '😐' };
    return { label: 'Needs Improvement', emoji: '😟' };
  };

  // Modern features
  const canContinue = true; // Always allow to continue from summary
  
  const helpContent = (
    <View style={{ padding: 16 }}>
      <Text style={[{ fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' }]}>
        Understanding Your Results
      </Text>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' }}>
        • Review your complete wellness assessment{"\n"}
        • Results are automatically saved to your profile{"\n"}
        • Use insights to track progress over time{"\n"}
        • Edit sections if needed before completion
      </Text>
    </View>
  );

  // FloatingActions removed - using clean ModernTestScreen controls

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
        <ModernTestScreen
      title="Test Summary"
      step={5}
      totalSteps={5}
      onBack={handleBack}
      onNext={handleModernNext}
      nextLabel="Finish"
      backLabel="Back"
      onInfo={handleHome}
      helpContent={helpContent}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
    >

      <ScrollView ref={scrollRef} style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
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
          <View style={styles.scoreHeader}>
            <MaterialCommunityIcons name="chart-line" size={32} color={colors.primary.main} />
            <Text style={styles.completeTitle}>Assessment Complete!</Text>
          </View>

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

        {/* Selected Emotions */}
        {selectedEmotions.length > 0 && (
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
              <MaterialCommunityIcons name="heart" size={24} color={colors.primary.main} />
              <Text style={styles.sectionTitle}>Your Emotions</Text>
              <View style={styles.sectionActions}>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleEdit('emotions')}
                >
                  <MaterialCommunityIcons name="pencil" size={18} color={colors.neutral[600]} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleDelete('emotions')}
                >
                  <MaterialCommunityIcons name="delete-outline" size={18} color={colors.semantic.error} />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>How you were feeling during the assessment</Text>
            
            <View style={styles.itemsGrid}>
              {selectedEmotions.map((emotion, index) => (
                <View key={index} style={[styles.itemCard, styles.emotionCard]}>
                  <Text style={styles.itemText}>{emotion}</Text>
                  <TouchableOpacity 
                    style={styles.itemDeleteButton}
                    onPress={() => handleDelete('emotions', index)}
                  >
                    <MaterialCommunityIcons name="close" size={14} color={colors.neutral[500]} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* Answered Questions */}
        {answeredQuestions.length > 0 && (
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
              <MaterialCommunityIcons name="help-circle" size={24} color={colors.primary.main} />
              <Text style={styles.sectionTitle}>Your Responses</Text>
              <View style={styles.sectionActions}>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleEdit('questions')}
                >
                  <MaterialCommunityIcons name="pencil" size={18} color={colors.neutral[600]} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleDelete('questions')}
                >
                  <MaterialCommunityIcons name="delete-outline" size={18} color={colors.semantic.error} />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>Your answers to reflection questions</Text>
            
            <View style={styles.questionsContainer}>
              {answeredQuestions.slice(0, 3).map((q, index) => (
                <View key={index} style={styles.questionCard}>
                  <View style={styles.questionHeader}>
                    <Text style={styles.questionText}>{q.question}</Text>
                    <TouchableOpacity 
                      style={styles.itemDeleteButton}
                      onPress={() => handleDelete('questions', index)}
                    >
                      <MaterialCommunityIcons name="close" size={14} color={colors.neutral[500]} />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.answerText}>{q.answer}</Text>
                </View>
              ))}
              {answeredQuestions.length > 3 && (
                <Text style={styles.moreIndicator}>
                  +{answeredQuestions.length - 3} more responses
                </Text>
              )}
            </View>
          </Animated.View>
        )}

        {/* Selected Behaviors */}
        {selectedBehaviors.length > 0 && (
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
              <MaterialCommunityIcons name="run" size={24} color={colors.primary.main} />
              <Text style={styles.sectionTitle}>Your Behaviors</Text>
              <View style={styles.sectionActions}>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleEdit('behaviors')}
                >
                  <MaterialCommunityIcons name="pencil" size={18} color={colors.neutral[600]} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleDelete('behaviors')}
                >
                  <MaterialCommunityIcons name="delete-outline" size={18} color={colors.semantic.error} />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>Behaviors you identified during the assessment</Text>
            
            <View style={styles.behaviorsContainer}>
              {selectedBehaviors.slice(0, 6).map((behavior, index) => (
                <View key={index} style={styles.behaviorCard}>
                  <View style={styles.behaviorHeader}>
                    <Text style={styles.behaviorText}>{behavior.behavior}</Text>
                    <TouchableOpacity 
                      style={styles.itemDeleteButton}
                      onPress={() => handleDelete('behaviors', behaviors.findIndex(b => b.behavior === behavior.behavior))}
                    >
                      <MaterialCommunityIcons name="close" size={14} color={colors.neutral[500]} />
                    </TouchableOpacity>
                  </View>
                  {behavior.notes && (
                    <Text style={styles.behaviorNotes}>{behavior.notes}</Text>
                  )}
                </View>
              ))}
              {selectedBehaviors.length > 6 && (
                <Text style={styles.moreIndicator}>
                  +{selectedBehaviors.length - 6} more behaviors
                </Text>
              )}
            </View>
          </Animated.View>
        )}

        <View style={styles.spacer} />
      </ScrollView>

      {/* Action buttons removed - using ModernTestScreen controls only */}

      {/* Confirmation modal removed - direct navigation for better UX */}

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
              <Text style={styles.modalTitle}>Understanding Your Report</Text>
              <TouchableOpacity style={styles.closeButton} onPress={() => setShowHelpModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.neutral[600]} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.helpContent}>
              <View style={styles.helpItem}>
                <MaterialCommunityIcons 
                  name="chart-line" 
                  size={20} 
                  color={colors.primary.main} 
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  Your <Text style={styles.helpTextBold}>wellness summary</Text> shows all your assessment data
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons 
                  name="pencil" 
                  size={20} 
                  color={colors.neutral[600]} 
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Edit sections</Text> to go back and modify your responses
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons 
                  name="delete-outline" 
                  size={20} 
                  color={colors.semantic.error} 
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Delete items</Text> to remove specific emotions, questions, or behaviors
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons 
                  name="check-circle" 
                  size={20} 
                  color={colors.semantic.success} 
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Complete assessment</Text> when you're satisfied with your responses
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

      {/* Delete Confirmation Modal */}
      <Modal
        visible={showDeleteConfirm}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <MaterialCommunityIcons name="delete-alert" size={24} color={colors.semantic.error} />
              <Text style={styles.modalTitle}>Delete {deleteTarget?.type || 'items'}?</Text>
            </View>
            
            <Text style={styles.modalText}>
              {deleteTarget?.index !== undefined 
                ? `Are you sure you want to delete this ${deleteTarget.type.slice(0, -1)}? This action cannot be undone.`
                : `Are you sure you want to delete all ${deleteTarget?.type}? This action cannot be undone.`
              }
            </Text>
            
            <View style={styles.modalActions}>
              <Button
                mode="outlined"
                onPress={handleCancelDelete}
                style={styles.modalButton}
                textColor={colors.neutral[600]}
              >
                Cancel
              </Button>
              
              <Button
                mode="contained"
                onPress={handleConfirmDelete}
                style={styles.modalButton}
                buttonColor={colors.semantic.error}
                textColor={colors.neutral.white}
              >
                Delete
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </ModernTestScreen>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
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

  // Content
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },

  // Score Card
  scoreCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.neutral[100],
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  completeTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    fontWeight: '700',
    marginLeft: spacing.sm,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
    borderWidth: 3,
    borderColor: colors.primary.main,
  },
  scoreText: {
    ...typography.h1,
    fontWeight: '800',
    fontSize: 42,
  },
  scoreOutOf: {
    ...typography.body1,
    color: colors.neutral[600],
    fontWeight: '600',
    fontSize: 16,
  },
  scoreDetails: {
    alignItems: 'center',
  },
  scoreEmoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  categoryText: {
    ...typography.h4,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  descriptionText: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    lineHeight: 24,
  },

  // Section Cards
  sectionCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: colors.neutral[100],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.neutral[900],
    fontWeight: '700',
    flex: 1,
    fontSize: 18,
  },
  sectionActions: {
    flexDirection: 'row',
    gap: spacing.sm, // Increased from xs to sm for better separation
    marginLeft: spacing.xs, // Add left margin to separate from title
  },
  actionButton: {
    padding: spacing.sm, // Increased from xs to sm for better touch target
    borderRadius: 8, // More subtle radius
    backgroundColor: colors.neutral[100],
    borderWidth: 1,
    borderColor: colors.neutral[200], // Add border for better definition
    minWidth: 36, // Ensure minimum touch target size
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionSubtitle: {
    ...typography.body2,
    color: colors.neutral[500],
    marginBottom: spacing.lg,
    fontStyle: 'italic',
  },

  // Insights
  insightItem: {
    marginBottom: spacing.lg,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  insightIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  insightLabel: {
    ...typography.body2,
    color: colors.neutral[900],
    fontWeight: '600',
    flex: 1,
  },
  insightValue: {
    ...typography.body2,
    color: colors.primary.main,
    fontWeight: '700',
  },
  insightBarContainer: {
    height: 6,
    backgroundColor: colors.neutral[100],
    borderRadius: 3,
    overflow: 'hidden',
  },
  insightBar: {
    height: '100%',
    borderRadius: 3,
  },

  // Items Grid
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    minWidth: '45%',
    marginBottom: spacing.xs,
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  emotionCard: {
    backgroundColor: colors.primary[50],
    borderColor: colors.primary[200],
  },
  itemDeleteButton: {
    padding: 4,
    borderRadius: 6,
    backgroundColor: colors.neutral.white,
    marginLeft: spacing.xs,
    borderWidth: 1,
    borderColor: colors.neutral[300],
  },

  // Questions
  questionsContainer: {
    gap: spacing.xs,
  },
  questionCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  questionText: {
    ...typography.body2,
    color: colors.neutral[900],
    fontWeight: '500',
    flex: 1,
    marginRight: spacing.sm,
  },
  answerText: {
    ...typography.caption,
    color: colors.neutral[600],
    fontStyle: 'italic',
  },
  moreIndicator: {
    ...typography.caption,
    color: colors.neutral[500],
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: spacing.sm,
  },

  // Behaviors
  behaviorsContainer: {
    gap: spacing.xs,
  },
  behaviorCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  behaviorHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  behaviorText: {
    ...typography.body2,
    color: colors.neutral[900],
    fontWeight: '500',
    flex: 1,
    marginRight: spacing.sm,
  },
  behaviorNotes: {
    ...typography.caption,
    color: colors.neutral[600],
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
  // Legacy styles (kept for compatibility)
  strengthCard: {
    backgroundColor: colors.semantic.success + '20',
  },
  improvementCard: {
    backgroundColor: colors.semantic.warning + '20',
  },
  itemText: {
    ...typography.body2,
    color: colors.neutral[900],
    fontWeight: '500',
    flex: 1,
  },
  strengthIndicator: {
    width: 20,
    height: 20,
    backgroundColor: colors.semantic.success,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  strengthIcon: {
    ...typography.caption,
    color: colors.neutral.white,
    fontWeight: '700',
    fontSize: 10,
  },
  improvementIndicator: {
    width: 20,
    height: 20,
    backgroundColor: colors.semantic.warning,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  improvementIcon: {
    ...typography.caption,
    color: colors.neutral.white,
    fontWeight: '700',
    fontSize: 12,
  },

  // Recommendations
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  recommendationBullet: {
    width: 24,
    height: 24,
    backgroundColor: colors.primary.main,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    marginTop: 2,
  },
  recommendationNumber: {
    ...typography.caption,
    color: colors.neutral.white,
    fontWeight: '700',
    fontSize: 11,
  },
  recommendationText: {
    ...typography.body2,
    color: colors.neutral[700],
    flex: 1,
    lineHeight: 20,
  },

  // Footer
  spacer: {
    height: spacing.xl,
  },
  footer: {
    backgroundColor: colors.neutral.white,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
    gap: spacing.md,
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.neutral.white,
    borderRadius: 8,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    gap: spacing.xs,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.neutral[300],
  },
  retakeButtonText: {
    ...typography.body1,
    color: colors.neutral[700],
    fontWeight: '600',
  },
  finishButton: {
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: spacing.xs,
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
    borderRadius: 12,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    elevation: 4,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    fontWeight: '600',
    flex: 1,
    marginLeft: spacing.sm,
  },
  closeButton: {
    padding: spacing.xs,
    borderRadius: 20,
  },
  modalText: {
    ...typography.body1,
    color: colors.neutral[700],
    marginBottom: spacing.lg,
    lineHeight: 24,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  modalButton: {
    flex: 1,
    borderRadius: 12,
  },

  // Help Content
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
});

export default TestStep4SummaryScreen;
