import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, Alert, Animated, Dimensions, Platform, StatusBar } from 'react-native';
import { Avatar, Text as PaperText, IconButton, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RootState } from '../../store/store';
import { useAppTheme } from '../../theme/useAppTheme';
import { useAuth } from '../../services/ServiceSwitcher';
import { useBackgroundTheme } from '../../utils/backgroundTheme';
import type { RootStackParamList } from '../../types';
import SideMenu from './SideMenu';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface AppHeaderProps {
  title?: string;
  showBackButton?: boolean;
  showProfileInfo?: boolean;
  showThermometer?: boolean;
  onBackPress?: () => void;
  onMenuPress?: () => void;
  onProfilePress?: () => void;
  onNotificationPress?: () => void;
  // New props for search and sort
  showSearchSort?: boolean;
  onSearchPress?: () => void;
  onSortPress?: () => void;
  searchActive?: boolean;
  sortActive?: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBackButton = false,
  showProfileInfo = true,
  showThermometer = false,
  onBackPress,
  onMenuPress,
  onProfilePress,
  onNotificationPress,
  // New props
  showSearchSort = false,
  onSearchPress,
  onSortPress,
  searchActive = false,
  sortActive = false,
}) => {
  // Get user data from Redux and theme
  const user = useSelector((state: RootState) => state.user);
  const { isDark, theme, colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const { getCurrentGradient } = useBackgroundTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showMenu, setShowMenu] = React.useState(false);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = React.useState(false);
  const slideAnim = React.useRef(new Animated.Value(-SCREEN_WIDTH)).current;
  const { logout } = useAuth();

  // Create dynamic styles based on current theme
  const styles = createStyles(theme, isDark, colors, spacing, typography, borderRadius, shadows);

  // Handle menu toggle
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  // Handle logout with proper auth context
  const handleLogout = async () => {
    console.log('📱 AppHeader: handleLogout called - showing confirmation');
    setShowMenu(false); // Close menu
    setShowLogoutConfirmation(true); // Show confirmation modal
  };

  // Handle navigation from side menu
  const handleSideMenuNavigate = (screen: string) => {
    setShowMenu(false);
    if (screen === 'Logout') {
      // Show logout confirmation instead of navigating
      setShowLogoutConfirmation(true);
    } else {
      navigation.navigate(screen as any);
    }
  };

  // Handle confirmed logout
  const handleConfirmedLogout = async () => {
    console.log('📱 AppHeader: confirmed logout, starting logout process');
    try {
      setShowLogoutConfirmation(false);
      console.log('📱 AppHeader: calling logout()');
      await logout();
      console.log('📱 AppHeader: logout() completed successfully');
    } catch (error) {
      console.error('📱 AppHeader: logout error:', error);
    }
  };

  return (
    <View style={styles.container}>
            <LinearGradient
        colors={getCurrentGradient(isDark)}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradientHeader, { paddingTop: insets.top }]}
      >
        {/* Header Row */}
        <View style={styles.topRow}>
          {/* Left Section - Modern Menu Button or Back Button */}
          <View style={styles.leftSection}>
            {showBackButton ? (
              <TouchableOpacity
                style={styles.modernMenuButton}
                onPress={onBackPress || (() => navigation.goBack())}
                accessibilityLabel="Go back"
                activeOpacity={0.7}
              >
                <View style={styles.menuIconContainer}>
                  <MaterialCommunityIcons
                    name="chevron-left"
                    size={24}
                    color={colors.neutral.white}
                  />
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.modernMenuButton}
                onPress={toggleMenu}
                accessibilityLabel="Open menu"
                activeOpacity={0.7}
              >
                <View style={styles.menuIconContainer}>
                  <MaterialCommunityIcons
                    name="menu"
                    size={24}
                    color={colors.neutral.white}
                  />
                </View>
              </TouchableOpacity>
            )}
            
            {/* Title - shown when provided */}
            {title && (
              <PaperText style={styles.headerTitle}>
                {title}
              </PaperText>
            )}
          </View>
          {/* Right Section - Search/Sort + Thermometer + User Icon */}
          <View style={styles.rightSection}>
            {/* Search and Sort buttons for emotions screen */}
            {showSearchSort && (
              <View style={styles.searchSortContainer}>
                <TouchableOpacity
                  onPress={onSearchPress}
                  style={[styles.headerActionButton, searchActive && styles.headerActionButtonActive]}
                  accessibilityLabel="Toggle search"
                >
                  <MaterialCommunityIcons
                    name="magnify"
                    size={20}
                    color={searchActive ? colors.primary.main : colors.neutral.white}
                  />
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={onSortPress}
                  style={[styles.headerActionButton, sortActive && styles.headerActionButtonActive]}
                  accessibilityLabel="Toggle sort"
                >
                  <MaterialCommunityIcons
                    name="sort-variant"
                    size={20}
                    color={sortActive ? colors.primary.main : colors.neutral.white}
                  />
                </TouchableOpacity>
              </View>
            )}
            
            {!showSearchSort && !title && (
              <View style={styles.welcomeContainer}>
                <PaperText style={styles.welcomeUserText}>
                  Welcome {user?.name || 'User'}
                </PaperText>
              </View>
            )}
            
            {/* Thermometer Icon for existing users */}
            {showThermometer && (
              <TouchableOpacity 
                style={styles.thermometerButton}
                onPress={() => navigation.navigate('EmotionalThermometer')}
                accessibilityLabel="Emotional thermometer"
              >
                <MaterialCommunityIcons
                  name="thermometer"
                  size={20}
                  color="#FFFFFF" // Pure white for better visibility
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <Avatar.Text
                size={32} // Reduced from 36 to 32 for compact design
                label={(user?.name || 'U').charAt(0)}
                style={styles.userAvatar}
                labelStyle={styles.avatarLabel}
              />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
      
      {/* Modern Side Menu Modal */}
      <Modal
        visible={showMenu}
        transparent
        animationType="slide"
        onRequestClose={toggleMenu}
        statusBarTranslucent
      >
        <View style={styles.sideMenuModalContainer}>
          <TouchableOpacity 
            style={styles.sideMenuBackdrop}
            onPress={toggleMenu}
            activeOpacity={1}
          />
          
          <View style={styles.sideMenuWrapper}>
            <SideMenu
              visible={showMenu}
              onClose={toggleMenu}
              onNavigate={handleSideMenuNavigate}
              currentRoute={''} // You can pass the current route here if needed
            />
          </View>
        </View>
      </Modal>

      {/* Logout Confirmation Modal */}
      <Modal
        visible={showLogoutConfirmation}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLogoutConfirmation(false)}
      >
        <View style={styles.confirmationOverlay}>
          <View style={styles.confirmationModal}>
            <PaperText style={styles.confirmationTitle}>Log Out</PaperText>
            <PaperText style={styles.confirmationMessage}>
              Are you sure you want to log out?
            </PaperText>
            <View style={styles.confirmationButtons}>
              <Button
                mode="outlined"
                onPress={() => {
                  console.log('📱 AppHeader: logout cancelled');
                  setShowLogoutConfirmation(false);
                }}
                style={styles.cancelButton}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleConfirmedLogout}
                style={styles.confirmButton}
                buttonColor={colors.semantic.error}
              >
                Log Out
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Dynamic styles that respond to theme
const createStyles = (theme: any, isDark: boolean, colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 1 }, // Minimal shadow
    shadowOpacity: 0.08, // Very subtle
    shadowRadius: 3, // Small radius
    elevation: 2, // Minimal elevation for Android
  },
  gradientHeader: {
    paddingHorizontal: spacing.component.screenPaddingHorizontal,
    paddingVertical: spacing.xs, // Compact design
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs, // Reduced from sm to xs
    minHeight: 44, // Ensure minimum touch target
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // Allow title to take available space
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.neutral.white,
    marginLeft: spacing.sm,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  welcomeContainer: {
    alignItems: 'flex-end',
  },
  welcomeUserText: {
    fontSize: 14, // Smaller font size for compact design
    fontWeight: '500', // Reduced weight for subtlety
    color: colors.neutral.white,
    opacity: 0.9, // Slightly transparent for modern look
  },
  userAvatar: {
    backgroundColor: colors.neutral.white + "E6",
    borderWidth: 2,
    borderColor: colors.neutral.white + "4D",
  },
  avatarLabel: {
    fontSize: 12, // Reduced from 14 to 12 for smaller avatar
    fontWeight: 'bold',
    color: colors.primary.main,
  },

  // Modern Menu Button Styles
  modernMenuButton: {
    width: 40, // Reduced from 44 to 40
    height: 40, // Reduced from 44 to 40
    borderRadius: 20, // Adjusted for new size
    backgroundColor: colors.neutral.white + "26",
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.neutral.white + "33",
  },
  menuIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Modern Modal Styles
  sideMenuModalContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  sideMenuBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.neutral.black + "80",
  },
  sideMenuWrapper: {
    width: SCREEN_WIDTH * 0.85,
    height: SCREEN_HEIGHT,
    backgroundColor: colors.neutral.white,
    paddingTop: Platform.OS === 'ios' ? 0 : StatusBar.currentHeight || 0,
    ...shadows.xl,
    elevation: 16,
  },

  // Confirmation Modal Styles
  confirmationOverlay: {
    flex: 1,
    backgroundColor: colors.neutral.black + "80",
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmationModal: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    maxWidth: 320,
    ...shadows.lg,
  },
  confirmationTitle: {
    ...typography.h3,
    fontWeight: 'bold',
    color: colors.neutral[900],
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  confirmationMessage: {
    ...typography.body1,
    color: colors.neutral[700],
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  confirmationButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cancelButton: {
    flex: 1,
  },
  confirmButton: {
    flex: 1,
  },
  thermometerButton: {
    padding: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.25)', // Better contrast white overlay
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)', // Add border for better visibility
  },
  // Search and Sort styles
  searchSortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  headerActionButton: {
    width: 32, // Reduced from 36 to 32
    height: 32, // Reduced from 36 to 32
    borderRadius: 16, // Adjusted for new size
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
    backgroundColor: colors.neutral.white + "1A",
  },
  headerActionButtonActive: {
    backgroundColor: colors.neutral.white,
  },
});

export default AppHeader;
