import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme';

interface BehaviorCardProps {
  behavior: string;
  category: string;
  description?: string;
  frequency: 'never' | 'rarely' | 'sometimes' | 'often' | 'always';
  onFrequencyChange: (frequency: 'never' | 'rarely' | 'sometimes' | 'often' | 'always') => void;
  emoji?: string;
}

export const BehaviorCard: React.FC<BehaviorCardProps> = ({
  behavior,
  category,
  description,
  frequency,
  onFrequencyChange,
  emoji,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();

  const getCategoryEmoji = (cat: string): string => {
    if (emoji) return emoji;
    
    const emojiMap: { [key: string]: string } = {
      health: '🏥',
      exercise: '💪',
      sleep: '😴',
      nutrition: '🥗',
      work: '💼',
      social: '👥',
      leisure: '🎮',
      mindfulness: '🧘',
      habits: '📅',
      routine: '⏰',
    };
    return emojiMap[cat.toLowerCase()] || '📋';
  };

  const getCategoryGradient = (cat: string): [string, string] => {
    const gradientMap: { [key: string]: [string, string] } = {
      health: [colors.semantic.success, colors.primary.main],
      exercise: [colors.semantic.warning, colors.secondary.main],
      sleep: [colors.primary.light, colors.primary.main],
      nutrition: [colors.semantic.success, colors.secondary.main],
      work: [colors.primary.main, colors.primary.dark],
      social: [colors.secondary.main, colors.secondary.dark],
      leisure: [colors.secondary.main, colors.secondary.dark],
      mindfulness: [colors.primary.light, colors.primary.main],
      habits: [colors.primary.main, colors.primary.dark],
      routine: [colors.primary.main, colors.primary.dark],
    };
    return gradientMap[cat.toLowerCase()] || [colors.primary.main, colors.primary.dark];
  };

  const getFrequencyColor = (freq: string): string => {
    switch (freq) {
      case 'never': return colors.neutral[400];
      case 'rarely': return colors.semantic.warning;
      case 'sometimes': return colors.secondary.main;
      case 'often': return colors.semantic.success;
      case 'always': return colors.semantic.success;
      default: return colors.neutral[400];
    }
  };

  const frequencies: Array<'never' | 'rarely' | 'sometimes' | 'often' | 'always'> = 
    ['never', 'rarely', 'sometimes', 'often', 'always'];

  const categoryEmoji = getCategoryEmoji(category);
  const categoryGradient = getCategoryGradient(category);

  const styles = StyleSheet.create({
    container: {
      borderRadius: borderRadius.lg,
      marginVertical: spacing.sm,
      marginHorizontal: spacing.md,
      overflow: 'hidden',
      backgroundColor: colors.neutral.white,
      ...shadows.md,
    },
    header: {
      padding: spacing.md,
    },
    headerContent: {
      alignItems: 'center',
    },
    categoryText: {
      ...typography.h6,
      color: colors.neutral.white,
      fontWeight: '600',
    },
    content: {
      padding: spacing.lg,
    },
    behaviorTitle: {
      ...typography.h5,
      marginBottom: spacing.sm,
      fontWeight: '600',
      color: colors.neutral[900],
    },
    description: {
      ...typography.body2,
      marginBottom: spacing.lg,
      opacity: 0.8,
      lineHeight: 20,
      color: colors.neutral[700],
    },
    frequencyContainer: {
      marginTop: spacing.md,
    },
    frequencyLabel: {
      ...typography.body1,
      marginBottom: spacing.md,
      fontWeight: '500',
      color: colors.neutral[900],
    },
    frequencyOptions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
    },
    frequencyButton: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.md,
      borderWidth: 2,
      marginVertical: spacing.xs,
      minWidth: 60,
      alignItems: 'center',
    },
    frequencyText: {
      ...typography.caption,
      fontSize: 12,
    },
    selectionDisplay: {
      alignItems: 'center',
      marginTop: spacing.sm,
    },
    selectionChip: {
      elevation: 2,
    },
  });

  return (
    <View style={styles.container}>
      {/* Category Header */}
      <LinearGradient
        colors={categoryGradient}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.categoryText}>{categoryEmoji} {category}</Text>
        </View>
      </LinearGradient>

      {/* Behavior Content */}
      <View style={styles.content}>
        <Text style={styles.behaviorTitle}>
          {behavior}
        </Text>
        
        {description && (
          <Text style={styles.description}>
            {description}
          </Text>
        )}

        {/* Frequency Selector */}
        <View style={styles.frequencyContainer}>
          <Text style={styles.frequencyLabel}>
            How often do you do this?
          </Text>
          
          <View style={styles.frequencyOptions}>
            {frequencies.map((freq) => (
              <TouchableOpacity
                key={freq}
                style={[
                  styles.frequencyButton,
                  {
                    backgroundColor: frequency === freq 
                      ? getFrequencyColor(freq) 
                      : colors.neutral.white,
                    borderColor: frequency === freq 
                      ? getFrequencyColor(freq) 
                      : colors.neutral[300],
                  }
                ]}
                onPress={() => onFrequencyChange(freq)}
                activeOpacity={0.7}
              >
                <Text 
                  style={[
                    styles.frequencyText, 
                    { 
                      color: frequency === freq 
                        ? colors.neutral.white 
                        : colors.neutral[900],
                      fontWeight: frequency === freq ? '600' : '400',
                    }
                  ]}
                >
                  {freq.charAt(0).toUpperCase() + freq.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Current Selection Display */}
          <View style={styles.selectionDisplay}>
            <Chip
              style={[styles.selectionChip, { backgroundColor: getFrequencyColor(frequency) }]}
              textStyle={{ color: colors.neutral.white, fontWeight: '600' }}
            >
              Currently: {frequency.charAt(0).toUpperCase() + frequency.slice(1)}
            </Chip>
          </View>
        </View>
      </View>
    </View>
  );
};

export default BehaviorCard;
