import React, { useState, ReactNode, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Keyboard 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '../../theme/useAppTheme';
import ModernTestHeader from './ModernTestHeader';
import ModernTestControls from './ModernTestControls';
import SwipeNavigation from './SwipeNavigation';
import FloatingActions from './FloatingActions';
import SlideUpPanel from './SlideUpPanel';

interface ModernTestScreenProps {
  // Header props
  title?: string;
  step?: number;
  totalSteps?: number;
  progress?: number;
  onBack?: () => void;
  onInfo?: () => void;
  onSearch?: () => void;
  onSort?: () => void;
  showSearch?: boolean;
  showSort?: boolean;
  showProgress?: boolean;
  // Add these for active state highlighting
  isSearchActive?: boolean;
  sortOption?: string;

  // Controls props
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
  selectedCount?: number;
  minRequired?: number;

  // Navigation props
  enableSwipeNavigation?: boolean;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;

  // Floating actions
  floatingActions?: Array<{
    icon: string;
    label?: string;
    onPress: () => void;
    color?: string;
    backgroundColor?: string;
  }>;

  // Content
  children: ReactNode;
  
  // Styling
  isDark?: boolean;
  backgroundColor?: string;
  
  // Panels
  helpContent?: ReactNode;
  showHelpPanel?: boolean;
  onCloseHelpPanel?: () => void;
  
  settingsContent?: ReactNode;
  showSettingsPanel?: boolean;
  onCloseSettingsPanel?: () => void;
}

const ModernTestScreen: React.FC<ModernTestScreenProps> = ({
  // Header props
  title,
  step = 1,
  totalSteps = 4,
  progress,
  onBack,
  onInfo,
  onSearch,
  onSort,
  showSearch = false,
  showSort = false,
  showProgress = true,
  isSearchActive = false,
  sortOption = 'primary',

  // Controls props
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
  selectedCount = 0,
  minRequired = 0,

  // Navigation props
  enableSwipeNavigation = true,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,

  // Floating actions
  floatingActions = [],

  // Content
  children,
  
  // Styling
  isDark = false,
  backgroundColor,
  
  // Panels
  helpContent,
  showHelpPanel = false,
  onCloseHelpPanel,
  
  settingsContent,
  showSettingsPanel = false,
  onCloseSettingsPanel,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const insets = useSafeAreaInsets();
  
  // Keyboard detection state
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // Keyboard event listeners
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });

    return () => {
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);
  
  const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: backgroundColor || (isDark ? colors.neutral[900] : colors.neutral[50]),
    },
    keyboardContainer: {
      flex: 1,
    },
    contentContainer: {
      flex: 1,
      paddingTop: showProgress ? 90 : 80, // Increased from 80/70 to account for taller header
      paddingBottom: isKeyboardVisible ? 20 : (floatingActions.length > 0 ? 30 : 80), // Reduced padding when keyboard is visible
    },
    content: {
      flex: 1,
      paddingHorizontal: spacing.md,
    },
  });

  const ContentWrapper = enableSwipeNavigation ? SwipeNavigation : View;
  const swipeProps = enableSwipeNavigation ? {
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
  } : {};

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const calculatedProgress = progress || (step / totalSteps) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        {/* Floating Header */}
        <ModernTestHeader
          title={title}
          progress={calculatedProgress}
          step={step}
          totalSteps={totalSteps}
          onBack={onBack}
          onInfo={onInfo}
          onSearch={onSearch}
          onSort={onSort}
          showSearch={showSearch}
          showSort={showSort}
          showProgress={showProgress}
          isDark={isDark}
          isSearchActive={isSearchActive}
          sortOption={sortOption}
        />

        {/* Main Content with Swipe Navigation */}
        <ContentWrapper style={styles.contentContainer} {...swipeProps}>
          <View style={styles.content}>
            {children}
          </View>
        </ContentWrapper>

        {/* Bottom Controls - Only show if no floating actions AND keyboard is hidden */}
        {floatingActions.length === 0 && !isKeyboardVisible && (
          <ModernTestControls
            step={step}
            totalSteps={totalSteps}
            onBack={onBack}
            onNext={onNext}
            onSkip={onSkip}
            onSave={onSave}
            nextLabel={nextLabel}
            backLabel={backLabel}
            skipLabel={skipLabel}
            nextDisabled={nextDisabled}
            backDisabled={backDisabled}
            showSave={showSave}
            showSkip={showSkip}
            isLoading={isLoading}
            selectedCount={selectedCount}
            minRequired={minRequired}
            isDark={isDark}
          />
        )}

        {/* Floating Actions - Only show if provided */}
        {floatingActions.length > 0 && (
          <FloatingActions
            primaryAction={{
              icon: 'arrow-right',
              label: nextLabel,
              onPress: onNext || (() => {}),
              backgroundColor: colors.primary.main
            }}
            secondaryActions={floatingActions}
            position="bottom-right"
            isDark={isDark}
          />
        )}

        {/* Slide-up Panels */}
        {helpContent && (
          <SlideUpPanel
            visible={showHelpPanel}
            onClose={onCloseHelpPanel || (() => {})}
            title="Help & Information"
            isDark={isDark}
          >
            {helpContent}
          </SlideUpPanel>
        )}

        {settingsContent && (
          <SlideUpPanel
            visible={showSettingsPanel}
            onClose={onCloseSettingsPanel || (() => {})}
            title="Settings"
            isDark={isDark}
          >
            {settingsContent}
          </SlideUpPanel>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ModernTestScreen;