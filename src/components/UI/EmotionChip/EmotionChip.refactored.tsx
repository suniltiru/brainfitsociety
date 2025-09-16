import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  emotionChipStyles, 
  emotionChipDynamicStyles, 
  emotionConfig 
} from './EmotionChip.styles';

interface EmotionChipProps {
  emotion: string;
  selected: boolean;
  onPress: () => void;
  emoji?: string;
  color?: string;
}

/**
 * EmotionChip Component - Refactored Version
 * 
 * This demonstrates:
 * 1. Separated styles into dedicated file
 * 2. Dynamic style functions for conditional styling
 * 3. Configuration objects for data
 * 4. Clean component logic
 */
export const EmotionChip: React.FC<EmotionChipProps> = ({
  emotion,
  selected,
  onPress,
  emoji,
  color,
}) => {
  // Get emotion-specific values
  const emotionColor = color || emotionConfig.getEmotionColor(emotion);
  const emotionEmoji = emoji || emotionConfig.getEmotionEmoji(emotion);
  
  // Get dynamic styles
  const chipStyle = emotionChipDynamicStyles.getChipStyle(selected, emotionColor);
  const textStyle = emotionChipDynamicStyles.getTextStyle(selected, emotionColor);
  const gradientColors = emotionChipDynamicStyles.getGradientColors(emotionColor);

  // Render selected chip with gradient
  if (selected) {
    return (
      <TouchableOpacity 
        onPress={onPress} 
        style={emotionChipStyles.chipContainer} 
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={gradientColors}
          style={chipStyle}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={emotionChipStyles.emoji}>{emotionEmoji}</Text>
          <Text style={textStyle}>{emotion}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  // Render unselected chip
  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={emotionChipStyles.chipContainer} 
      activeOpacity={0.8}
    >
      <View style={chipStyle}>
        <Text style={emotionChipStyles.emoji}>{emotionEmoji}</Text>
        <Text style={textStyle}>{emotion}</Text>
      </View>
    </TouchableOpacity>
  );
};
