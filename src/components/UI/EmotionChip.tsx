import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme/useAppTheme';

interface EmotionChipProps {
  emotion: string;
  selected: boolean;
  onPress: () => void;
  emoji?: string;
  color?: string;
}

export const EmotionChip: React.FC<EmotionChipProps> = ({
  emotion,
  selected,
  onPress,
  emoji,
  color,
}) => {
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();

  const getEmotionColor = (emotionName: string): string => {
    const name = emotionName.toLowerCase();
    // Emotion color mapping using theme colors
    const emotionColors: { [key: string]: string } = {
      happy: colors.semantic.success,
      sad: colors.semantic.info,
      angry: colors.semantic.error,
      anxious: colors.semantic.warning,
      excited: colors.primary.main,
      frustrated: colors.semantic.error,
      calm: colors.accent.main,
      overwhelmed: colors.semantic.warning,
      grateful: colors.semantic.success,
      lonely: colors.neutral[500],
      confident: colors.primary.main,
      worried: colors.semantic.warning,
      content: colors.semantic.success,
      stressed: colors.semantic.error,
      hopeful: colors.primary.light,
      disappointed: colors.neutral[600],
      energetic: colors.secondary.main,
      tired: colors.neutral[400],
    };
    return emotionColors[name] || color || colors.primary.main;
  };

  const getEmotionEmoji = (emotionName: string): string => {
    if (emoji) return emoji;
    
    const emojiMap: { [key: string]: string } = {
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
    };
    
    return emojiMap[emotionName.toLowerCase()] || '😊';
  };

  const emotionColor = getEmotionColor(emotion);
  const emotionEmoji = getEmotionEmoji(emotion);
  
  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    chipContainer: {
      margin: 6,
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 24, // xl border radius
      minHeight: 44,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    selectedChip: {
      borderWidth: 0,
    },
    unselectedChip: {
      backgroundColor: colors.neutral.white,
      borderWidth: 2,
    },
    emoji: {
      fontSize: 18,
      marginRight: 8,
    },
    chipText: {
      ...typography.body2,
      fontWeight: '600',
    },
    selectedText: {
      color: colors.neutral.white,
    },
  });

  if (selected) {
    return (
      <TouchableOpacity onPress={onPress} style={styles.chipContainer} activeOpacity={0.8}>
        <LinearGradient
          colors={[emotionColor, `${emotionColor}CC`]}
          style={[styles.chip, styles.selectedChip]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.emoji}>{emotionEmoji}</Text>
          <Text style={[styles.chipText, styles.selectedText]}>{emotion}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} style={styles.chipContainer} activeOpacity={0.8}>
      <View style={[styles.chip, styles.unselectedChip, { borderColor: emotionColor }]}>
        <Text style={styles.emoji}>{emotionEmoji}</Text>
        <Text style={[styles.chipText, { color: emotionColor }]}>{emotion}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default EmotionChip;
