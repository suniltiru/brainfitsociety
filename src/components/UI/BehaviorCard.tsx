import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem, GradientPresets } from '../../theme/DesignSystem';
import { useThemeMode } from '../../app/ThemeContext';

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
  const { theme } = useThemeMode();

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
      health: [GradientPresets.wellness[0], GradientPresets.wellness[1]],
      exercise: [GradientPresets.energetic[0], GradientPresets.energetic[1]],
      sleep: [GradientPresets.calm[0], GradientPresets.calm[1]],
      nutrition: [GradientPresets.success[0], GradientPresets.success[1]],
      work: [GradientPresets.info[0], GradientPresets.info[1]],
      social: [GradientPresets.emotional[0], GradientPresets.emotional[1]],
      leisure: [GradientPresets.secondary[0], GradientPresets.secondary[1]],
      mindfulness: [GradientPresets.calm[0], GradientPresets.calm[1]],
      habits: [GradientPresets.primary[0], GradientPresets.primary[1]],
      routine: [GradientPresets.info[0], GradientPresets.info[1]],
    };
    return gradientMap[cat.toLowerCase()] || [GradientPresets.primary[0], GradientPresets.primary[1]];
  };

  const getFrequencyColor = (freq: string): string => {
    switch (freq) {
      case 'never': return DesignSystem.colors.neutral.gray400;
      case 'rarely': return DesignSystem.colors.semantic.warning;
      case 'sometimes': return DesignSystem.colors.secondary.main;
      case 'often': return DesignSystem.colors.wellness.good;
      case 'always': return DesignSystem.colors.wellness.excellent;
      default: return DesignSystem.colors.neutral.gray400;
    }
  };

  const frequencies: Array<'never' | 'rarely' | 'sometimes' | 'often' | 'always'> = 
    ['never', 'rarely', 'sometimes', 'often', 'always'];

  const categoryEmoji = getCategoryEmoji(category);
  const categoryGradient = getCategoryGradient(category);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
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
        <Text style={[styles.behaviorTitle, { color: theme.colors.text }]}>
          {behavior}
        </Text>
        
        {description && (
          <Text style={[styles.description, { color: theme.colors.text }]}>
            {description}
          </Text>
        )}

        {/* Frequency Selector */}
        <View style={styles.frequencyContainer}>
          <Text style={[styles.frequencyLabel, { color: theme.colors.text }]}>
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
                      : theme.colors.background,
                    borderColor: frequency === freq 
                      ? getFrequencyColor(freq) 
                      : DesignSystem.colors.neutral.gray300,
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
                        ? DesignSystem.colors.neutral.white 
                        : theme.colors.text,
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
              textStyle={{ color: DesignSystem.colors.neutral.white, fontWeight: '600' }}
            >
              Currently: {frequency.charAt(0).toUpperCase() + frequency.slice(1)}
            </Chip>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: DesignSystem.borderRadius.lg,
    marginVertical: DesignSystem.spacing.sm,
    marginHorizontal: DesignSystem.spacing.md,
    overflow: 'hidden',
    ...DesignSystem.shadows.md,
  },
  header: {
    padding: DesignSystem.spacing.md,
  },
  headerContent: {
    alignItems: 'center',
  },
  categoryText: {
    ...DesignSystem.typography.h6,
    color: DesignSystem.colors.neutral.white,
    fontWeight: '600',
  },
  content: {
    padding: DesignSystem.spacing.lg,
  },
  behaviorTitle: {
    ...DesignSystem.typography.h5,
    marginBottom: DesignSystem.spacing.sm,
    fontWeight: '600',
  },
  description: {
    ...DesignSystem.typography.body2,
    marginBottom: DesignSystem.spacing.lg,
    opacity: 0.8,
    lineHeight: 20,
  },
  frequencyContainer: {
    marginTop: DesignSystem.spacing.md,
  },
  frequencyLabel: {
    ...DesignSystem.typography.body1,
    marginBottom: DesignSystem.spacing.md,
    fontWeight: '500',
  },
  frequencyOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: DesignSystem.spacing.md,
  },
  frequencyButton: {
    paddingHorizontal: DesignSystem.spacing.sm,
    paddingVertical: DesignSystem.spacing.xs,
    borderRadius: DesignSystem.borderRadius.md,
    borderWidth: 2,
    marginVertical: DesignSystem.spacing.xs,
    minWidth: 60,
    alignItems: 'center',
  },
  frequencyText: {
    ...DesignSystem.typography.caption,
    fontSize: 12,
  },
  selectionDisplay: {
    alignItems: 'center',
    marginTop: DesignSystem.spacing.sm,
  },
  selectionChip: {
    elevation: 2,
  },
});

export default BehaviorCard;
