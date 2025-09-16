import { StyleSheet } from 'react-native';
import { DesignSystem } from '../../../theme/DesignSystem';

/**
 * EmotionChip Component Styles
 * 
 * This demonstrates how to organize component-specific styles
 * while leveraging the centralized design system.
 */

export const emotionChipStyles = StyleSheet.create({
  // Container styles
  chipContainer: {
    margin: DesignSystem.spacing.xs, // 6px -> use design system
  },
  
  // Base chip styles (shared between variants)
  chipBase: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: DesignSystem.spacing.md,
    paddingVertical: DesignSystem.spacing.sm + 2, // 10px custom
    borderRadius: DesignSystem.borderRadius.xl,
    minHeight: 44, // Accessibility requirement
    ...DesignSystem.shadows.sm,
  },
  
  // Selected state styles
  selectedChip: {
    // Gradient background handled by LinearGradient component
    shadowColor: DesignSystem.colors.primary.main,
    shadowOpacity: 0.3,
    elevation: 4,
  },
  
  // Unselected state styles
  unselectedChip: {
    backgroundColor: DesignSystem.colors.neutral.white,
    borderWidth: 2,
    // borderColor set dynamically based on emotion
  },
  
  // Text styles
  emoji: {
    fontSize: 18,
    marginRight: DesignSystem.spacing.xs,
  },
  
  chipText: {
    ...DesignSystem.typography.label,
    fontWeight: '600',
  },
  
  selectedText: {
    color: DesignSystem.colors.neutral.white,
  },
  
  // Hover/Press states (for web/improved mobile)
  pressed: {
    transform: [{ scale: 0.95 }],
  },
});

/**
 * Dynamic style functions
 * Use these for styles that depend on props or state
 */
export const emotionChipDynamicStyles = {
  /**
   * Get chip style with dynamic emotion color
   */
  getChipStyle: (selected: boolean, emotionColor: string) => [
    emotionChipStyles.chipBase,
    selected ? emotionChipStyles.selectedChip : emotionChipStyles.unselectedChip,
    !selected && { borderColor: emotionColor },
  ],
  
  /**
   * Get text style with dynamic color
   */
  getTextStyle: (selected: boolean, emotionColor: string) => [
    emotionChipStyles.chipText,
    selected 
      ? emotionChipStyles.selectedText 
      : { color: emotionColor },
  ],
  
  /**
   * Get gradient colors for selected state
   */
  getGradientColors: (emotionColor: string): [string, string] => [
    emotionColor,
    `${emotionColor}CC`, // Add transparency
  ],
};

/**
 * Emotion color and emoji mappings
 * Separated from styles for better organization
 */
export const emotionConfig = {
  colors: {
    happy: DesignSystem.colors.emotions.happy,
    sad: DesignSystem.colors.emotions.sad,
    angry: DesignSystem.colors.emotions.anxious, // Reusing anxious color
    anxious: DesignSystem.colors.emotions.anxious,
    excited: DesignSystem.colors.emotions.excited,
    calm: DesignSystem.colors.emotions.calm,
    confident: DesignSystem.colors.emotions.confident,
    stressed: DesignSystem.colors.emotions.stressed,
    peaceful: DesignSystem.colors.emotions.peaceful,
    // Add more as needed
  },
  
  emojis: {
    happy: '😊',
    sad: '😢',
    angry: '😠',
    anxious: '😰',
    excited: '🤩',
    frustrated: '😤',
    calm: '😌',
    overwhelmed: '😵‍💫',
    grateful: '🙏',
    lonely: '😔',
    confident: '😎',
    worried: '😟',
    content: '😊',
    stressed: '😫',
    hopeful: '🤗',
    disappointed: '😞',
    energetic: '⚡',
    tired: '😴',
    peaceful: '🕊️',
  },
  
  /**
   * Get emotion color with fallback
   */
  getEmotionColor: (emotion: string, fallback?: string): string => {
    const key = emotion.toLowerCase() as keyof typeof emotionConfig.colors;
    return emotionConfig.colors[key] || fallback || DesignSystem.colors.primary.main;
  },
  
  /**
   * Get emotion emoji with fallback
   */
  getEmotionEmoji: (emotion: string, fallback?: string): string => {
    const key = emotion.toLowerCase() as keyof typeof emotionConfig.emojis;
    return emotionConfig.emojis[key] || fallback || '😊';
  },
};
