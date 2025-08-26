import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem } from '../../theme/DesignSystem';
import { useThemeMode } from '../../app/ThemeContext';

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
  const { theme } = useThemeMode();

  const getEmotionColor = (emotionName: string): string => {
    const name = emotionName.toLowerCase();
    if (DesignSystem.colors.emotions[name as keyof typeof DesignSystem.colors.emotions]) {
      return DesignSystem.colors.emotions[name as keyof typeof DesignSystem.colors.emotions];
    }
    return color || DesignSystem.colors.primary.main;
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

const styles = StyleSheet.create({
  chipContainer: {
    margin: 6,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: DesignSystem.borderRadius.xl,
    minHeight: 44,
    ...DesignSystem.shadows.sm,
  },
  selectedChip: {
    borderWidth: 0,
  },
  unselectedChip: {
    backgroundColor: DesignSystem.colors.neutral.white,
    borderWidth: 2,
  },
  emoji: {
    fontSize: 18,
    marginRight: 8,
  },
  chipText: {
    ...DesignSystem.typography.body2,
    fontWeight: '600',
  },
  selectedText: {
    color: DesignSystem.colors.neutral.white,
  },
});

export default EmotionChip;
