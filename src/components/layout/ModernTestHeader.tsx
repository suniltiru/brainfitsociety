import React from 'react';
import { View, StyleSheet, Animated, PanResponder } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TouchableRipple, FAB } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

import { useAppTheme } from '../../theme/useAppTheme';

interface ModernTestHeaderProps {
  title?: string;
  progress?: number;
  step?: number;
  totalSteps?: number;
  onBack?: () => void;
  onNext?: () => void;
  onInfo?: () => void;
  onSearch?: () => void;
  onSort?: () => void;
  showSearch?: boolean;
  showSort?: boolean;
  showProgress?: boolean;
  isDark?: boolean;
  // Add these for highlighting active states
  isSearchActive?: boolean;
  sortOption?: string;
}

const ModernTestHeader: React.FC<ModernTestHeaderProps> = ({
  title,
  progress = 0,
  step = 1,
  totalSteps = 4,
  onBack,
  onNext,
  onInfo,
  onSearch,
  onSort,
  showSearch = false,
  showSort = false,
  showProgress = true,
  isDark = false,
  isSearchActive = false,
  sortOption = 'primary',
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const insets = useSafeAreaInsets();

  const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
    container: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      paddingTop: insets.top,
    },
    headerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md, // Increased from spacing.sm
      minHeight: 64, // Increased from 56
    },
    leftControls: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    centerContent: {
      flex: 3, // Increased from 2 to give more space for title
      alignItems: 'center',
      paddingHorizontal: spacing.sm, // Add padding to prevent overlap
    },
    rightControls: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      flex: 1.5, // Increased slightly to accommodate buttons
      gap: spacing.sm, // Increased gap between buttons
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.sm,
    },
    controlButton: {
      width: 36, // Restored from 32
      height: 36, // Restored from 32
      borderRadius: 18, // Restored from 16
      backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: spacing.xs,
    },
    
    controlButtonActive: {
      backgroundColor: colors.primary.main,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? colors.neutral.white : colors.neutral[900],
      textAlign: 'center',
      paddingHorizontal: spacing.sm, // Add horizontal padding to prevent overlap
      lineHeight: 20, // Ensure proper line height
    },
    progressContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 2,
    },
    stepText: {
      fontSize: 12,
      color: isDark ? colors.neutral[300] : colors.neutral[600],
      marginHorizontal: spacing.xs,
    },
    progressBar: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 2,
      backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.primary.main,
      borderRadius: 1,
    },
    gradient: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
  });

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const progressPercentage = (progress / 100) * 100;

  return (
    <View style={styles.container}>
      {/* Subtle gradient background */}
      <LinearGradient
        colors={
          isDark 
            ? ['rgba(0,0,0,0.8)', 'rgba(0,0,0,0.4)', 'transparent']
            : ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.8)', 'transparent']
        }
        style={styles.gradient}
      />
      
      <View style={styles.headerContent}>
        {/* Left Controls */}
        <View style={styles.leftControls}>
          {onBack && (
            <TouchableRipple
              style={styles.backButton}
              onPress={onBack}
              borderless
              rippleColor={colors.primary.main + '20'}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={20}
                color={isDark ? colors.neutral.white : colors.neutral[700]}
              />
            </TouchableRipple>
          )}
        </View>

        {/* Center Content */}
        <View style={styles.centerContent}>
          {title && <Text style={styles.title}>{title}</Text>}
          {showProgress && (
            <View style={styles.progressContainer}>
              <Text style={styles.stepText}>
                Step {step} of {totalSteps}
              </Text>
            </View>
          )}
        </View>

        {/* Right Controls */}
        <View style={styles.rightControls}>
          {showSearch && onSearch && (
            <TouchableRipple
              style={[
                styles.controlButton,
                isSearchActive && styles.controlButtonActive
              ]}
              onPress={onSearch}
              borderless
              rippleColor={colors.primary.main + '20'}
            >
                            <MaterialCommunityIcons
                name="magnify"
                size={18} // Restored from 16
                color={isSearchActive 
                  ? colors.neutral.white 
                  : (isDark ? colors.neutral.white : colors.neutral[700])
                }
              />
            </TouchableRipple>
          )}
          
          {showSort && onSort && (
            <TouchableRipple
              style={[
                styles.controlButton,
                sortOption !== 'primary' && styles.controlButtonActive
              ]}
              onPress={onSort}
              borderless
              rippleColor={colors.primary.main + '20'}
            >
              <MaterialCommunityIcons
                name="sort"
                size={18} // Restored from 16
                color={sortOption !== 'primary' 
                  ? colors.neutral.white 
                  : (isDark ? colors.neutral.white : colors.neutral[700])
                }
              />
            </TouchableRipple>
          )}
          
          {onInfo && (
            <TouchableRipple
              style={styles.controlButton}
              onPress={onInfo}
              borderless
              rippleColor={colors.primary.main + '20'}
            >
              <MaterialCommunityIcons
                name="home-outline"
                size={18} // Restored from 16
                color={isDark ? colors.neutral.white : colors.neutral[700]}
              />
            </TouchableRipple>
          )}
        </View>
      </View>

      {/* Progress Bar */}
      {showProgress && (
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill,
              { width: `${progressPercentage}%` }
            ]} 
          />
        </View>
      )}
    </View>
  );
};

export default ModernTestHeader;