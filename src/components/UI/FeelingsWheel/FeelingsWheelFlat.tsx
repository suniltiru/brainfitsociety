// Feelings Wheel Component - MODERN GRID DESIGN
import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../../theme';
import { EMOTIONS_DATA, PrimaryEmotion, SubEmotion, SortOption } from './emotionsData';
import { useAppSnackbar } from '../../../hooks/useAppSnackbar';

const { width: screenWidth } = Dimensions.get('window');

interface FeelingsWheelProps {
  selectedEmotions: string[];
  onEmotionsChange?: (emotions: string[]) => void;
  maxSelections?: number;
  showIntensityBadges?: boolean;
  allowPrimarySelection?: boolean;
  searchQuery?: string;
  sortOption?: SortOption;
  showCompactHeader?: boolean;
}

const FeelingsWheelFlat: React.FC<FeelingsWheelProps> = ({
  selectedEmotions = [],
  onEmotionsChange,
  maxSelections = 5,
  showIntensityBadges = true,
  allowPrimarySelection = true,
  searchQuery = '',
  sortOption = 'primary',
  showCompactHeader = true,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const { showMessage } = useAppSnackbar();
  
  const [expandedCategories, setExpandedCategories] = useState<{ [key: string]: boolean }>(() => {
    // First category (Joy) expanded by default
    const initial: { [key: string]: boolean } = {};
    EMOTIONS_DATA.forEach((emotion, index) => {
      initial[emotion.id] = index === 0;
    });
    return initial;
  });

  // Toggle category expansion
  const toggleCategory = useCallback((categoryId: string) => {
    setExpandedCategories(prev => ({ 
      ...prev, 
      [categoryId]: !prev[categoryId] 
    }));
  }, []);

  // Primary emotion selection
  const handlePrimaryEmotionSelect = useCallback((primaryEmotionId: string) => {
    if (!allowPrimarySelection) return;
    
    const newSelectedEmotions = selectedEmotions.includes(primaryEmotionId)
      ? selectedEmotions.filter(id => id !== primaryEmotionId)
      : selectedEmotions.length >= maxSelections
        ? selectedEmotions
        : [...selectedEmotions, primaryEmotionId];
    
    onEmotionsChange?.(newSelectedEmotions);
  }, [selectedEmotions, onEmotionsChange, maxSelections, allowPrimarySelection]);

  // Sub-emotion selection (same for grid)
  const handleEmotionSelect = useCallback((emotionId: string) => {
    const newSelectedEmotions = selectedEmotions.includes(emotionId)
      ? selectedEmotions.filter(id => id !== emotionId)
      : selectedEmotions.length >= maxSelections
        ? selectedEmotions
        : [...selectedEmotions, emotionId];
    
    onEmotionsChange?.(newSelectedEmotions);
  }, [selectedEmotions, onEmotionsChange, maxSelections]);

  // Filter and sort emotions based on search and sort options
  const filteredEmotions = useMemo(() => {
    let result = EMOTIONS_DATA.map(primaryEmotion => ({
      ...primaryEmotion,
      subEmotions: primaryEmotion.subEmotions.filter(subEmotion =>
        subEmotion.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(primaryEmotion => 
      searchQuery === '' || 
      primaryEmotion.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      primaryEmotion.subEmotions.length > 0
    );

    // Apply sorting
    switch (sortOption) {
      case 'alphabetical-asc':
        result = result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'alphabetical-desc':
        result = result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'selection':
        result = result.sort((a, b) => {
          const aSelected = a.subEmotions.filter(sub => selectedEmotions.includes(sub.id)).length;
          const bSelected = b.subEmotions.filter(sub => selectedEmotions.includes(sub.id)).length;
          return bSelected - aSelected; // Sort by most selected first
        });
        break;
      case 'primary':
      default:
        // Keep original order (already sorted by primary emotions)
        break;
    }

    return result;
  }, [searchQuery, sortOption, selectedEmotions]);

  // Intensity color helper - Primary color variations based on intensity
  const getIntensityColor = (intensity: SubEmotion['intensity'], isSelected: boolean = false) => {
    if (!isSelected) {
      switch (intensity) {
        case 'high': return colors.semantic.error;
        case 'medium': return colors.semantic.warning;
        case 'low': return colors.semantic.success;
      }
    } else {
      // Use primary color variations for selected emotions based on intensity
      switch (intensity) {
        case 'high': return colors.primary.dark;   // Darker primary for high intensity
        case 'medium': return colors.primary.main; // Standard primary for medium intensity
        case 'low': return colors.primary.light;   // Lighter primary for low intensity
      }
    }
  };

  // Render modern sub-emotion with improved styling
  const renderSubEmotion = (subEmotion: SubEmotion, primaryColor: string) => {
    const isSelected = selectedEmotions.includes(subEmotion.id);
    const isDisabled = selectedEmotions.length >= maxSelections && !isSelected;

    return (
      <TouchableOpacity
        key={subEmotion.id}
        style={[
          styles.subEmotion,
          { borderLeftColor: primaryColor },
          isSelected && {
            backgroundColor: primaryColor,
            borderColor: primaryColor,
          },
          isDisabled && styles.subEmotionDisabled,
        ]}
        onPress={() => {
          if (isDisabled) {
            showMessage(`You can only select up to ${maxSelections} emotions.`, { type: 'error' });
            return;
          }
          handleEmotionSelect(subEmotion.id);
        }}
        disabled={isDisabled}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.subEmotionText,
          isSelected && { color: colors.neutral.white, fontWeight: '600' },
          isDisabled && { color: colors.neutral[400] },
        ]}>
          {subEmotion.name}
        </Text>
        
        {isSelected && (
          <View style={styles.selectedIndicator}>
            <MaterialCommunityIcons
              name="check"
              size={16}
              color={colors.neutral.white}
            />
          </View>
        )}
        
        {showIntensityBadges && (
          <View style={[
            styles.intensityDot,
            { backgroundColor: isSelected ? 
              colors.neutral.white : 
              primaryColor + '60' // Use primary emotion color with transparency instead of intensity colors
            }
          ]} />
        )}
      </TouchableOpacity>
    );
  };

  // Render modern primary emotion dropdown
  const renderPrimaryEmotion = (primaryEmotion: PrimaryEmotion) => {
    const isExpanded = expandedCategories[primaryEmotion.id];
    const isPrimarySelected = allowPrimarySelection && selectedEmotions.includes(primaryEmotion.id);
    const selectedCount = primaryEmotion.subEmotions.filter(sub => 
      selectedEmotions.includes(sub.id)
    ).length;

    return (
      <View key={primaryEmotion.id} style={styles.primaryContainer}>
        {/* Modern Primary Header */}
        <TouchableOpacity
          style={[
            styles.primaryHeader,
            { backgroundColor: primaryEmotion.color + '15' },
            isPrimarySelected && { backgroundColor: primaryEmotion.color + '25' },
            isExpanded && styles.primaryHeaderExpanded,
          ]}
          onPress={() => toggleCategory(primaryEmotion.id)}
          activeOpacity={0.8}
        >
          <View style={styles.primaryLeft}>
            <View style={[styles.primaryIcon, { backgroundColor: primaryEmotion.color }]}>
              <MaterialCommunityIcons
                name={primaryEmotion.icon as any}
                size={18} // Reduced from 20
                color={colors.neutral.white}
              />
            </View>
            <View style={styles.primaryInfo}>
              <Text style={[styles.primaryName, { color: primaryEmotion.color }]}>
                {primaryEmotion.name}
              </Text>
              {selectedCount > 0 && (
                <Text style={[styles.selectedCountText, { color: primaryEmotion.color }]}>
                  {selectedCount} selected
                </Text>
              )}
            </View>
          </View>
          
          <View style={styles.primaryRight}>
            {allowPrimarySelection && (
              <TouchableOpacity
                style={[
                  styles.primarySelectButton,
                  isPrimarySelected && {
                    backgroundColor: primaryEmotion.color,
                  },
                  !isPrimarySelected && {
                    borderColor: primaryEmotion.color,
                    borderWidth: 2,
                  }
                ]}
                onPress={(e) => {
                  e.stopPropagation();
                  handlePrimaryEmotionSelect(primaryEmotion.id);
                }}
              >
                {isPrimarySelected && (
                  <MaterialCommunityIcons
                    name="check"
                    size={16}
                    color={colors.neutral.white}
                  />
                )}
              </TouchableOpacity>
            )}
            
            <View style={[styles.expandIcon, { backgroundColor: primaryEmotion.color + '20' }]}>
              <MaterialCommunityIcons
                name={isExpanded ? "chevron-up" : "chevron-down"}
                size={18} // Reduced from 20
                color={primaryEmotion.color}
              />
            </View>
          </View>
        </TouchableOpacity>

        {/* Modern Sub-emotions Dropdown */}
        {isExpanded && (
          <View style={styles.subEmotionsContainer}>
            {primaryEmotion.subEmotions.map(subEmotion => 
              renderSubEmotion(subEmotion, primaryEmotion.color)
            )}
          </View>
        )}
      </View>
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    
    scrollView: {
      flex: 1,
      paddingHorizontal: spacing.sm, // Reduced from spacing.md for less side padding
    },
    
    // Modern Primary Category Styling
    primaryContainer: {
      marginBottom: spacing.xs, // Further reduced from spacing.sm for tighter spacing
      backgroundColor: colors.neutral.white,
      borderRadius: borderRadius.lg,
      ...shadows.sm,
      elevation: 2,
      overflow: 'hidden',
    },
    
    primaryHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.sm, // Reduced from spacing.md
      paddingHorizontal: spacing.sm, // Reduced from spacing.md for less side padding
      borderRadius: borderRadius.lg,
    },
    
    primaryHeaderExpanded: {
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
    
    primaryLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    
    primaryIcon: {
      width: 32, // Reduced from 36
      height: 32, // Reduced from 36
      borderRadius: 16, // Reduced from 18
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.sm, // Reduced from spacing.md for tighter spacing
      ...shadows.xs,
      elevation: 1,
    },
    
    primaryInfo: {
      flex: 1,
    },
    
    primaryName: {
      ...typography.bodyLarge, // Reduced from headlineSmall
      fontWeight: '700',
      marginBottom: 2,
    },
    
    selectedCountText: {
      ...typography.caption,
      opacity: 0.8,
      fontWeight: '500',
    },
    
    primaryRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    
    primarySelectButton: {
      width: 24, // Reduced from 28
      height: 24, // Reduced from 28
      borderRadius: 12, // Reduced from 14
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.xs,
    },
    
    expandIcon: {
      width: 28, // Reduced from 32
      height: 28, // Reduced from 32
      borderRadius: 14, // Reduced from 16
      alignItems: 'center',
      justifyContent: 'center',
    },
    
    // Modern Sub-emotions Container
    subEmotionsContainer: {
      paddingHorizontal: spacing.sm, // Reduced from spacing.md for less side padding
      paddingVertical: spacing.sm,
      backgroundColor: colors.neutral[50],
    },
    
    subEmotion: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: spacing.sm, // Reduced from spacing.md
      paddingHorizontal: spacing.sm, // Reduced from spacing.md
      marginBottom: spacing.xs,
      borderRadius: borderRadius.md,
      backgroundColor: colors.neutral.white,
      borderLeftWidth: 3, // Reduced from 4 for subtler appearance
      borderWidth: 1,
      borderColor: colors.neutral[200],
      ...shadows.xs,
      elevation: 1,
    },
    
    subEmotionDisabled: {
      opacity: 0.5,
    },
    
    subEmotionText: {
      ...typography.bodyMedium,
      flex: 1,
      fontWeight: '500',
      color: colors.neutral[700],
    },
    
    selectedIndicator: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: 'rgba(255,255,255,0.2)',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.xs,
    },
    
    intensityDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginLeft: spacing.sm,
    },
    
    // No results styling
    noResultsContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: spacing.xl * 2,
      paddingHorizontal: spacing.lg,
    },
    
    noResultsIcon: {
      marginBottom: spacing.md,
    },
    
    noResultsTitle: {
      ...typography.headlineSmall,
      color: colors.neutral[600],
      fontWeight: '600',
      marginBottom: spacing.sm,
      textAlign: 'center',
    },
    
    noResultsText: {
      ...typography.bodyMedium,
      color: colors.neutral[500],
      textAlign: 'center',
      lineHeight: 22,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Modern Dropdown Categories */}
        {filteredEmotions.length > 0 ? (
          filteredEmotions.map(renderPrimaryEmotion)
        ) : (
          <View style={styles.noResultsContainer}>
            <MaterialCommunityIcons
              name="emoticon-sad-outline"
              size={48}
              color={colors.neutral[400]}
              style={styles.noResultsIcon}
            />
            <Text style={styles.noResultsTitle}>No emotions found</Text>
            <Text style={styles.noResultsText}>
              {searchQuery ? 
                `No emotions match "${searchQuery}". Try a different search term.` :
                'No emotions available to display.'
              }
            </Text>
          </View>
        )}
        <View style={{ height: spacing.md }} />
      </ScrollView>
    </View>
  );
};

export default FeelingsWheelFlat;