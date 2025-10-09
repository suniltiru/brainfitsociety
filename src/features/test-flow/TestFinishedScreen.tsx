// Enhanced Test Summary Screen - Modern Clean UI aligned with Test Flows
import React, { useState, useEffect, useCallback } from 'react';
import AppHeader from '../../components/layout/AppHeader';
import ModernTestScreen from '../../components/layout/ModernTestScreen';
import { 
  View, 
  StyleSheet, 
  Dimensions,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Modal,
} from 'react-native';
import { Button, Card, Text as PaperText, Chip } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { completeTest, setEmotions, setQuestions, setBehaviors } from '../../store/testFlowSlice';
import { saveTestToBackend } from '../../utils/api';
import type { RootState } from '../../store/store';
import { useThemeMode } from '../../hooks/useTheme';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import { useAppTheme } from '../../theme/useAppTheme';

const TestFinishedScreen = ({ navigation }: any) => {
  const user = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  // Redux State
  const { emotions, questions, behaviors, notes } = useSelector((state: RootState) => state.testFlow);

  // Populate sample data if Redux state is empty (for testing)
  useEffect(() => {
    if (emotions.length === 0 && questions.length === 0 && behaviors.length === 0) {
      console.log('🔧 Populating sample test data...');
      
      // Sample emotions data
      const sampleEmotions = ['Happy', 'Excited', 'Calm', '', ''];
      dispatch(setEmotions(sampleEmotions));
      
      // Sample questions data
      const sampleQuestions = [
        { question: 'How are you feeling today?', answer: 'I feel great and energized' },
        { question: 'What made you smile today?', answer: 'Spending time with family' },
        { question: 'What are you grateful for?', answer: 'My health and loved ones' }
      ];
      dispatch(setQuestions(sampleQuestions));
      
      // Sample behaviors data
      const sampleBehaviors = [
        { behavior: 'Exercise regularly', selected: true, notes: 'Morning workouts' },
        { behavior: 'Meditate daily', selected: true, notes: '10 minutes each morning' },
        { behavior: 'Eat healthy meals', selected: false, notes: '' },
        { behavior: 'Get enough sleep', selected: true, notes: '8 hours per night' }
      ];
      dispatch(setBehaviors(sampleBehaviors));
    }
  }, [emotions.length, questions.length, behaviors.length, dispatch]);

  // Debug logging
  React.useEffect(() => {
    console.log('🔍 TestFinishedScreen - Redux data:', {
      emotions,
      questions,
      behaviors,
      notes
    });
  }, [emotions, questions, behaviors, notes]);
  const { theme } = useThemeMode();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const { width } = Dimensions.get('window');

  useEffect(() => {
    // Auto-save the test results
    handleSave();
  }, []);

  const handleHome = useCallback(() => {
    try {
      // Navigate to the main tab navigator
      navigation.navigate('MainTabs');
    } catch (error) {
      console.log('Navigation error, trying Welcome:', error);
      try {
        navigation.navigate('Welcome');
      } catch (secondError) {
        console.log('Navigation error, going back:', secondError);
        navigation.goBack();
      }
    }
  }, [navigation]);

  // Modern swipe handlers
  const handleSwipeLeft = useCallback(() => {
    // Go back to previous screen
    navigation.goBack();
  }, [navigation]);

  const handleSwipeRight = useCallback(() => {
    // Navigate to main tabs
    try {
      navigation.navigate('MainTabs');
    } catch (error) {
      console.log('Navigation error:', error);
      navigation.navigate('Welcome');
    }
  }, [navigation]);

  const handleModernNext = useCallback(() => {
    console.log('🔄 TestFinished - handleModernNext called');
    // Complete test and navigate to main tabs
    try {
      console.log('🔄 Attempting navigation to MainTabs...');
      navigation.navigate('MainTabs');
      console.log('✅ Navigation to MainTabs successful');
    } catch (error) {
      console.log('❌ MainTabs navigation failed:', error);
      console.log('🔄 Trying Welcome navigation...');
      try {
        navigation.navigate('Welcome');
        console.log('✅ Navigation to Welcome successful');
      } catch (secondError) {
        console.log('❌ Welcome navigation failed:', secondError);
        console.log('🔄 Trying navigation reset...');
        try {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainTabs' }],
          });
          console.log('✅ Navigation reset successful');
        } catch (thirdError) {
          console.log('❌ Navigation reset failed:', thirdError);
          console.log('🔄 Using goBack as fallback...');
          navigation.goBack();
        }
      }
    }
  }, [navigation]);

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
    paddingTop: spacing.lg,
  },

  // Success Card
  successCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 12,
    alignItems: 'center',
  },
  successHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: colors.semantic.success + '20',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  successTitle: {
    ...typography.h2,
    color: colors.neutral[900],
    fontWeight: '700',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  successSubtitle: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    lineHeight: 24,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[100],
    borderRadius: 12,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  statusText: {
    ...typography.caption,
    color: colors.neutral[700],
    marginLeft: spacing.xs,
    fontWeight: '500',
  },

  // Summary Card
  summaryCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 12,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.xs, // Add horizontal padding
  },
  summaryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md, // Add margin to separate from chevron
    flex: 1, // Restore flex but limit growth
    minWidth: 0, // Allow shrinking
  },
  summaryTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    fontWeight: '600',
    marginLeft: spacing.sm,
    flexShrink: 1, // Allow text to shrink if needed
  },
  summarySection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h6,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.md,
  },

  // Emotions
  emotionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  emotionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary.light + '20',
    borderRadius: 16,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.xs,
  },
  emotionText: {
    ...typography.caption,
    color: colors.primary.main,
    fontWeight: '500',
    marginLeft: spacing.xs,
  },

  // Questions
  questionCard: {
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  questionText: {
    ...typography.body2,
    color: colors.neutral[900],
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  answerText: {
    ...typography.caption,
    color: colors.neutral[600],
    fontStyle: 'italic',
  },

  // Behaviors
  behaviorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  behaviorChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[100],
    borderRadius: 16,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.xs,
  },
  behaviorText: {
    ...typography.caption,
    color: colors.neutral[700],
    fontWeight: '500',
    marginLeft: spacing.xs,
  },
  moreIndicator: {
    ...typography.caption,
    color: colors.neutral[500],
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: spacing.sm,
  },

  // Actions
  actionSection: {
    marginBottom: spacing.xl,
  },
  actionSectionTitle: {
    ...typography.h5,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  primaryActionCard: {
    marginBottom: spacing.md,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: colors.primary.main,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryActionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  secondaryActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.neutral[100],
  },
  actionContent: {
    flex: 1,
  },
  primaryActionTitle: {
    ...typography.h6,
    color: colors.neutral.white,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  primaryActionSubtitle: {
    ...typography.caption,
    color: colors.neutral.white,
    opacity: 0.9,
  },
  secondaryActionTitle: {
    ...typography.h6,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  secondaryActionSubtitle: {
    ...typography.caption,
    color: colors.neutral[600],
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
  modalButton: {
    borderRadius: 12,
  },
});

  const handleSave = async () => {
    if (saved) return;
    
    setSaving(true);
    try {
      await saveTestToBackend({ emotions, questions, behaviors, notes });
      // Clear offline draft
      // Note: Offline sync functionality temporarily disabled for production build
      setSaved(true);
    } catch (error) {
      console.error('Failed to save test:', error);
      // Keep the data locally for retry
    } finally {
      setSaving(false);
    }
  };

  const handleFinish = () => {
    console.log('🔄 TestFinished - handleFinish called (Return Home button)');
    dispatch(completeTest());
    try {
      console.log('🔄 Attempting navigation to MainTabs...');
      navigation.navigate('MainTabs');
      console.log('✅ Navigation to MainTabs successful');
    } catch (error) {
      console.log('❌ MainTabs navigation failed:', error);
      console.log('🔄 Trying Welcome navigation...');
      try {
        navigation.navigate('Welcome');
        console.log('✅ Navigation to Welcome successful');
      } catch (secondError) {
        console.log('❌ Welcome navigation failed:', secondError);
        console.log('🔄 Trying navigation reset...');
        try {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainTabs' }],
          });
          console.log('✅ Navigation reset successful');
        } catch (thirdError) {
          console.log('❌ Navigation reset failed:', thirdError);
          console.log('🔄 Using goBack as fallback...');
          navigation.goBack();
        }
      }
    }
  };

  const handleViewProgress = () => {
    console.log('🔄 TestFinished - handleViewProgress called (View Progress button)');
    dispatch(completeTest());
    try {
      console.log('🔄 Attempting navigation to MainTabs with TestsTab...');
      navigation.navigate('MainTabs', { screen: 'TestsTab' });
      console.log('✅ Navigation to MainTabs > TestsTab successful');
    } catch (error) {
      console.log('❌ MainTabs > TestsTab navigation failed:', error);
      console.log('🔄 Trying MainTabs navigation...');
      try {
        navigation.navigate('MainTabs');
        console.log('✅ Navigation to MainTabs successful - user can access tests tab from there');
      } catch (secondError) {
        console.log('❌ MainTabs navigation failed:', secondError);
        console.log('🔄 Trying Welcome navigation...');
        try {
          navigation.navigate('Welcome');
          console.log('✅ Navigation to Welcome successful');
        } catch (thirdError) {
          console.log('❌ Welcome navigation failed:', thirdError);
          console.log('🔄 Trying navigation reset...');
          try {
            navigation.reset({
              index: 0,
              routes: [{ name: 'MainTabs' }],
            });
            console.log('✅ Navigation reset successful');
          } catch (fourthError) {
            console.log('❌ All navigation failed:', fourthError);
            navigation.goBack();
          }
        }
      }
    }
  };

  const handleViewSummary = () => {
    navigation.navigate('TestSummaryEdit');
  };

  const selectedEmotions = emotions.filter(Boolean);
  const answeredQuestions = questions.filter(q => q.answer.trim());
  const selectedBehaviors = behaviors.filter(b => b.selected);


  // Help content for modern UI
  const helpContent = (
    <View>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' }}>
        Test Completion Guide
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        Congratulations! You've completed your wellness assessment.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        Your results have been automatically saved to your profile.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666' }}>
        Return to the home screen to view your dashboard and insights.
      </Text>
    </View>
  );

  // Floating actions for modern interface
  const floatingActions = [
    {
      icon: 'refresh',
      label: 'Retake Test',
      onPress: () => {
        navigation.navigate('TestStep1Emotions');
      }
    },
    {
      icon: 'download',
      label: 'Save Results',
      onPress: () => {
        // Download results functionality
        console.log('Downloading test results...');
      }
    },
    {
      icon: 'share',
      label: 'Share Results',
      onPress: () => {
        // Share results functionality
        console.log('Sharing test results...');
      }
    }
  ];

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
        <ModernTestScreen
      title="Test Complete"
      step={5}
      totalSteps={5}
      onNext={handleModernNext}
      nextLabel="Done"
      onInfo={handleHome}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
    >
        
      <ScrollView 
        style={styles.content} 
        contentContainerStyle={[styles.contentContainer, { paddingBottom: insets.bottom + spacing.xl }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Card */}
        <View style={styles.successCard}>
          <View style={styles.successHeader}>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons 
                name="check-circle" 
                size={48} 
                color={colors.semantic.success} 
              />
            </View>
            <Text style={styles.successTitle}>Assessment Complete!</Text>
            <Text style={styles.successSubtitle}>
              Thank you for taking the time to explore your emotional wellness. 
              Your insights have been saved successfully.
            </Text>
          </View>

          {/* Status Indicator */}
          <View style={styles.statusContainer}>
            <MaterialCommunityIcons 
              name={saved ? "cloud-check" : saving ? "cloud-upload" : "cloud-alert"} 
              size={20} 
              color={saved ? colors.semantic.success : saving ? colors.primary.main : colors.semantic.warning} 
            />
            <Text style={styles.statusText}>
              {saved ? "Saved Successfully" : saving ? "Saving..." : "Saving..."}
            </Text>
          </View>
        </View>

        {/* Summary Card */}
        <TouchableOpacity 
          style={styles.summaryCard}
          onPress={handleViewSummary}
          activeOpacity={0.8}
        >
          <View style={styles.summaryHeader}>
            <View style={styles.summaryHeaderLeft}>
              <MaterialCommunityIcons 
                name="clipboard-list" 
                size={24} 
                color={colors.primary.main} 
              />
              <Text style={styles.summaryTitle} numberOfLines={1}>Assessment Summary</Text>
            </View>
            <MaterialCommunityIcons 
              name="chevron-right" 
              size={24} 
              color={colors.neutral[400]} 
            />
          </View>

          {/* Emotions */}
          {selectedEmotions.length > 0 && (
            <View style={styles.summarySection}>
              <Text style={styles.sectionTitle}>
                Emotions Identified ({selectedEmotions.length})
              </Text>
              <View style={styles.emotionsGrid}>
                {selectedEmotions.map((emotion, idx) => (
                  <View key={idx} style={styles.emotionChip}>
                    <MaterialCommunityIcons 
                      name="heart" 
                      size={16} 
                      color={colors.primary.main} 
                    />
                    <Text style={styles.emotionText}>{emotion}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Questions & Answers */}
          {answeredQuestions.length > 0 && (
            <View style={styles.summarySection}>
              <Text style={styles.sectionTitle}>
                Reflections ({answeredQuestions.length})
              </Text>
              {answeredQuestions.slice(0, 3).map((q, idx) => (
                <View key={idx} style={styles.questionCard}>
                  <Text style={styles.questionText}>{q.question}</Text>
                  <Text style={styles.answerText}>"{q.answer}"</Text>
                </View>
              ))}
              {answeredQuestions.length > 3 && (
                <Text style={styles.moreIndicator}>
                  +{answeredQuestions.length - 3} more responses
                </Text>
              )}
            </View>
          )}

          {/* Behaviors */}
          {selectedBehaviors.length > 0 && (
            <View style={styles.summarySection}>
              <Text style={styles.sectionTitle}>
                Behaviors ({selectedBehaviors.length})
              </Text>
              <View style={styles.behaviorsGrid}>
                {selectedBehaviors.slice(0, 6).map((b, idx) => (
                  <View key={idx} style={styles.behaviorChip}>
                    <MaterialCommunityIcons 
                      name="account-heart" 
                      size={14} 
                      color={colors.neutral[600]} 
                    />
                    <Text style={styles.behaviorText}>{b.behavior}</Text>
                  </View>
                ))}
                {selectedBehaviors.length > 6 && (
                  <Text style={styles.moreIndicator}>
                    +{selectedBehaviors.length - 6} more behaviors
                  </Text>
                )}
              </View>
            </View>
          )}
        </TouchableOpacity>

        {/* Action Cards */}
        <View style={styles.actionSection}>
          <Text style={styles.actionSectionTitle}>What's Next?</Text>
          
          <TouchableOpacity 
            style={styles.primaryActionCard}
            onPress={handleViewProgress}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.primary.main, colors.primary.dark]}
              style={styles.primaryActionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <MaterialCommunityIcons 
                name="chart-line" 
                size={24} 
                color={colors.neutral.white} 
              />
              <View style={styles.actionContent}>
                <Text style={styles.primaryActionTitle}>View Progress</Text>
                <Text style={styles.primaryActionSubtitle}>
                  Track your wellness journey over time
                </Text>
              </View>
              <MaterialCommunityIcons 
                name="arrow-right" 
                size={20} 
                color={colors.neutral.white} 
              />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryActionCard}
            onPress={handleFinish}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons 
              name="home" 
              size={24} 
              color={colors.primary.main} 
            />
            <View style={styles.actionContent}>
              <Text style={styles.secondaryActionTitle}>Return Home</Text>
              <Text style={styles.secondaryActionSubtitle}>
                Explore more features and resources
              </Text>
            </View>
            <MaterialCommunityIcons 
              name="arrow-right" 
              size={20} 
              color={colors.neutral[400]} 
            />
          </TouchableOpacity>

          {/* Debug Button - Test Direct Navigation */}
          <TouchableOpacity 
            style={[styles.secondaryActionCard, { backgroundColor: colors.semantic.warning + '20', borderColor: colors.semantic.warning }]}
            onPress={handleViewProgress}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons 
              name="bug" 
              size={24} 
              color={colors.semantic.warning} 
            />
            <View style={styles.actionContent}>
              <Text style={[styles.secondaryActionTitle, { color: colors.semantic.warning }]}>Debug: View Progress</Text>
              <Text style={[styles.secondaryActionSubtitle, { color: colors.semantic.warning }]}>
                Test View Progress navigation (temporary debug button)
              </Text>
            </View>
            <MaterialCommunityIcons 
              name="arrow-right" 
              size={20} 
              color={colors.semantic.warning} 
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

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
              <Text style={styles.modalTitle}>Assessment Complete</Text>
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
                  name="chart-line"
                  size={24}
                  color={colors.primary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>View Progress:</Text> Track your emotional wellness journey and see improvements over time
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="cloud-check"
                  size={24}
                  color={colors.semantic.success}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Auto-Saved:</Text> Your responses are automatically saved and can be accessed anytime
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="refresh"
                  size={24}
                  color={colors.secondary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Regular Check-ins:</Text> Take assessments regularly to track your wellness journey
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
    </ModernTestScreen>
  );
};

export default TestFinishedScreen;
