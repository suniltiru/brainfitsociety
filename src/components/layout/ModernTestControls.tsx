import React, { useState } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TouchableRipple, FAB } from 'react-native-paper';

import { useAppTheme } from '../../theme';

const { width: screenWidth } = Dimensions.get('window');

// Styles function moved outside component to avoid declaration issues
const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any, isDark: boolean, insets: any) => StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  gradient: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: insets.bottom + 8,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  leftControls: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  centerInfo: {
    flex: 1,
    alignItems: 'center',
  },
  rightControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  actionButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 24,
    backgroundColor: colors.primary.main,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  actionButtonDisabled: {
    backgroundColor: isDark ? colors.neutral[700] : colors.neutral[300],
    elevation: 0,
  },
  actionButtonText: {
    color: colors.neutral.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  actionButtonTextDisabled: {
    color: isDark ? colors.neutral[500] : colors.neutral[500],
  },
  secondaryButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
    marginRight: spacing.sm,
  },
  secondaryButtonText: {
    color: isDark ? colors.neutral.white : colors.neutral[700],
    fontSize: 14,
    fontWeight: '500',
  },
  selectionInfo: {
    fontSize: 12,
    color: isDark ? colors.neutral[300] : colors.neutral[600],
    marginTop: 2,
  },
  fabContainer: {
    position: 'absolute',
    right: spacing.md,
    bottom: insets.bottom + 80,
  },
  expandedActions: {
    position: 'absolute',
    right: spacing.md,
    bottom: insets.bottom + 140,
    alignItems: 'flex-end',
  },
  expandedAction: {
    // backgroundColor: isDark ? colors.neutral[800] : colors.neutral.white,
    borderRadius: 28,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.xs,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  expandedActionText: {
    color: isDark ? colors.neutral.white : colors.neutral[700],
    fontSize: 14,
    fontWeight: '500',
  },
});

interface ModernTestControlsProps {
  step?: number;
  totalSteps?: number;
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
  onSave?: () => void;
  nextLabel?: string;
  backLabel?: string;
  skipLabel?: string;
  nextDisabled?: boolean;
  backDisabled?: boolean;
  showSave?: boolean;
  showSkip?: boolean;
  isLoading?: boolean;
  isDark?: boolean;
  selectedCount?: number;
  minRequired?: number;
}

const ModernTestControls: React.FC<ModernTestControlsProps> = ({
  step = 1,
  totalSteps = 4,
  onBack,
  onNext,
  onSkip,
  onSave,
  nextLabel = 'Continue',
  backLabel = 'Back',
  skipLabel = 'Skip',
  nextDisabled = false,
  backDisabled = false,
  showSave = false,
  showSkip = false,
  isLoading = false,
  isDark = false,
  selectedCount = 0,
  minRequired = 0,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState(false);

  // Minimal bottom spacing for navigation tabs (efficient)
  const bottomSpacing = insets.bottom + 8;

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows, isDark, insets);

  const canContinue = !nextDisabled && selectedCount >= minRequired;

  return (
    <>
      {/* Floating Action Button (Alternative Design) */}
      {false && ( // Disabled for now, showing bottom bar instead
        <View style={styles.fabContainer}>
          <FAB
            icon={canContinue ? "arrow-right" : "check"}
            onPress={canContinue ? onNext : onSave}
            disabled={!canContinue}
            style={{
              backgroundColor: canContinue 
                ? colors.primary.main 
                : isDark ? colors.neutral[700] : colors.neutral[300]
            }}
          />
        </View>
      )}

      {/* Bottom Controls Bar */}
      <View style={styles.container}>
        <View style={[
          styles.gradient,
          { 
            paddingBottom: bottomSpacing,
            backgroundColor: 'transparent', // Remove background
          }
        ]}>
          {/* Selection Info Row */}
          {minRequired > 0 && (
            <View style={styles.centerInfo}>
              <Text style={styles.selectionInfo}>
                {selectedCount} of {minRequired} minimum selected
              </Text>
            </View>
          )}

          {/* Main Controls Row */}
          <View style={styles.controlsRow}>
            {/* Left Side - Back Button */}
            <View style={styles.leftControls}>
              {onBack && !backDisabled && (
                <TouchableRipple
                  style={styles.secondaryButton}
                  onPress={onBack}
                  borderless
                  rippleColor={colors.primary.main + '20'}
                >
                  <Text style={styles.secondaryButtonText}>{backLabel}</Text>
                </TouchableRipple>
              )}
              
              {showSkip && onSkip && (
                <TouchableRipple
                  style={styles.secondaryButton}
                  onPress={onSkip}
                  borderless
                  rippleColor={colors.primary.main + '20'}
                >
                  <Text style={styles.secondaryButtonText}>{skipLabel}</Text>
                </TouchableRipple>
              )}
            </View>

            {/* Center - Clean space for balanced layout */}
            <View style={styles.centerInfo}>
              {/* Progress already shown in header, keep center clean */}
            </View>

            {/* Right Side - Main Action */}
            <View style={styles.rightControls}>
              <TouchableRipple
                style={[
                  styles.actionButton,
                  (!canContinue || isLoading) && styles.actionButtonDisabled
                ]}
                onPress={canContinue ? (showSave ? onSave : onNext) : undefined}
                disabled={!canContinue || isLoading}
                borderless
                rippleColor="rgba(255,255,255,0.2)"
              >
                <>
                  {isLoading ? (
                    <MaterialCommunityIcons
                      name="loading"
                      size={18}
                      color={colors.neutral.white}
                    />
                  ) : (
                    <MaterialCommunityIcons
                      name={showSave ? "content-save" : (step === totalSteps ? "check" : "arrow-right")}
                      size={18}
                      color={canContinue ? colors.neutral.white : (isDark ? colors.neutral[500] : colors.neutral[500])}
                    />
                  )}
                  <Text style={[
                    styles.actionButtonText,
                    (!canContinue || isLoading) && styles.actionButtonTextDisabled
                  ]}>
                    {showSave ? 'Save' : (step === totalSteps ? 'Finish' : nextLabel)}
                  </Text>
                </>
              </TouchableRipple>
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default ModernTestControls;