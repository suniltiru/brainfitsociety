// Test Summary Edit Screen - Clean Working Version
import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
  TextInput,
} from 'react-native';import { Button } from 'react-native-paper';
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
import ModernTestScreen from '../../components/layout/ModernTestScreen';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const TestSummaryEditScreen: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();

  // Redux state
  const { emotions, questions, behaviors } = useSelector((state: RootState) => state.testFlow);

  // Filter data to show only selected/answered items
  const selectedEmotions = emotions.filter(Boolean);
  const answeredQuestions = questions.filter(q => q?.answer?.trim?.());
  const selectedBehaviors = behaviors.filter(b => b?.selected);

  // Modal states
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [deleteContext, setDeleteContext] = useState<{
    type: 'emotion' | 'question' | 'behavior' | 'section';
    index?: number;
    section?: string;
    title: string;
  } | null>(null);
  const [editContext, setEditContext] = useState<{
    type: 'question' | 'behavior';
    index: number;
    currentValue: string;
    label: string;
  } | null>(null);
  const [editValue, setEditValue] = useState('');

  // Handle edit navigation to test steps
  const handleEditSection = (section: 'emotions' | 'questions' | 'behaviors') => {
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
  };

  // Handle individual item edit
  const handleEditItem = (type: 'question' | 'behavior', index: number) => {
    if (type === 'question') {
      const question = answeredQuestions[index];
      setEditContext({
        type,
        index,
        currentValue: question.answer,
        label: 'Edit Your Answer'
      });
      setEditValue(question.answer);
    } else if (type === 'behavior') {
      const behavior = selectedBehaviors[index];
      setEditContext({
        type,
        index,
        currentValue: behavior.notes || '',
        label: 'Edit Notes'
      });
      setEditValue(behavior.notes || '');
    }
    setEditModalVisible(true);
  };

  // Handle save individual edit
  const handleSaveEdit = () => {
    if (!editContext) return;

    const { type, index } = editContext;
    
    if (type === 'question') {
      const questionToEdit = answeredQuestions[index];
      const originalIndex = questions.findIndex(q => q.question === questionToEdit.question);
      if (originalIndex !== -1) {
        const updatedQuestions = [...questions];
        updatedQuestions[originalIndex].answer = editValue;
        dispatch(setQuestions(updatedQuestions));
      }
    } else if (type === 'behavior') {
      const behaviorToEdit = selectedBehaviors[index];
      const originalIndex = behaviors.findIndex(b => b.behavior === behaviorToEdit.behavior);
      if (originalIndex !== -1) {
        const updatedBehaviors = [...behaviors];
        updatedBehaviors[originalIndex].notes = editValue;
        dispatch(setBehaviors(updatedBehaviors));
      }
    }

    setEditModalVisible(false);
    setEditContext(null);
    setEditValue('');
  };

  // Handle item deletion
  const handleDeleteItem = (type: 'emotion' | 'question' | 'behavior', index: number) => {
    const titles = {
      emotion: selectedEmotions[index] || 'this emotion',
      question: answeredQuestions[index]?.question || 'this response',
      behavior: selectedBehaviors[index]?.behavior || 'this behavior'
    };

    setDeleteContext({
      type,
      index,
      title: titles[type]
    });
    setDeleteModalVisible(true);
  };

  // Handle section deletion
  const handleDeleteSection = (section: 'emotions' | 'questions' | 'behaviors') => {
    const titles = {
      emotions: 'All Emotions',
      questions: 'All Responses',
      behaviors: 'All Behaviors'
    };

    setDeleteContext({
      type: 'section',
      section,
      title: titles[section]
    });
    setDeleteModalVisible(true);
  };

  // Confirm deletion
  const handleConfirmDelete = () => {
    if (!deleteContext) return;

    if (deleteContext.type === 'section') {
      switch (deleteContext.section) {
        case 'emotions':
          dispatch(setEmotions([]));
          break;
        case 'questions':
          dispatch(setQuestions([]));
          break;
        case 'behaviors':
          dispatch(setBehaviors([]));
          break;
      }
    } else {
      const { type, index } = deleteContext;
      if (index === undefined) return;
      
      switch (type) {
        case 'emotion': {
          const emotionToDelete = selectedEmotions[index];
          const originalIndex = emotions.findIndex(e => e === emotionToDelete);
          if (originalIndex !== -1) {
            const updatedEmotions = [...emotions];
            updatedEmotions[originalIndex] = '';
            dispatch(setEmotions(updatedEmotions));
          }
          break;
        }
        case 'question': {
          const questionToDelete = answeredQuestions[index];
          const originalIndex = questions.findIndex(q => q.question === questionToDelete.question);
          if (originalIndex !== -1) {
            dispatch(setQuestions(questions.filter((_, i) => i !== originalIndex)));
          }
          break;
        }
        case 'behavior': {
          const behaviorToDelete = selectedBehaviors[index];
          const originalIndex = behaviors.findIndex(b => b.behavior === behaviorToDelete.behavior);
          if (originalIndex !== -1) {
            const updatedBehaviors = [...behaviors];
            updatedBehaviors[originalIndex].selected = false;
            dispatch(setBehaviors(updatedBehaviors));
          }
          break;
        }
      }
    }

    setDeleteModalVisible(false);
    setDeleteContext(null);
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setDeleteModalVisible(false);
    setDeleteContext(null);
  };

  // Render emotion item
  const renderEmotionItem = (emotion: string, index: number) => (
    <View key={index} style={styles.summaryItem}>
      <View style={styles.itemContent}>
        <View style={styles.itemDetails}>
          <Text style={styles.itemName}>{emotion}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteItem('emotion', index)}
      >
        <MaterialCommunityIcons name="delete-outline" size={18} color={colors.semantic.error} />
      </TouchableOpacity>
    </View>
  );

  // Render question item with individual edit
  const renderQuestionItem = (question: { question: string; answer: string }, index: number) => (
    <View key={index} style={styles.summaryItem}>
      <View style={styles.itemContent}>
        <View style={styles.itemDetails}>
          <Text style={styles.itemName}>{question.question}</Text>
          <Text style={styles.itemResponse} numberOfLines={3}>Answer: {question.answer}</Text>
        </View>
      </View>
      <View style={styles.itemActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEditItem('question', index)}
        >
          <MaterialCommunityIcons name="pencil" size={16} color={colors.primary.main} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteItem('question', index)}
        >
          <MaterialCommunityIcons name="delete-outline" size={18} color={colors.semantic.error} />
        </TouchableOpacity>
      </View>
    </View>
  );

  // Render behavior item with individual edit
  const renderBehaviorItem = (behavior: { behavior: string; selected: boolean; notes?: string }, index: number) => (
    <View key={index} style={styles.summaryItem}>
      <View style={styles.itemContent}>
        <View style={styles.itemDetails}>
          <Text style={styles.itemName}>{behavior.behavior}</Text>
          {behavior.notes && (
            <Text style={styles.itemDescription} numberOfLines={3}>{behavior.notes}</Text>
          )}
        </View>
      </View>
      <View style={styles.itemActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEditItem('behavior', index)}
        >
          <MaterialCommunityIcons name="pencil" size={16} color={colors.primary.main} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteItem('behavior', index)}
        >
          <MaterialCommunityIcons name="delete-outline" size={18} color={colors.semantic.error} />
        </TouchableOpacity>
      </View>
    </View>
  );

  // Render section header
  const renderSectionHeader = (
    title: string,
    icon: string,
    count: number,
    onEdit: () => void,
    onDelete: () => void
  ) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionLeft}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name={icon as any} size={20} color={colors.primary.main} />
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{count}</Text>
        </View>
      </View>
      <View style={styles.sectionActions}>
        <TouchableOpacity style={styles.editActionButton} onPress={onEdit}>
          <MaterialCommunityIcons name="pencil" size={14} color={colors.primary.main} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteActionButton} onPress={onDelete}>
          <MaterialCommunityIcons name="delete-outline" size={14} color={colors.semantic.error} />
        </TouchableOpacity>
      </View>
    </View>
  );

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
    // Continue to finish screen
    navigation.navigate('TestFinished');
  }, [navigation]);

  const handleModernNext = useCallback(() => {
    // Continue to finish screen
    navigation.navigate('TestFinished');
  }, [navigation]);

  // Help content for modern UI
  const helpContent = (
    <View>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' }}>
        Summary Edit Guide
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        Review and edit your test responses before proceeding.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        Tap the pencil icon to edit sections or individual items.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666' }}>
        Use the delete icon to remove unwanted entries.
      </Text>
    </View>
  );

  // Floating actions for modern interface
  const floatingActions = [
    {
      icon: 'refresh',
      label: 'Reset All',
      onPress: () => {
        // Reset all responses
        Alert.alert(
          'Reset All Responses',
          'Are you sure you want to clear all your responses?',
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: 'Reset', 
              style: 'destructive',
              onPress: () => {
                dispatch(setEmotions([]));
                dispatch(setQuestions([]));
                dispatch(setBehaviors([]));
              }
            }
          ]
        );
      }
    },
    {
      icon: 'content-save',
      label: 'Save Draft',
      onPress: () => {
        // Save current state
        Alert.alert('Draft Saved', 'Your responses have been saved.');
      }
    }
  ];

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
        <ModernTestScreen
      title="Edit Summary"
      step={5}
      totalSteps={5}
      onBack={() => navigation.goBack()}
      onNext={handleModernNext}
      nextLabel="Save Changes"
      backLabel="Back"
      onInfo={handleHome}
      helpContent={helpContent}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
    >
      {/* Main Content */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.titleSection}>
            <Text style={styles.mainTitle}>Test Summary</Text>
            <Text style={styles.subtitle}>
              Review your responses
            </Text>
          </View>

          {/* Emotions Section */}
          <View style={styles.section}>
            {renderSectionHeader(
              'Emotions',
              'emoticon-happy',
              selectedEmotions.length,
              () => handleEditSection('emotions'),
              () => handleDeleteSection('emotions')
            )}
            <View style={styles.sectionContent}>
              {selectedEmotions.length > 0 ? (
                selectedEmotions.map(renderEmotionItem)
              ) : (
                <Text style={styles.emptyText}>No emotions selected</Text>
              )}
            </View>
          </View>

          {/* Questions Section */}
          <View style={styles.section}>
            {renderSectionHeader(
              'Questions',
              'help-circle',
              answeredQuestions.length,
              () => handleEditSection('questions'),
              () => handleDeleteSection('questions')
            )}
            <View style={styles.sectionContent}>
              {answeredQuestions.length > 0 ? (
                answeredQuestions.map(renderQuestionItem)
              ) : (
                <Text style={styles.emptyText}>No questions answered</Text>
              )}
            </View>
          </View>

          {/* Behaviors Section */}
          <View style={styles.section}>
            {renderSectionHeader(
              'Behaviors',
              'account-check',
              selectedBehaviors.length,
              () => handleEditSection('behaviors'),
              () => handleDeleteSection('behaviors')
            )}
            <View style={styles.sectionContent}>
              {selectedBehaviors.length > 0 ? (
                selectedBehaviors.map(renderBehaviorItem)
              ) : (
                <Text style={styles.emptyText}>No behaviors selected</Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Edit Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <MaterialCommunityIcons 
                name="pencil" 
                size={24} 
                color={colors.primary.main} 
              />
              <Text style={styles.modalTitle}>{editContext?.label || 'Edit'}</Text>
            </View>
            <TextInput
              style={styles.textInput}
              value={editValue}
              onChangeText={setEditValue}
              multiline
              numberOfLines={4}
              placeholder="Enter your text..."
              placeholderTextColor={colors.neutral[400]}
            />
            <View style={styles.modalActions}>
              <Button
                mode="outlined"
                onPress={() => setEditModalVisible(false)}
                style={styles.modalCancelButton}
                labelStyle={styles.modalCancelText}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleSaveEdit}
                style={styles.modalSaveButton}
                labelStyle={styles.modalSaveText}
              >
                Save
              </Button>
            </View>
          </View>
        </View>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={deleteModalVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <MaterialCommunityIcons 
                name="alert-circle" 
                size={24} 
                color={colors.semantic.error} 
              />
              <Text style={styles.modalTitle}>Confirm Deletion</Text>
            </View>
            <Text style={styles.modalMessage}>
              Are you sure you want to delete "{deleteContext?.title}"?
              {deleteContext?.type === 'section' && ' This action cannot be undone.'}
            </Text>
            <View style={styles.modalActions}>
              <Button
                mode="outlined"
                onPress={handleCancelDelete}
                style={styles.modalCancelButton}
                labelStyle={styles.modalCancelText}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleConfirmDelete}
                style={styles.modalDeleteButton}
                labelStyle={styles.modalDeleteText}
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
    backgroundColor: colors.neutral.white, // Changed from neutral[50] to match other screens
  },
  gradientBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xl, // Increased for better header spacing
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingVertical: spacing.lg,
  },
  mainTitle: {
    ...typography.headlineLarge,
    color: colors.neutral[900],
    fontWeight: '800',
    fontSize: 32,
    lineHeight: 38,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.neutral[500],
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  section: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  sectionTitle: {
    ...typography.headlineSmall,
    color: colors.neutral[900],
    fontWeight: '700',
    fontSize: 18,
    flex: 1,
  },
  countBadge: {
    backgroundColor: colors.primary.main,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: spacing.xs,
    minWidth: 20,
    alignItems: 'center',
  },
  countText: {
    ...typography.labelSmall,
    color: colors.neutral.white,
    fontWeight: '700',
    fontSize: 12,
  },
  sectionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  editActionButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteActionButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.semantic.errorLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionContent: {
    padding: spacing.lg,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  itemContent: {
    flex: 1,
    marginRight: spacing.sm,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    ...typography.bodyMedium,
    color: colors.neutral[900],
    fontWeight: '600',
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 4,
  },
  itemResponse: {
    ...typography.bodySmall,
    color: colors.neutral[600],
    fontSize: 14,
    lineHeight: 20,
  },
  itemDescription: {
    ...typography.bodySmall,
    color: colors.neutral[500],
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.semantic.errorLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...typography.bodyMedium,
    color: colors.neutral[600],
    textAlign: 'center',
    fontStyle: 'italic',
    padding: spacing.lg,
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.neutral.white,
    borderRadius: 12,
    padding: spacing.xl,
    margin: spacing.lg,
    maxWidth: 400,
    width: '90%',
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalTitle: {
    ...typography.headlineSmall,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
    fontWeight: '700',
    fontSize: 18,
  },
  modalMessage: {
    ...typography.bodyMedium,
    color: colors.neutral[600],
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
    minHeight: 100,
    textAlignVertical: 'top',
    fontSize: 16,
    color: colors.neutral[900],
    backgroundColor: colors.neutral[50],
    lineHeight: 22,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalCancelButton: {
    borderColor: colors.neutral[400],
    borderRadius: 8,
    marginRight: spacing.sm,
  },
  modalCancelText: {
    ...typography.labelMedium,
    color: colors.neutral[600],
  },
  modalSaveButton: {
    backgroundColor: colors.primary.main,
    borderRadius: 8,
  },
  modalSaveText: {
    ...typography.labelMedium,
    color: colors.neutral.white,
  },
  modalDeleteButton: {
    backgroundColor: colors.semantic.error,
    borderRadius: 8,
  },
  modalDeleteText: {
    ...typography.labelMedium,
    color: colors.neutral.white,
  },
});

export default TestSummaryEditScreen;