// Feelings Wheel Component - Flat Expandable/Collapsible Design
import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../../theme';
import { EMOTIONS_DATA, PrimaryEmotion, SubEmotion, SortOption } from './emotionsData';
import { useAppSnackbar } from '../../../hooks/useAppSnackbar';

const { width } = Dimensions.get('window');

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

interface ExpandedState {
  [key: string]: boolean;
}

const FeelingsWheel: React.FC<FeelingsWheelProps> = ({
  selectedEmotions = [],
  onEmotionsChange,
  maxSelections = 5,
  showIntensityBadges = true,
  allowPrimarySelection = true,
  searchQuery: externalSearchQuery = '',
  sortOption: externalSortOption = 'primary',
  showCompactHeader = true,
}) => {
  const { colors, spacing, typography, borderRadius } = useAppTheme();
  const { showMessage } = useAppSnackbar();
  
  // State management - use external props when provided
  const [internalSearchQuery, setInternalSearchQuery] = useState('');
  const [internalSortOption, setInternalSortOption] = useState<SortOption>('primary');
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [showSortOptions, setShowSortOptions] = useState(false);
  
  // Use external or internal state
  const searchQuery = externalSearchQuery || internalSearchQuery;
  const sortOption = externalSortOption || internalSortOption;
  const setSearchQuery = externalSearchQuery !== '' ? () => {} : setInternalSearchQuery;
  const setSortOption = externalSortOption !== 'primary' ? () => {} : setInternalSortOption;
  const [expandedCategories, setExpandedCategories] = useState<ExpandedState>(() => {
    // First category (Joy) expanded by default
    const initial: ExpandedState = {};
    EMOTIONS_DATA.forEach((emotion, index) => {
      initial[emotion.id] = index === 0;
    });
    return initial;
  });

  // Animation values for expand/collapse
  const [animatedValues] = useState(() => {
    const values: { [key: string]: Animated.Value } = {};
    EMOTIONS_DATA.forEach((emotion) => {
      values[emotion.id] = new Animated.Value(emotion.id === 'joy' ? 1 : 0);
    });
    return values;
  });

  // Toggle category expansion
  const toggleCategory = useCallback((categoryId: string) => {
    setExpandedCategories(prev => {
      const newState = { ...prev, [categoryId]: !prev[categoryId] };
      
      // Animate the expansion
      Animated.timing(animatedValues[categoryId], {
        toValue: newState[categoryId] ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
      
      return newState;
    });
  }, [animatedValues]);

  // Primary emotion selection handling
  const handlePrimaryEmotionSelect = useCallback((primaryEmotionId: string) => {
    if (!allowPrimarySelection) return;
    
    const newSelectedEmotions = selectedEmotions.includes(primaryEmotionId)
      ? selectedEmotions.filter(id => id !== primaryEmotionId)
      : selectedEmotions.length >= maxSelections
        ? selectedEmotions
        : [...selectedEmotions, primaryEmotionId];
    
    onEmotionsChange?.(newSelectedEmotions);
  }, [selectedEmotions, onEmotionsChange, maxSelections, allowPrimarySelection]);

  // Sub-emotion selection handling
  const handleEmotionSelect = useCallback((emotionId: string) => {
    const newSelectedEmotions = selectedEmotions.includes(emotionId)
      ? selectedEmotions.filter(id => id !== emotionId)
      : selectedEmotions.length >= maxSelections
        ? selectedEmotions
        : [...selectedEmotions, emotionId];
    
    onEmotionsChange?.(newSelectedEmotions);
  }, [selectedEmotions, onEmotionsChange, maxSelections]);

  // Auto-expand categories when searching
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    
    if (query.trim() !== '') {
      // Auto-expand all categories that have matching emotions
      const newExpandedState: ExpandedState = {};
      EMOTIONS_DATA.forEach(primaryEmotion => {
        const hasMatchingSubEmotions = primaryEmotion.subEmotions.some(subEmotion =>
          subEmotion.name.toLowerCase().includes(query.toLowerCase())
        );
        const hasMatchingPrimary = primaryEmotion.name.toLowerCase().includes(query.toLowerCase());
        
        if (hasMatchingSubEmotions || hasMatchingPrimary) {
          newExpandedState[primaryEmotion.id] = true;
          Animated.timing(animatedValues[primaryEmotion.id], {
            toValue: 1,
            duration: 300,
            useNativeDriver: false,
          }).start();
        } else {
          newExpandedState[primaryEmotion.id] = expandedCategories[primaryEmotion.id];
        }
      });
      setExpandedCategories(newExpandedState);
    }
  }, [animatedValues, expandedCategories]);

  // Filter and sort emotions
  const filteredAndSortedEmotions = useMemo(() => {
    let filtered = EMOTIONS_DATA.map(primaryEmotion => ({
      ...primaryEmotion,
      subEmotions: primaryEmotion.subEmotions.filter(subEmotion =>
        subEmotion.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(primaryEmotion => 
      searchQuery === '' || 
      primaryEmotion.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      primaryEmotion.subEmotions.length > 0
    );

    // Auto-expand categories if they have matching sub-emotions from search
    if (searchQuery.length > 0) {
      setTimeout(() => {
        setExpandedCategories(prev => {
          const newState = { ...prev };
          filtered.forEach(emotion => {
            // Expand if sub-emotions match but primary doesn't match the search
            if (emotion.subEmotions.length > 0 && 
                !emotion.name.toLowerCase().includes(searchQuery.toLowerCase())) {
              newState[emotion.id] = true;
              // Animate the expansion
              Animated.timing(animatedValues[emotion.id], {
                toValue: 1,
                duration: 300,
                useNativeDriver: false,
              }).start();
            }
          });
          return newState;
        });
      }, 100);
    }

    // Sort emotions
    switch (sortOption) {
      case 'primary':
        // Keep the original order (8 primary emotions first)
        filtered.forEach(emotion => {
          emotion.subEmotions.sort((a, b) => a.name.localeCompare(b.name));
        });
        break;
      case 'alphabetical-asc':
        filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
        filtered.forEach(emotion => {
          emotion.subEmotions.sort((a, b) => a.name.localeCompare(b.name));
        });
        break;
      case 'alphabetical-desc':
        filtered = filtered.sort((a, b) => b.name.localeCompare(a.name));
        filtered.forEach(emotion => {
          emotion.subEmotions.sort((a, b) => b.name.localeCompare(a.name));
        });
        break;
      case 'intensity':
        filtered.forEach(emotion => {
          emotion.subEmotions.sort((a, b) => {
            const intensityOrder = { high: 3, medium: 2, low: 1 };
            return intensityOrder[b.intensity] - intensityOrder[a.intensity];
          });
        });
        break;
      case 'selection':
        // Sort primary emotions with selected ones first
        filtered = filtered.sort((a, b) => {
          const aHasSelected = a.subEmotions.some(sub => selectedEmotions.includes(sub.id)) || 
                              selectedEmotions.includes(a.id);
          const bHasSelected = b.subEmotions.some(sub => selectedEmotions.includes(sub.id)) || 
                              selectedEmotions.includes(b.id);
          if (aHasSelected && !bHasSelected) return -1;
          if (!aHasSelected && bHasSelected) return 1;
          return a.name.localeCompare(b.name);
        });
        filtered.forEach(emotion => {
          emotion.subEmotions.sort((a, b) => {
            const aSelected = selectedEmotions.includes(a.id);
            const bSelected = selectedEmotions.includes(b.id);
            if (aSelected && !bSelected) return -1;
            if (!aSelected && bSelected) return 1;
            return a.name.localeCompare(b.name);
          });
        });
        break;
    }

    return filtered;
  }, [searchQuery, sortOption, selectedEmotions, animatedValues]);

  // Reset all selections and filters
  const handleReset = useCallback(() => {
    onEmotionsChange?.([]);
    setSearchQuery('');
    setSortOption('primary');
    setShowSearchBar(false);
    setShowSortOptions(false);
    
    // Reset to default expanded state (first category only)
    const resetState: ExpandedState = {};
    EMOTIONS_DATA.forEach((emotion, index) => {
      resetState[emotion.id] = index === 0;
      Animated.timing(animatedValues[emotion.id], {
        toValue: index === 0 ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    });
    setExpandedCategories(resetState);
  }, [onEmotionsChange, animatedValues]);

  // Expand all / Collapse all
  const handleExpandAll = useCallback(() => {
    const allExpanded = Object.values(expandedCategories).every(Boolean);
    const newState: ExpandedState = {};
    
    EMOTIONS_DATA.forEach(emotion => {
      newState[emotion.id] = !allExpanded;
      Animated.timing(animatedValues[emotion.id], {
        toValue: !allExpanded ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    });
    
    setExpandedCategories(newState);
  }, [expandedCategories, animatedValues]);

  // Get intensity color
  const getIntensityColor = (intensity: SubEmotion['intensity']) => {
    switch (intensity) {
      case 'high': return colors.semantic.error;
      case 'medium': return colors.semantic.warning;
      case 'low': return colors.semantic.success;
    }
  };

  // Render sub-emotion item
  const renderSubEmotion = (subEmotion: SubEmotion, primaryColor: string) => {
    const isSelected = selectedEmotions.includes(subEmotion.id);
    const isDisabled = selectedEmotions.length >= maxSelections && !isSelected;

    return (
      <TouchableOpacity
        key={subEmotion.id}
        style={[
          styles.modernSubEmotionItem,
          isSelected && {
            backgroundColor: primaryColor,
            borderColor: primaryColor,
          },
          isDisabled && styles.modernSubEmotionDisabled,
        ]}
        onPress={() => {
          if (isDisabled) {
            showMessage(`You can only select up to ${maxSelections} emotions. Please deselect some emotions first.`, { type: 'error' });
            return;
          }
          handleEmotionSelect(subEmotion.id);
        }}
        disabled={isDisabled}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.modernSubEmotionText,
          isSelected && { color: colors.neutral.white, fontWeight: '600' },
          isDisabled && { color: colors.neutral[400] },
        ]}>
          {subEmotion.name}
        </Text>
        
        {showIntensityBadges && (
          <View style={[
            styles.modernIntensityDot,
            { backgroundColor: isSelected ? colors.neutral.white : getIntensityColor(subEmotion.intensity) }
          ]} />
        )}
      </TouchableOpacity>
    );
  };

  // Render primary emotion category
  const renderPrimaryEmotion = (primaryEmotion: PrimaryEmotion) => {
    const isExpanded = expandedCategories[primaryEmotion.id];
    const isPrimarySelected = allowPrimarySelection && selectedEmotions.includes(primaryEmotion.id);
    const selectedCount = primaryEmotion.subEmotions.filter(sub => 
      selectedEmotions.includes(sub.id)
    ).length;
    
    const animatedHeight = animatedValues[primaryEmotion.id].interpolate({
      inputRange: [0, 1],
      outputRange: [0, primaryEmotion.subEmotions.length * 56], // Clean consistent height
    });

    return (
      <View key={primaryEmotion.id} style={styles.modernPrimaryContainer}>
        {/* Modern Primary Header - Clean single row */}
        <TouchableOpacity
          style={[
            styles.modernPrimaryHeader,
            isExpanded && styles.modernPrimaryHeaderExpanded,
            isPrimarySelected && {
              backgroundColor: `${primaryEmotion.color}10`,
              borderColor: primaryEmotion.color,
              borderWidth: 2,
            },
          ]}
          onPress={() => toggleCategory(primaryEmotion.id)}
          activeOpacity={0.8}
        >
          {/* Left side - Icon and name */}
          <View style={styles.modernPrimaryLeft}>
            <View style={[
              styles.modernPrimaryIconContainer,
              { backgroundColor: `${primaryEmotion.color}15` }
            ]}>
              <MaterialCommunityIcons
                name={primaryEmotion.icon as any}
                size={20}
                color={primaryEmotion.color}
              />
            </View>
            
            <Text style={[
              styles.modernPrimaryName,
              { color: isPrimarySelected ? primaryEmotion.color : colors.neutral[800] }
            ]}>
              {primaryEmotion.name}
            </Text>
          </View>
          
          {/* Center - Status badges */}
          <View style={styles.modernPrimaryCenter}>
            {selectedCount > 0 && (
              <View style={[
                styles.modernSelectionBadge,
                { backgroundColor: primaryEmotion.color }
              ]}>
                <Text style={styles.modernBadgeText}>{selectedCount}</Text>
              </View>
            )}
            
            {allowPrimarySelection && (
              <TouchableOpacity
                style={[
                  styles.modernSelectButton,
                  isPrimarySelected && {
                    backgroundColor: primaryEmotion.color,
                  },
                  !isPrimarySelected && {
                    borderColor: primaryEmotion.color,
                    borderWidth: 1.5,
                  }
                ]}
                onPress={(e) => {
                  e.stopPropagation();
                  const isMaxReached = selectedEmotions.length >= maxSelections && !isPrimarySelected;
                  if (isMaxReached) {
                    showMessage(`You can only select up to ${maxSelections} emotions. Please deselect some emotions first.`, { type: 'error' });
                    return;
                  }
                  handlePrimaryEmotionSelect(primaryEmotion.id);
                }}
                disabled={selectedEmotions.length >= maxSelections && !isPrimarySelected}
              >
                <MaterialCommunityIcons
                  name={isPrimarySelected ? "check" : "plus"}
                  size={14}
                  color={isPrimarySelected ? colors.neutral.white : primaryEmotion.color}
                />
              </TouchableOpacity>
            )}
          </View>
          
          {/* Right side - Expand indicator */}
          <View style={styles.modernPrimaryRight}>
            <MaterialCommunityIcons
              name={isExpanded ? "chevron-up" : "chevron-down"}
              size={20}
              color={colors.neutral[500]}
            />
          </View>
        </TouchableOpacity>

        {/* Modern Sub-emotions container */}
        <Animated.View style={[
          styles.modernSubEmotionsContainer,
          { height: animatedHeight, overflow: 'hidden' }
        ]}>
          <View style={styles.modernSubEmotionsGrid}>
            {primaryEmotion.subEmotions.map(subEmotion =>
              renderSubEmotion(subEmotion, primaryEmotion.color)
            )}
          </View>
        </Animated.View>
      </View>
    );
  };

  const getSortDisplayText = () => {
    switch (sortOption) {
      case 'primary': return '8 Primary';
      case 'alphabetical-asc': return 'A-Z';
      case 'alphabetical-desc': return 'Z-A';
      case 'intensity': return 'Intensity';
      case 'selection': return 'Selected First';
    }
  };

  const getNextSortOption = (): SortOption => {
    switch (sortOption) {
      case 'primary': return 'alphabetical-asc';
      case 'alphabetical-asc': return 'alphabetical-desc';
      case 'alphabetical-desc': return 'intensity';
      case 'intensity': return 'selection';
      case 'selection': return 'primary';
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral[50],
    },
    compactHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.neutral.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    headerTitle: {
      ...typography.h3,
      fontWeight: '600',
      color: colors.neutral[900],
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    headerActionButton: {
      padding: 8,
      marginLeft: 8,
      borderRadius: 20,
      backgroundColor: colors.neutral[100],
    },
    headerActionButtonActive: {
      backgroundColor: colors.primary[100],
    },
    selectedEmotionsBadge: {
      backgroundColor: colors.neutral[50],
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    selectedEmotionsActive: {
      backgroundColor: colors.primary[100],
    },
    searchAndSortContainer: {
      backgroundColor: colors.neutral[50],
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    sortOptionsContainer: {
      backgroundColor: colors.neutral[50],
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    searchInput: {
      height: 40,
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      marginBottom: 8,
      backgroundColor: colors.neutral.white,
      borderColor: colors.neutral[300],
    },
    compactStats: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      backgroundColor: colors.neutral[50],
    },
    compactStatsText: {
      ...typography.caption,
      color: colors.neutral[600],
    },
    compactSortText: {
      ...typography.caption,
      color: colors.neutral[500],
      marginLeft: spacing.sm,
    },
    emotionsScrollView: {
      flex: 1,
      padding: spacing.lg,
      backgroundColor: colors.neutral.white,
    },
    modernPrimaryContainer: {
      marginBottom: 16,
      backgroundColor: colors.neutral[100],
      borderRadius: 12,
      overflow: 'hidden',
    },
    modernPrimaryHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      backgroundColor: colors.neutral.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    modernPrimaryLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    modernPrimaryIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    modernPrimaryText: {
      flex: 1,
      ...typography.body1,
      color: colors.neutral[900],
      fontWeight: '600',
    },
    modernPrimaryRight: {
      padding: 8,
    },
    modernSubEmotionsContainer: {
      backgroundColor: colors.neutral[100],
    },
    modernSubEmotionsGrid: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    modernSubEmotionItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    modernSubEmotionText: {
      flex: 1,
      ...typography.caption,
      color: colors.primary.main,
    },
    intensityBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      marginRight: 8,
      minWidth: 24,
      alignItems: 'center',
    },
    intensityText: {
      color: colors.neutral.white,
      ...typography.caption,
      fontSize: 11,
      fontWeight: '700',
    },
    selectedIcon: {
      marginLeft: 8,
    },
    bottomPadding: {
      height: spacing.xxl,
    },
    // Additional missing styles
    modernSubEmotionDisabled: {
      opacity: 0.5,
    },
    modernIntensityDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginLeft: 8,
    },
    modernPrimaryHeaderExpanded: {
      backgroundColor: colors.primary[50],
    },
    modernPrimaryIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    modernPrimaryName: {
      flex: 1,
      ...typography.body1,
      fontWeight: '600',
    },
    modernPrimaryCenter: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    modernSelectionBadge: {
      backgroundColor: colors.primary.main,
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 4,
      minWidth: 24,
      alignItems: 'center',
    },
    modernBadgeText: {
      ...typography.caption,
      color: colors.neutral.white,
      fontWeight: '600',
      fontSize: 12,
    },
    modernSelectButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primary.main,
      marginLeft: 8,
    },
    expandableSearchContainer: {
      backgroundColor: colors.neutral[50],
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.neutral.white,
      borderRadius: borderRadius.md,
      paddingHorizontal: spacing.md,
      borderWidth: 1,
      borderColor: colors.neutral[300],
    },
    searchIcon: {
      marginRight: spacing.sm,
    },
    clearSearchButton: {
      padding: 4,
      marginLeft: spacing.sm,
    },
    expandableSortContainer: {
      backgroundColor: colors.neutral[50],
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    sortOptionsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    sortOptionButton: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      marginRight: spacing.sm,
      marginBottom: spacing.xs,
      borderRadius: borderRadius.md,
      backgroundColor: colors.neutral.white,
      borderWidth: 1,
      borderColor: colors.neutral[300],
    },
    sortOptionButtonActive: {
      backgroundColor: colors.primary.main,
      borderColor: colors.primary.main,
    },
    sortOptionText: {
      ...typography.caption,
      color: colors.neutral[700],
    },
    sortOptionTextActive: {
      color: colors.neutral.white,
      fontWeight: '600',
    },
    compactStatusBar: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      backgroundColor: colors.neutral[50],
    },
    compactStatusText: {
      ...typography.caption,
      color: colors.neutral[600],
    },
  });

  return (
    <View style={styles.container}>
      {/* Compact Header - Only show if showCompactHeader is true */}
      {showCompactHeader && (
        <>
          <View style={styles.compactHeader}>
            <Text style={styles.headerTitle}>How are you feeling?</Text>
            <View style={styles.headerActions}>
              {/* Search Toggle */}
              <TouchableOpacity
                style={[styles.headerActionButton, showSearchBar && styles.headerActionButtonActive]}
                onPress={() => {
                  setShowSearchBar(!showSearchBar);
                  if (showSortOptions) setShowSortOptions(false);
                  if (!showSearchBar) {
                    setSearchQuery('');
                  }
                }}
              >
                <MaterialCommunityIcons
                  name="magnify"
                  size={22}
                  color={showSearchBar ? colors.primary.main : colors.neutral[600]}
                />
              </TouchableOpacity>

              {/* Sort Toggle */}
              <TouchableOpacity
                style={[styles.headerActionButton, showSortOptions && styles.headerActionButtonActive]}
                onPress={() => {
                  setShowSortOptions(!showSortOptions);
                  if (showSearchBar) setShowSearchBar(false);
                }}
              >
                <MaterialCommunityIcons
                  name="sort-variant"
                  size={22}
                  color={showSortOptions ? colors.primary.main : colors.neutral[600]}
                />
              </TouchableOpacity>

              {/* Reset Button - Always Visible */}
              <TouchableOpacity
                style={styles.headerActionButton}
                onPress={handleReset}
              >
                <MaterialCommunityIcons
                  name="refresh"
                  size={22}
                  color={selectedEmotions.length > 0 ? colors.semantic.error : colors.neutral[400]}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Expandable Search Bar */}
          {showSearchBar && (
            <View style={styles.expandableSearchContainer}>
              <View style={styles.searchContainer}>
                <MaterialCommunityIcons
                  name="magnify"
                  size={20}
                  color={colors.neutral[500]}
                  style={styles.searchIcon}
                />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search emotions..."
                  placeholderTextColor={colors.neutral[500]}
                  value={searchQuery}
                  onChangeText={handleSearchChange}
                  autoFocus={true}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity
                    onPress={() => setSearchQuery('')}
                    style={styles.clearSearchButton}
                  >
                    <MaterialCommunityIcons
                      name="close-circle"
                      size={20}
                      color={colors.neutral[500]}
                    />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}

          {/* Expandable Sort Options */}
          {showSortOptions && (
            <View style={styles.expandableSortContainer}>
              <View style={styles.sortOptionsRow}>
                {/* Primary Sort */}
                <TouchableOpacity
                  style={[
                    styles.sortOptionButton,
                    sortOption === 'primary' && styles.sortOptionButtonActive
                  ]}
                  onPress={() => setSortOption('primary')}
                >
                  <Text style={[
                    styles.sortOptionText,
                    sortOption === 'primary' && styles.sortOptionTextActive
                  ]}>
                    8 Primary
                  </Text>
                </TouchableOpacity>

                {/* A-Z Sort */}
                <TouchableOpacity
                  style={[
                    styles.sortOptionButton,
                    sortOption === 'alphabetical-asc' && styles.sortOptionButtonActive
                  ]}
                  onPress={() => setSortOption('alphabetical-asc')}
                >
                  <Text style={[
                    styles.sortOptionText,
                    sortOption === 'alphabetical-asc' && styles.sortOptionTextActive
                  ]}>
                    A → Z
                  </Text>
                </TouchableOpacity>

                {/* Z-A Sort */}
                <TouchableOpacity
                  style={[
                    styles.sortOptionButton,
                    sortOption === 'alphabetical-desc' && styles.sortOptionButtonActive
                  ]}
                  onPress={() => setSortOption('alphabetical-desc')}
                >
                  <Text style={[
                    styles.sortOptionText,
                    sortOption === 'alphabetical-desc' && styles.sortOptionTextActive
                  ]}>
                    Z → A
                  </Text>
                </TouchableOpacity>

                {/* Selection Sort */}
                <TouchableOpacity
                  style={[
                    styles.sortOptionButton,
                    sortOption === 'selection' && styles.sortOptionButtonActive
                  ]}
                  onPress={() => setSortOption('selection')}
                >
                  <Text style={[
                    styles.sortOptionText,
                    sortOption === 'selection' && styles.sortOptionTextActive
                  ]}>
                    Selected
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Compact Status Bar */}
          <View style={styles.compactStatusBar}>
            <Text style={styles.compactStatusText}>
              {selectedEmotions.length}/{maxSelections} selected
            </Text>
            {sortOption !== 'primary' && (
              <Text style={styles.compactSortText}>
                • {getSortDisplayText()}
              </Text>
            )}
          </View>
        </>
      )}

      {/* Emotions List */}
      <ScrollView
        style={styles.emotionsScrollView}
        showsVerticalScrollIndicator={false}
      >
        {filteredAndSortedEmotions.map(renderPrimaryEmotion)}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

export default FeelingsWheel;
