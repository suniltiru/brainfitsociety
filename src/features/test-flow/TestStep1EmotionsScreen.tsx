// Enhanced Test Step 1 - Emotions Selection Screen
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

interface Emotion {
  id: string;
  name: string;
  emoji: string;
  category: 'positive' | 'negative' | 'neutral';
  intensity: number;
}

const emotions = [
  { id: '1', name: 'Happy', emoji: '😊', category: 'positive' as const },
  { id: '2', name: 'Excited', emoji: '🤩', category: 'positive' as const },
  { id: '3', name: 'Calm', emoji: '😌', category: 'positive' as const },
  { id: '4', name: 'Grateful', emoji: '🙏', category: 'positive' as const },
  { id: '5', name: 'Confident', emoji: '😎', category: 'positive' as const },
  { id: '6', name: 'Anxious', emoji: '😰', category: 'negative' as const },
  { id: '7', name: 'Sad', emoji: '😢', category: 'negative' as const },
  { id: '8', name: 'Frustrated', emoji: '😤', category: 'negative' as const },
  { id: '9', name: 'Stressed', emoji: '😵', category: 'negative' as const },
  { id: '10', name: 'Angry', emoji: '😠', category: 'negative' as const },
  { id: '11', name: 'Confused', emoji: '😕', category: 'neutral' as const },
  { id: '12', name: 'Tired', emoji: '😴', category: 'neutral' as const },
];

const TestStep1EmotionsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [selectedEmotions, setSelectedEmotions] = useState<Emotion[]>([]);

  const handleEmotionSelect = useCallback((emotion: typeof emotions[0]) => {
    setSelectedEmotions(prev => {
      const exists = prev.find(e => e.id === emotion.id);
      if (exists) {
        return prev.filter(e => e.id !== emotion.id);
      } else if (prev.length < 5) {
        return [...prev, { ...emotion, intensity: 3 }];
      }
      return prev;
    });
  }, []);

  const handleNext = useCallback(() => {
    // Store selected emotions in context/state management
    console.log('Selected emotions:', selectedEmotions);
    navigation.navigate('TestStep2Questions');
  }, [selectedEmotions, navigation]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'positive':
        return Colors.secondary.main;
      case 'negative':
        return Colors.semantic.error;
      case 'neutral':
        return Colors.neutral[500];
      default:
        return Colors.neutral[400];
    }
  };

  const isSelected = (emotionId: string) => {
    return selectedEmotions.some(e => e.id === emotionId);
  };

  const renderEmotion = (emotion: typeof emotions[0]) => {
    const selected = isSelected(emotion.id);
    const categoryColor = getCategoryColor(emotion.category);

    return (
      <TouchableOpacity
        key={emotion.id}
        style={[
          styles.emotionCard,
          selected && styles.emotionCardSelected,
          { borderColor: selected ? categoryColor : Colors.neutral[200] }
        ]}
        onPress={() => handleEmotionSelect(emotion)}
      >
        <Text style={styles.emotionEmoji}>{emotion.emoji}</Text>
        <Text style={[
          styles.emotionName,
          { color: selected ? categoryColor : Colors.neutral[700] }
        ]}>
          {emotion.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary.main, Colors.primary.light]}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.stepText}>Step 1 of 4</Text>
            <Text style={styles.headerTitle}>How are you feeling?</Text>
            <Text style={styles.headerSubtitle}>
              Select up to 5 emotions that describe how you feel today
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <View style={[styles.progressFill, { width: '25%' }]} />
          </View>
          <Text style={styles.progressText}>25% Complete</Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Selected Emotions Count */}
        {selectedEmotions.length > 0 && (
          <View style={styles.selectedCount}>
            <Text style={styles.selectedCountText}>
              {selectedEmotions.length} of 5 emotions selected
            </Text>
          </View>
        )}

        {/* Emotions Grid */}
        <View style={styles.emotionsGrid}>
          {emotions.map(renderEmotion)}
        </View>

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>💡 Tips</Text>
          <Text style={styles.instructionsText}>
            • Choose emotions that best represent your current state{'\n'}
            • It's okay to feel multiple emotions at once{'\n'}
            • Be honest with yourself for better insights
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <Button
          mode="contained"
          onPress={handleNext}
          disabled={selectedEmotions.length === 0}
          style={styles.nextButton}
          contentStyle={styles.buttonContent}
          buttonColor={Colors.primary.main}
          textColor={Colors.neutral.white}
        >
          Continue ({selectedEmotions.length}/5)
        </Button>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  headerGradient: {
    paddingBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.lg,
    paddingTop: Spacing.md,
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
  stepText: {
    ...Typography.caption,
    color: Colors.neutral.white,
    opacity: 0.9,
    marginBottom: Spacing.xs,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.neutral.white,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  headerSubtitle: {
    ...Typography.body1,
    color: Colors.neutral.white,
    opacity: 0.9,
    lineHeight: 22,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  progressBackground: {
    height: 6,
    backgroundColor: Colors.neutral.white + '20',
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
    opacity: 0.8,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  selectedCount: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    alignItems: 'center',
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedCountText: {
    ...Typography.body2,
    color: Colors.primary.main,
    fontWeight: '600',
  },
  emotionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  emotionCard: {
    width: (width - Spacing.lg * 2 - Spacing.md * 2) / 3,
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    padding: Spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  emotionCardSelected: {
    backgroundColor: Colors.neutral[50],
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  emotionEmoji: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  emotionName: {
    ...Typography.body2,
    fontWeight: '600',
    textAlign: 'center',
  },
  instructionsCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    padding: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  instructionsTitle: {
    ...Typography.body1,
    fontWeight: '700',
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  instructionsText: {
    ...Typography.body2,
    color: Colors.neutral[600],
    lineHeight: 20,
  },
  bottomActions: {
    padding: Spacing.lg,
    backgroundColor: Colors.neutral.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
  },
  nextButton: {
    borderRadius: 12,
    elevation: 0,
  },
  buttonContent: {
    height: 48,
  },
});

export default TestStep1EmotionsScreen;
