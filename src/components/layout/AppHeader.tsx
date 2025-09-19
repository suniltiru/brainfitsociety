import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, Alert } from 'react-native';
import { Avatar, Text as PaperText, IconButton, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { DesignSystem } from '../../theme/DesignSystem';
import { useAuth } from '../../contexts/AuthContext';

interface AppHeaderProps {
  title?: string;
  showBackButton?: boolean;
  showProfileInfo?: boolean;
  showThermometer?: boolean;
  onBackPress?: () => void;
  onMenuPress?: () => void;
  onProfilePress?: () => void;
  onNotificationPress?: () => void;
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
}) => {
  // Get user data from Redux
  const user = useSelector((state: RootState) => state.user);
  const [showMenu, setShowMenu] = React.useState(false);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = React.useState(false);
  const navigation = require('@react-navigation/native').useNavigation();
  const { logout } = useAuth();

  // Handle logout with proper auth context
  const handleLogout = () => {
    console.log('📱 AppHeader: handleLogout called - showing confirmation');
    setShowMenu(false); // Close menu first
    setShowLogoutConfirmation(true); // Show confirmation modal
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

  // Common menu items, navigation handled here
  const menuItems = [
    { id: 'profile', title: 'My profile', onPress: () => navigation.navigate('Profile') },
    { id: 'tests', title: 'My tests', onPress: () => navigation.navigate('MyTests') },
    { id: 'thermometer', title: 'My mental thermometer', onPress: () => navigation.navigate('EmotionalThermometer') },
    { id: 'subscriptions', title: 'Invoices & subscriptions', onPress: () => navigation.navigate('MyAccount') },
    { id: 'settings', title: 'Settings', onPress: () => navigation.navigate('Settings') },
    { id: 'logout', title: 'Log out', onPress: handleLogout },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={DesignSystem.colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientHeader}
      >
        {/* Header Row */}
        <View style={styles.topRow}>
          {/* Left Section - Menu Icon */}
          <View style={styles.leftSection}>
            <IconButton
              icon="menu"
              iconColor={DesignSystem.colors.neutral.white}
              size={24}
              onPress={() => setShowMenu(true)}
              accessibilityLabel="Open menu"
            />
          </View>
          {/* Right Section - Welcome Username + Thermometer (if existing user) + User Icon */}
          <View style={styles.rightSection}>
            <View style={styles.welcomeContainer}>
              <PaperText style={styles.welcomeUserText}>
                Welcome {user?.name || 'User'}
              </PaperText>
            </View>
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
                  color={DesignSystem.colors.neutral.white}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <Avatar.Text
                size={36}
                label={(user?.name || 'U').charAt(0)}
                style={styles.userAvatar}
                labelStyle={styles.avatarLabel}
              />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
      
      {/* Side Menu Modal */}
      <Modal
        visible={showMenu}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMenu(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          onPress={() => setShowMenu(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.menuContent}>
              {menuItems.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.menuItem, 
                    item.id === 'logout' && styles.logoutMenuItem,
                    index === menuItems.length - 1 && styles.lastMenuItem
                  ]}
                  onPress={() => {
                    // For logout, don't close menu immediately as it shows a confirmation dialog
                    if (item.id === 'logout') {
                      item.onPress();
                      // Menu will be closed after logout confirmation
                    } else {
                      setShowMenu(false);
                      item.onPress();
                    }
                  }}
                >
                  <PaperText style={[
                    styles.menuItemText,
                    item.id === 'logout' && styles.logoutMenuItemText
                  ]}>
                    {item.title}
                  </PaperText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableOpacity>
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
                buttonColor={DesignSystem.colors.semantic.error}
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

const styles = StyleSheet.create({
  container: {
    backgroundColor: DesignSystem.colors.neutral.white,
    ...DesignSystem.shadows.md,
    borderBottomLeftRadius: DesignSystem.borderRadius.lg,
    borderBottomRightRadius: DesignSystem.borderRadius.lg,
  },
  gradientHeader: {
    paddingHorizontal: DesignSystem.spacing.component.screenPaddingHorizontal,
    paddingVertical: DesignSystem.spacing.md,
    paddingTop: DesignSystem.spacing.sm,
    borderBottomLeftRadius: DesignSystem.borderRadius.lg,
    borderBottomRightRadius: DesignSystem.borderRadius.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: DesignSystem.spacing.sm,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DesignSystem.spacing.sm,
  },
  welcomeContainer: {
    alignItems: 'flex-end',
  },
  welcomeUserText: {
    ...DesignSystem.typography.body1,
    fontWeight: '600',
    color: DesignSystem.colors.neutral.white,
  },
  userAvatar: {
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.white, 0.9),
    borderWidth: 2,
    borderColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.white, 0.3),
  },
  avatarLabel: {
    ...DesignSystem.typography.label,
    fontSize: 14,
    fontWeight: 'bold',
    color: DesignSystem.colors.primary.main,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.black, 0.5),
    justifyContent: 'flex-start',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  menuContent: {
    backgroundColor: DesignSystem.colors.neutral.white,
    marginTop: 80, // Reduced from 100
    marginLeft: DesignSystem.spacing.md,
    marginRight: DesignSystem.spacing.md,
    borderRadius: DesignSystem.borderRadius.lg,
    paddingVertical: DesignSystem.spacing.sm,
    ...DesignSystem.shadows.lg,
    elevation: 8,
  },
  menuItem: {
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.md,
    minHeight: DesignSystem.utils.accessibility.minTouchTarget,
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: DesignSystem.colors.neutral[200],
  },
  menuItemText: {
    ...DesignSystem.typography.body1,
    color: DesignSystem.colors.neutral[900],
    fontWeight: '500',
  },
  lastMenuItem: {
    borderBottomWidth: 0, // Remove border from last item
  },
  logoutMenuItem: {
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.semantic.error, 0.05),
    marginTop: DesignSystem.spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: DesignSystem.colors.neutral[300],
  },
  logoutMenuItemText: {
    color: DesignSystem.colors.semantic.error,
    fontWeight: '600',
  },
  // Confirmation Modal Styles
  confirmationOverlay: {
    flex: 1,
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.black, 0.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmationModal: {
    backgroundColor: DesignSystem.colors.neutral.white,
    borderRadius: DesignSystem.borderRadius.lg,
    padding: DesignSystem.spacing.lg,
    marginHorizontal: DesignSystem.spacing.lg,
    maxWidth: 320,
    ...DesignSystem.shadows.lg,
  },
  confirmationTitle: {
    ...DesignSystem.typography.h3,
    fontWeight: 'bold',
    color: DesignSystem.colors.neutral[900],
    marginBottom: DesignSystem.spacing.sm,
    textAlign: 'center',
  },
  confirmationMessage: {
    ...DesignSystem.typography.body1,
    color: DesignSystem.colors.neutral[700],
    marginBottom: DesignSystem.spacing.lg,
    textAlign: 'center',
  },
  confirmationButtons: {
    flexDirection: 'row',
    gap: DesignSystem.spacing.sm,
  },
  cancelButton: {
    flex: 1,
  },
  confirmButton: {
    flex: 1,
  },
  thermometerButton: {
    padding: DesignSystem.spacing.xs,
    borderRadius: DesignSystem.borderRadius.sm,
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.white, 0.1),
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppHeader;
