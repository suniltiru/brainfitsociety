// Emotion Wheel Component - Flat Design with Color Coding
import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/useAppTheme';

const { width } = Dimensions.get('window');

export interface Emotion {
  id: string;
  name: string;
  category: 'positive' | 'negative' | 'neutral' | 'mixed';
  intensity: number;
  color: string;
}

interface EmotionWheelProps {
  emotions: Emotion[];
  selectedEmotions: Emotion[];
  onEmotionSelect: (emotion: Emotion) => void;
  maxSelections?: number;
  showSearch?: boolean;
  showSort?: boolean;
  onSearch?: (query: string) => void;
  onSort?: () => void;
}

// Predefined emotion categories with colors
const emotionCategories = {
  positive: {
    color: '#10B981', // Emerald-500
    backgroundColor: '#D1FAE5', // Emerald-100
    name: 'Positive'
  },
  negative: {
    color: '#EF4444', // Red-500
    backgroundColor: '#FEE2E2', // Red-100
    name: 'Negative'
  },
  neutral: {
    color: '#6B7280', // Gray-500
    backgroundColor: '#F3F4F6', // Gray-100
    name: 'Neutral'
  },
  mixed: {
    color: '#8B5CF6', // Violet-500
    backgroundColor: '#EDE9FE', // Violet-100
    name: 'Mixed'
  }
};

export const EmotionWheel: React.FC<EmotionWheelProps> = ({
  emotions,
  selectedEmotions,
  onEmotionSelect,
  maxSelections = 5,
  showSearch = true,
  showSort = true,
  onSearch,
  onSort,
}) => {
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();
  
  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.neutral.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    title: {
      ...typography.body1,
      color: colors.neutral[900],
      fontWeight: '600',
    },
    controls: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    emotionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: spacing.md,
      backgroundColor: colors.neutral[100],
    },
    categorySection: {
      marginBottom: spacing.lg,
    },
    categoryHeader: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.neutral[50],
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    categoryTitle: {
      ...typography.caption,
      color: colors.neutral[600],
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    categoryGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: spacing.md,
    },
    emotionCard: {
      width: (width - spacing.lg * 3) / 2,
      margin: spacing.xs,
      padding: spacing.md,
      borderRadius: 12,
      borderWidth: 2,
      backgroundColor: colors.neutral.white,
      minHeight: 80,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    selectedCard: {
      transform: [{ scale: 0.98 }],
    },
    selectionIndicator: {
      position: 'absolute',
      top: 8,
      right: 8,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: colors.semantic.success,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emotionName: {
      ...typography.body2,
      textAlign: 'center',
      marginTop: spacing.xs,
      fontWeight: '500',
    },
    intensityBadge: {
      position: 'absolute',
      top: 8,
      left: 8,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 8,
      backgroundColor: 'rgba(0,0,0,0.1)',
    },
    intensityText: {
      ...typography.caption,
      color: colors.neutral.white,
      fontSize: 10,
      fontWeight: '600',
    },
    headerTitle: {
      ...typography.body1,
      color: colors.neutral[900],
      fontWeight: '600',
    },
    headerActions: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    headerButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.neutral[100],
      justifyContent: 'center',
      alignItems: 'center',
    },
    selectionCounter: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.neutral[50],
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    selectionCounterText: {
      ...typography.caption,
      color: colors.neutral[600],
      marginBottom: spacing.sm,
    },
    selectedEmotions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.xs,
    },
    selectedEmotionTag: {
      backgroundColor: colors.primary.main,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 12,
      flexDirection: 'row',
      alignItems: 'center',
    },
    selectedEmotionTagText: {
      ...typography.caption,
      color: colors.neutral.white,
      fontWeight: '500',
    },
    scrollView: {
      flex: 1,
    },
    selectedDot: {
      backgroundColor: colors.semantic.success,
    },
    unselectedDot: {
      backgroundColor: colors.neutral[300],
    },
    categoryIndicator: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginRight: spacing.sm,
    },
    categoryText: {
      ...typography.body2,
      color: colors.neutral[700],
      fontWeight: '500',
    },
    categoryDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: spacing.xs,
    },
    categoryCount: {
      ...typography.caption,
      color: colors.neutral[500],
    },
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'category'>('category');

  // Filter and sort emotions
  const filteredEmotions = emotions.filter(emotion =>
    emotion.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedEmotions = [...filteredEmotions].sort((a, b) => {
    if (sortBy === 'category') {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.name.localeCompare(b.name);
    }
    return a.name.localeCompare(b.name);
  });

  const handleEmotionPress = useCallback((emotion: Emotion) => {
    onEmotionSelect(emotion);
  }, [onEmotionSelect]);

  const isSelected = (emotion: Emotion) => {
    return selectedEmotions.some(e => e.id === emotion.id);
  };

  const canSelect = () => {
    return selectedEmotions.length < maxSelections;
  };

  const renderEmotionCard = (emotion: Emotion) => {
    const selected = isSelected(emotion);
    const categoryInfo = emotionCategories[emotion.category];
    const disabled = !selected && !canSelect();

    return (
      <TouchableOpacity
        key={emotion.id}
        style={[
          styles.emotionCard,
          {
            backgroundColor: selected 
              ? categoryInfo.backgroundColor 
              : colors.neutral.white,
            borderColor: selected 
              ? categoryInfo.color 
              : colors.neutral[200],
            opacity: disabled ? 0.4 : 1,
          }
        ]}
        onPress={() => !disabled && handleEmotionPress(emotion)}
        disabled={disabled}
      >
        {/* Selection indicator */}
        <View style={styles.selectionIndicator}>
          {selected ? (
            <View style={[
              styles.selectedDot,
              { backgroundColor: categoryInfo.color }
            ]}>
              <MaterialCommunityIcons
                name="check"
                size={12}
                color={colors.neutral.white}
              />
            </View>
          ) : (
            <View style={[
              styles.unselectedDot,
              { borderColor: colors.neutral[300] }
            ]} />
          )}
        </View>

        {/* Emotion name */}
        <Text style={[
          styles.emotionName,
          {
            color: selected 
              ? categoryInfo.color 
              : colors.neutral[700],
            fontWeight: selected ? '600' : '500'
          }
        ]}>
          {emotion.name}
        </Text>

        {/* Category indicator */}
        <View style={[
          styles.categoryIndicator,
          { backgroundColor: categoryInfo.color }
        ]}>
          <Text style={styles.categoryText}>
            {categoryInfo.name.charAt(0)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderCategorySection = (category: string) => {
    const categoryEmotions = sortedEmotions.filter(e => e.category === category);
    if (categoryEmotions.length === 0) return null;

    const categoryInfo = emotionCategories[category as keyof typeof emotionCategories];

    return (
      <View key={category} style={styles.categorySection}>
        <View style={styles.categoryHeader}>
          <View style={[
            styles.categoryDot,
            { backgroundColor: categoryInfo.color }
          ]} />
          <Text style={styles.categoryTitle}>{categoryInfo.name}</Text>
          <Text style={styles.categoryCount}>
            ({categoryEmotions.length})
          </Text>
        </View>
        <View style={styles.emotionsGrid}>
          {categoryEmotions.map(renderEmotionCard)}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header with search/sort */}
      {(showSearch || showSort) && (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Select emotions</Text>
          <View style={styles.headerActions}>
            {showSearch && (
              <TouchableOpacity
                style={styles.headerButton}
                onPress={() => onSearch?.('')}
              >
                <MaterialCommunityIcons
                  name="magnify"
                  size={20}
                  color={colors.neutral[600]}
                />
              </TouchableOpacity>
            )}
            {showSort && (
              <TouchableOpacity
                style={styles.headerButton}
                onPress={() => {
                  setSortBy(prev => prev === 'name' ? 'category' : 'name');
                  onSort?.();
                }}
              >
                <MaterialCommunityIcons
                  name={sortBy === 'name' ? 'sort-alphabetical-ascending' : 'sort-variant'}
                  size={20}
                  color={colors.neutral[600]}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* Selection counter */}
      <View style={styles.selectionCounter}>
        <Text style={styles.selectionCounterText}>
          {selectedEmotions.length} of {maxSelections} selected
        </Text>
        {selectedEmotions.length > 0 && (
          <View style={styles.selectedEmotions}>
            {selectedEmotions.map((emotion, index) => (
              <View
                key={emotion.id}
                style={[
                  styles.selectedEmotionTag,
                  { backgroundColor: emotionCategories[emotion.category].backgroundColor }
                ]}
              >
                <Text style={[
                  styles.selectedEmotionTagText,
                  { color: emotionCategories[emotion.category].color }
                ]}>
                  {emotion.name}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Emotions wheel */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {sortBy === 'category' ? (
          <>
            {renderCategorySection('positive')}
            {renderCategorySection('neutral')}
            {renderCategorySection('negative')}
            {renderCategorySection('mixed')}
          </>
        ) : (
          <View style={styles.emotionsGrid}>
            {sortedEmotions.map(renderEmotionCard)}
          </View>
        )}
      </ScrollView>
    </View>
  );
};


export default EmotionWheel;
