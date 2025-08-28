import React from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity, Modal } from 'react-native';
import { Appbar, Avatar, Text as PaperText, IconButton, Badge } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { 
  useEnhancedTheme, 
  useThemeColors, 
  useThemeSpacing, 
  useThemeTextStyles,
  useThemeGradients 
} from '../theme/ThemeHooks';

interface AppHeaderProps {
  // No props needed; all data handled internally
}

const AppHeader: React.FC = () => {
  // Get user data from Redux
  const user = useSelector((state: RootState) => state.user);
  const theme = useEnhancedTheme();
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();
  const gradients = useThemeGradients();
  const { width } = Dimensions.get('window');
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

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      elevation: 8,
      shadowColor: colors.neutral.gray900,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      borderBottomLeftRadius: spacing.lg,
      borderBottomRightRadius: spacing.lg,
    },
    gradientHeader: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      paddingTop: spacing.sm,
      borderBottomLeftRadius: spacing.lg,
      borderBottomRightRadius: spacing.lg,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: spacing.sm,
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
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
      ...textStyles.bodyPrimary,
      fontWeight: '600',
      color: theme.colors.textColors.inverse,
    },
    userAvatar: {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderWidth: 2,
      borderColor: 'rgba(255, 255, 255, 0.3)',
    },
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.brand.primary, theme.colors.brand.secondary]}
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
              iconColor={theme.colors.textColors.inverse}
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
                labelStyle={{ 
                  fontSize: 14, 
                  fontWeight: 'bold', 
                  color: theme.colors.brand.primary 
                }}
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
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}
          onPress={() => setShowMenu(false)}
        >
          <View style={{ flex: 1, justifyContent: 'flex-start' }}>
            <View style={{ backgroundColor: colors.surface, marginTop: 100, marginLeft: 20, marginRight: 80, borderRadius: spacing.lg, paddingVertical: spacing.lg }}>
              {menuItems.map((item: { id: string; title: string; onPress: () => void }) => (
                <TouchableOpacity
                  key={item.id}
                  style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.neutral.gray200 }}
                  onPress={() => {
                    setShowMenu(false);
                    item.onPress();
                  }}
                >
                  <PaperText style={{ ...textStyles.bodyPrimary, color: colors.textColors.primary }}>{item.title}</PaperText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default AppHeader;
