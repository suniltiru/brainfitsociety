// Selected Emotions Screen - Drag to Reorder Priority
import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useAppTheme } from '../../theme/useAppTheme';
import AppHeader from '../../components/layout/AppHeader';
import ModernTestScreen from '../../components/layout/ModernTestScreen';
import { EMOTIONS_DATA } from '../../components/UI/FeelingsWheel/emotionsData';
import type { RootStackParamList } from '../../types';

interface SelectedEmotion {
  id: string;
  name: string;
  color: string;
  category: string;
  intensity?: 'low' | 'medium' | 'high';
}

interface RouteParams {
  selectedEmotions: string[];
}

const TestStep1SelectedEmotionsScreen: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();
  const { selectedEmotions: selectedEmotionIds = [] } = (route.params as RouteParams) || {};
  const insets = useSafeAreaInsets();
  
  // Confirmation modal state removed - direct navigation for better UX
  const [showHelpModal, setShowHelpModal] = useState(false);
  const scrollRef = useRef<any>(null);
  
  // Scroll to top when screen mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollToIndex({ index: 0, animated: false });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Convert emotion IDs to full emotion objects
  const getEmotionDetails = useCallback((emotionId: string): SelectedEmotion => {
    // Check if it's a primary emotion
    const primaryEmotion = EMOTIONS_DATA.find(pe => pe.id === emotionId);
    if (primaryEmotion) {
      return {
        id: primaryEmotion.id,
        name: primaryEmotion.name,
        color: primaryEmotion.color,
        category: 'Primary',
      };
    }
    
    // Check sub-emotions
    for (const primaryEmotion of EMOTIONS_DATA) {
      const subEmotion = primaryEmotion.subEmotions.find(se => se.id === emotionId);
      if (subEmotion) {
        return {
          id: subEmotion.id,
          name: subEmotion.name,
          color: primaryEmotion.color,
          category: primaryEmotion.name,
          intensity: subEmotion.intensity,
        };
      }
    }
    
    // Fallback
    return {
      id: emotionId,
      name: emotionId,
      color: colors.neutral[500],
      category: 'Unknown',
    };
  }, []);

  const [selectedEmotions, setSelectedEmotions] = useState<SelectedEmotion[]>(
    selectedEmotionIds.map(getEmotionDetails)
  );

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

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

  const handleNext = useCallback(() => {
    navigation.navigate('TestStep2Questions');
  }, [navigation]);

  // Handle drag-and-drop reordering
  const handleDragEnd = useCallback(({ data }: { data: SelectedEmotion[] }) => {
    setSelectedEmotions(data);
  }, []);

  // Modern swipe handlers
  const handleSwipeLeft = useCallback(() => {
    // Go back to previous screen
    navigation.goBack();
  }, [navigation]);

  const handleSwipeRight = useCallback(() => {
    // Continue to next step
    handleNext();
  }, [handleNext]);

  const handleModernNext = useCallback(() => {
    // Show confirmation or continue directly
    handleNext();
  }, [handleNext]);

  // Render draggable emotion item
  const renderDraggableEmotionItem = useCallback(({ item, drag, isActive, getIndex }: RenderItemParams<SelectedEmotion>) => {
    // Ensure proper index calculation
    const currentIndex = getIndex();
    const priority = currentIndex !== undefined ? currentIndex + 1 : 1;
    
    return (
      <ScaleDecorator>
        <TouchableOpacity
          style={[
            styles.emotionItem,
            { borderLeftColor: item.color },
            isActive && styles.emotionItemActive
          ]}
          onLongPress={drag}
          disabled={isActive}
        >
          <View style={styles.emotionItemContent}>
            <View style={[styles.priorityBadge, { backgroundColor: item.color }]}>
              <Text style={styles.priorityText}>{priority}</Text>
            </View>
            
            <View style={styles.emotionInfo}>
              <Text style={styles.emotionName}>{item.name}</Text>
              <View style={styles.emotionMeta}>
                <Text style={styles.categoryText}>{item.category}</Text>
                {item.intensity && (
                  <View style={[
                    styles.intensityBadge,
                    { backgroundColor: item.color }
                  ]}>
                    <Text style={styles.intensityText}>
                      {item.intensity.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                )}
              </View>
            </View>
            
            <View style={styles.dragHandle}>
              <MaterialCommunityIcons
                name="drag-horizontal"
                size={24}
                color={isActive ? colors.primary.main : colors.neutral[400]}
              />
            </View>
          </View>
        </TouchableOpacity>
      </ScaleDecorator>
    );
  }, []);

  // Help content for modern UI
  const helpContent = (
    <View>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' }}>
        Emotion Priority Guide
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        Drag and drop to reorder your selected emotions by priority.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666', marginBottom: 8 }}>
        The emotion at the top is your highest priority.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: '#666' }}>
        This helps create a personalized wellness plan for you.
      </Text>
    </View>
  );

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <ModernTestScreen
      title="Priority Order"
      step={2}
      totalSteps={5}
      onBack={handleBack}
      onNext={handleModernNext}
      nextLabel="Continue"
      backLabel="Back"
      onInfo={handleHome}
      helpContent={helpContent}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
    >
    <GestureHandlerRootView style={styles.container}>
      {/* Draggable Reorderable List */}
      <View style={styles.listContainer}>
        <DraggableFlatList
          ref={scrollRef}
          data={selectedEmotions}
          onDragEnd={handleDragEnd}
          keyExtractor={(item) => item.id}
          renderItem={renderDraggableEmotionItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          key={selectedEmotions.map(e => e.id).join('-')} // Force re-render when order changes
        />
      </View>

      {/* Bottom actions removed - using ModernTestScreen controls only */}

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
              <Text style={styles.modalTitle}>How to Prioritize</Text>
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
                  name="drag-horizontal"
                  size={24}
                  color={colors.primary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Hold and drag</Text> emotions to reorder them
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="numeric-1-circle"
                  size={24}
                  color={colors.primary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Top position</Text> = most important to you right now
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="heart"
                  size={24}
                  color={colors.semantic.error}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  Think about which emotion <Text style={styles.helpTextBold}>affects you most</Text> at this moment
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
    </GestureHandlerRootView>
    </ModernTestScreen>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.white, // Changed from neutral[50] to match Step 1
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
    height: 56, // Compact height
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    minWidth: 60, // Set minimum width
  },
  backButtonText: {
    ...typography.body2,
    color: colors.primary.main,
    marginLeft: 4,
    fontWeight: '500',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.xs, // Add some padding
  },
  infoButton: {
    padding: spacing.xs,
    borderRadius: 20,
    minWidth: 40, // Set minimum width
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.h5, // Smaller font size
    color: colors.neutral[900],
    fontWeight: '600',
    textAlign: 'center',
  },

  // Progress
  progressContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.neutral[50],
  },
  progressBackground: {
    height: 4,
    backgroundColor: colors.neutral[200],
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.main,
    borderRadius: 2,
  },
  progressText: {
    ...typography.caption,
    color: colors.neutral[500],
    textAlign: 'center',
    fontSize: 12,
  },

  // List
  listContainer: {
    flex: 1,
    paddingTop: spacing.xl, // Increased from spacing.sm to provide more space between header and content
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm, // Reduced from xl to sm
  },
  
  // Emotion Item
  emotionItem: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg, // Use theme border radius
    marginBottom: spacing.md, // Increased spacing between items
    elevation: 3, // Slightly more elevation
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12, // Slightly more shadow
    shadowRadius: 6,
    borderLeftWidth: 4,
    borderWidth: 1, // Add subtle border all around
    borderColor: colors.neutral[100],
  },
  emotionItemActive: {
    elevation: 8,
    shadowOpacity: 0.2,
    transform: [{ scale: 1.02 }],
  },
  emotionItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  priorityBadge: {
    width: 36, // Increased size to match header buttons
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary.main, // Will be overridden by emotion color
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    ...shadows.sm, // Add subtle shadow
  },
  priorityText: {
    ...typography.h6,
    color: colors.neutral.white,
    fontWeight: '700',
  },
  emotionInfo: {
    flex: 1,
  },
  emotionName: {
    ...typography.h6,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: 4,
  },
  emotionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryText: {
    ...typography.caption,
    color: colors.neutral[600],
  },
  intensityBadge: {
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
  },
  intensityText: {
    color: colors.neutral.white,
    ...typography.caption,
    fontSize: 10,
    fontWeight: '700',
  },
  
  // Drag handle for reordering
  dragHandle: {
    marginLeft: spacing.md,
    padding: spacing.xs,
  },

  // Bottom Actions
  bottomActions: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral.white,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
  },
  nextButton: {
    borderRadius: 12,
    elevation: 0,
  },
  buttonContent: {
    height: 48,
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
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
});

export default TestStep1SelectedEmotionsScreen;
