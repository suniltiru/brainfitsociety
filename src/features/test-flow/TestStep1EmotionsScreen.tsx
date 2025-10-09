// Enhanced Test Step 1 - Emotions Selection Screen with Feelings Wheel
// ✅ THEME MIGRATION COMPLETE - Updated to use unified design system
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ModernTestScreen } from '../../components/layout';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useAppTheme } from '../../theme/useAppTheme';
import FeelingsWheelFlat from '../../components/UI/FeelingsWheel/FeelingsWheelFlat';
import type { RootStackParamList } from '../../types';

const TestStep1EmotionsScreen: React.FC = () => {
  const user = useSelector((state: any) => state.user);
  const { emotions: existingEmotions } = useSelector((state: RootState) => state.testFlow);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  // Scroll to top when screen mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [showHelpPanel, setShowHelpPanel] = useState(false);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  
  // Keep state for FeelingsWheel functionality  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<'primary' | 'alphabetical-asc' | 'alphabetical-desc' | 'selection'>('primary');
  const [showSearchInput, setShowSearchInput] = useState(false);

  // Load existing emotions from Redux when component mounts
  useEffect(() => {
    if (existingEmotions && existingEmotions.length > 0) {
      const selectedExisting = existingEmotions.filter(Boolean); // Filter out empty strings
      setSelectedEmotions(selectedExisting);
    }
  }, [existingEmotions]);

  const handleEmotionsChange = useCallback((emotions: string[]) => {
    setSelectedEmotions(emotions);
  }, []);

  const handleNext = useCallback(() => {
    // Navigate to selected emotions screen for prioritization
    console.log('Selected emotions:', selectedEmotions);
    navigation.navigate('TestStep1SelectedEmotions', { 
      selectedEmotions: selectedEmotions 
    });
  }, [selectedEmotions, navigation]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleHome = useCallback(() => {
    console.log('Home button pressed - attempting navigation to MainTabs');
    try {
      // Use proper navigation to main tabs
      navigation.navigate('MainTabs');
      console.log('Navigation to MainTabs successful');
    } catch (error) {
      console.log('MainTabs navigation error:', error);
      // Try alternative navigation methods
      try {
        navigation.navigate('Welcome');
        console.log('Navigation to Welcome successful');
      } catch (secondError) {
        console.log('Welcome navigation error:', secondError);
        // Final fallback - go to root
        try {
          navigation.popToTop();
          console.log('Pop to top successful');
        } catch (thirdError) {
          console.log('Pop to top error:', thirdError);
          alert('Navigation to home failed. Please restart the app.');
        }
      }
    }
  }, [navigation]);

  const handleSwipeLeft = useCallback(() => {
    // Navigate to next step on swipe left
    if (selectedEmotions.length >= 2) {
      handleNext();
    }
  }, [selectedEmotions, handleNext]);

  const handleSwipeRight = useCallback(() => {
    // Navigate back on swipe right
    handleBack();
  }, [handleBack]);

  const handleSearch = useCallback(() => {
    console.log('Search button pressed');
    setShowSearchInput(!showSearchInput);
    if (showSearchInput && searchQuery) {
      // Clear search when closing
      setSearchQuery('');
    }
  }, [showSearchInput, searchQuery]);

  const handleSort = useCallback(() => {
    // Cycle through sort options with better feedback
    const sortOptions: Array<'primary' | 'alphabetical-asc' | 'alphabetical-desc' | 'selection'> = 
      ['primary', 'alphabetical-asc', 'alphabetical-desc', 'selection'];
    const currentIndex = sortOptions.indexOf(sortOption);
    const nextIndex = (currentIndex + 1) % sortOptions.length;
    const newSortOption = sortOptions[nextIndex];
    
    console.log('Sort button pressed. Changing from', sortOption, 'to', newSortOption);
    setSortOption(newSortOption);
    
    // Show user feedback with better labels
    const sortLabels = {
      'primary': 'Primary Categories',
      'alphabetical-asc': 'A to Z',
      'alphabetical-desc': 'Z to A',
      'selection': 'By Selection Count'
    };
    
    // Use a more subtle notification instead of alert
    console.log(`Emotions sorted by: ${sortLabels[newSortOption]}`);
  }, [sortOption]);

  const helpContent = (
    <View style={{ padding: spacing.sm }}>
      <Text style={[styles.tipText]}>
        Select 2+ emotions that resonate with you right now. Trust your instincts - there are no wrong answers.
      </Text>
    </View>
  );

  return (
    <ModernTestScreen
      title={`How are you feeling? ${selectedEmotions.length > 0 ? `(${selectedEmotions.length}/5)` : ''}`}
      step={1}
      totalSteps={4}
      progress={25}
      onBack={handleBack}
      onNext={handleNext}
      nextLabel="Continue"
      nextDisabled={selectedEmotions.length < 2}
      onInfo={handleHome}
      onSearch={handleSearch}
      onSort={handleSort}
      enableSwipeNavigation={true}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
      helpContent={helpContent}
      showHelpPanel={showHelpPanel}
      onCloseHelpPanel={() => setShowHelpPanel(false)}
      showSearch={true}
      showSort={true}
      isSearchActive={showSearchInput}
      sortOption={sortOption}
      isDark={false}
    >
      {/* Selected Chips - Positioned below header with safe margin */}
      {/* {selectedEmotions.length > 0 && (
        <View style={styles.selectedChipsSection}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsScrollContainer}
          >
            {selectedEmotions.map((emotion) => (
              <TouchableOpacity
                key={emotion}
                style={styles.emotionChip}
                onPress={() => {
                  const newEmotions = selectedEmotions.filter(e => e !== emotion);
                  handleEmotionsChange(newEmotions);
                }}
              >
                <Text style={styles.chipText}>{emotion}</Text>
                <Text style={styles.chipRemove}>×</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )} */}

      {/* Search Input - Conditionally shown */}
      {showSearchInput && (
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <MaterialCommunityIcons
              name="magnify"
              size={20}
              color={colors.neutral[600]}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search emotions..."
              placeholderTextColor={colors.neutral[500]}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus={true}
              returnKeyType="search"
              clearButtonMode="while-editing"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.clearButton}
              >
                <MaterialCommunityIcons
                  name="close-circle"
                  size={18}
                  color={colors.neutral[500]}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* Enhanced Feelings Wheel with visual improvements */}
      <View style={styles.enhancedWheelContainer}>
        <FeelingsWheelFlat
          selectedEmotions={selectedEmotions}
          onEmotionsChange={handleEmotionsChange}
          maxSelections={5}
          showIntensityBadges={true}
          allowPrimarySelection={true}
          searchQuery={searchQuery}
          sortOption={sortOption}
          showCompactHeader={false}
        />
      </View>
    </ModernTestScreen>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  // Help panel styles
  tipTitle: {
    ...typography.headlineSmall,
    marginBottom: spacing.md,
    color: colors.neutral[900],
  },
  tipText: {
    ...typography.bodyLarge,
    lineHeight: spacing.xl,
    color: colors.neutral[600],
  },
  
  // Enhanced selected chips section - positioned properly
  selectedChipsSection: {
    backgroundColor: colors.primary.light + '08',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary.light + '20',
    marginBottom: spacing.xs,
  },
  
  chipsScrollContainer: {
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  
  emotionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary.main,
    paddingVertical: 6,
    paddingLeft: spacing.sm,
    paddingRight: spacing.xs,
    borderRadius: borderRadius.full,
    marginRight: spacing.xs,
    ...shadows.sm,
    elevation: 2,
  },
  
  chipText: {
    ...typography.bodySmall,
    color: colors.neutral.white,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  
  chipRemove: {
    color: colors.neutral.white,
    fontSize: 16,
    fontWeight: 'bold',
    opacity: 0.9,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    width: 20,
    height: 20,
    textAlign: 'center',
    lineHeight: 20,
  },
  
  // Search functionality styles
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
    marginTop: spacing.lg, // Add more space to avoid overlap with header progress bar
    paddingTop: spacing.md, // Additional top padding
  },
  
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.neutral[300],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  
  searchIcon: {
    marginRight: spacing.xs,
  },
  
  searchInput: {
    flex: 1,
    ...typography.bodyMedium,
    color: colors.neutral[800],
    paddingVertical: spacing.xs,
    fontSize: 16,
  },
  
  clearButton: {
    padding: spacing.xs,
    marginLeft: spacing.xs,
  },
  
    // Enhanced wheel container with subtle improvements
  enhancedWheelContainer: {
    flex: 1,
    backgroundColor: 'transparent', // Remove background to see emotions until bottom
    marginTop: spacing.xl + spacing.md, // More space between header and content
    paddingHorizontal: 0, // Remove horizontal padding for full width
  },
});

export default TestStep1EmotionsScreen;


