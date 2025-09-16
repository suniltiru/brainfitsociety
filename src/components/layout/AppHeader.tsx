import React from 'react';
import { View, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Avatar, Text as PaperText, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { DesignSystem } from '../../theme/DesignSystem';

interface AppHeaderProps {
  title?: string;
  showBackButton?: boolean;
  showProfileInfo?: boolean;
  onBackPress?: () => void;
  onMenuPress?: () => void;
  onProfilePress?: () => void;
  onNotificationPress?: () => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBackButton = false,
  showProfileInfo = true,
  onBackPress,
  onMenuPress,
  onProfilePress,
  onNotificationPress,
}) => {
  // Get user data from Redux
  const user = useSelector((state: RootState) => state.user);
  const [showMenu, setShowMenu] = React.useState(false);
  const navigation = require('@react-navigation/native').useNavigation();

  // Common menu items, navigation handled here
  const menuItems = [
    { id: 'profile', title: 'My profile', onPress: () => navigation.navigate('Profile') },
    { id: 'tests', title: 'My tests', onPress: () => navigation.navigate('MyTests') },
    { id: 'thermometer', title: 'My mental thermometer', onPress: () => navigation.navigate('EmotionalThermometer') },
    { id: 'subscriptions', title: 'Invoices & subscriptions', onPress: () => navigation.navigate('MyAccount') },
    { id: 'settings', title: 'Settings', onPress: () => navigation.navigate('Settings') },
    { id: 'logout', title: 'Log out', onPress: () => navigation.navigate('Login') },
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
          {/* Right Section - Welcome Username + User Icon */}
          <View style={styles.rightSection}>
            <View style={styles.welcomeContainer}>
              <PaperText style={styles.welcomeUserText}>
                Welcome {user?.name || 'User'}
              </PaperText>
            </View>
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
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItem}
                  onPress={() => {
                    setShowMenu(false);
                    item.onPress();
                  }}
                >
                  <PaperText style={styles.menuItemText}>{item.title}</PaperText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableOpacity>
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
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  menuContent: {
    backgroundColor: DesignSystem.colors.neutral.white,
    marginTop: 100,
    marginLeft: DesignSystem.spacing.lg,
    marginRight: 80,
    borderRadius: DesignSystem.borderRadius.lg,
    paddingVertical: DesignSystem.spacing.lg,
    ...DesignSystem.shadows.lg,
  },
  menuItem: {
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: DesignSystem.colors.neutral[200],
    minHeight: DesignSystem.utils.accessibility.minTouchTarget,
    justifyContent: 'center',
  },
  menuItemText: {
    ...DesignSystem.typography.body1,
    color: DesignSystem.colors.neutral[900],
  },
});

export default AppHeader;
