import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Drawer, Divider, Avatar, Text as PaperText } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/useAppTheme';
import { LinearGradient } from 'expo-linear-gradient';
import { useBackgroundTheme } from '../../utils/backgroundTheme';

interface SideMenuProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
  currentRoute?: string;
}

const SideMenu = ({ visible, onClose, onNavigate, currentRoute }: SideMenuProps) => {
  const { colors, spacing, typography, borderRadius, shadows, isDark } = useAppTheme();
  const { getCurrentGradient } = useBackgroundTheme();

  // Mock user data - replace with actual user selector
  const user = {
    firstName: 'Peter-Jan',
    lastName: 'Doe',
    email: 'peter-jan@example.com',
    avatar: null
  };

  const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral.white,
    },
    headerSection: {
      paddingTop: 60,
      paddingBottom: 30,
      paddingHorizontal: 24,
      alignItems: 'center',
    },
    avatar: {
      marginBottom: 16,
      backgroundColor: colors.neutral.white + "40",
      elevation: 4,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    avatarLabel: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.neutral.white,
    },
    welcomeText: {
      fontSize: 14,
      color: colors.neutral.white,
      opacity: 0.9,
      marginBottom: 4,
      fontWeight: '500',
    },
    nameText: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.neutral.white,
      marginBottom: 6,
      textAlign: 'center',
    },
    emailText: {
      fontSize: 13,
      color: colors.neutral.white,
      opacity: 0.8,
      textAlign: 'center',
    },
    menuSection: {
      flex: 1,
      paddingTop: 20,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingVertical: 16,
      marginHorizontal: 12,
      marginVertical: 2,
      borderRadius: 12,
      backgroundColor: 'transparent',
    },
    activeMenuItem: {
      backgroundColor: colors.primary.main + "1A",
      borderWidth: 1,
      borderColor: colors.primary.main + "33",
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 10,
      backgroundColor: colors.neutral[100],
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
    },
    activeIconContainer: {
      backgroundColor: colors.primary[50],
    },
    menuTextContainer: {
      flex: 1,
    },
    menuTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.neutral[900],
      marginBottom: 2,
    },
    activeMenuTitle: {
      color: colors.primary.main,
      fontWeight: '700',
    },
    menuDescription: {
      fontSize: 13,
      color: colors.neutral[600],
      lineHeight: 18,
    },
    divider: {
      marginVertical: 16,
      marginHorizontal: 24,
      backgroundColor: colors.neutral[200],
    },
    logoutSection: {
      paddingBottom: 30,
      paddingHorizontal: 12,
    },
    logoutItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingVertical: 16,
      borderRadius: 12,
      backgroundColor: colors.semantic.error + "0D",
      borderWidth: 1,
      borderColor: colors.semantic.error + "1A",
    },
    logoutIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 10,
      backgroundColor: colors.semantic.error + "1A",
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
    },
    logoutTextContainer: {
      flex: 1,
    },
    logoutTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.semantic.error,
      marginBottom: 2,
    },
    logoutDescription: {
      fontSize: 13,
      color: colors.neutral[600],
      lineHeight: 18,
    },
  });

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const menuItems = [
    {
      key: 'Profile',
      title: 'My Profile',
      description: 'Personal info & preferences',
      icon: 'account-circle',
      screen: 'Profile'
    },
    {
      key: 'MyTests',
      title: 'Test Results',
      description: 'View your assessment history',
      icon: 'clipboard-text',
      screen: 'MyTests'
    },
    {
      key: 'EmotionalThermometer',
      title: 'Mental Thermometer',
      description: 'Track emotional wellness',
      icon: 'thermometer',
      screen: 'EmotionalThermometer'
    },
    {
      key: 'MyAccount',
      title: 'Billing & Plans',
      description: 'Manage subscriptions',
      icon: 'credit-card',
      screen: 'MyAccount'
    },
    {
      key: 'Settings',
      title: 'Settings',
      description: 'App preferences & privacy',
      icon: 'cog',
      screen: 'Settings'
    }
  ];

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <View style={styles.container}>
      {/* Modern User Header */}
      <LinearGradient
        colors={getCurrentGradient(isDark)}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerSection}
      >
        <Avatar.Text
          size={70}
          label={getInitials(user.firstName, user.lastName)}
          style={styles.avatar}
          labelStyle={styles.avatarLabel}
        />
        <PaperText style={styles.welcomeText}>Welcome back</PaperText>
        <PaperText style={styles.nameText}>{user.firstName} {user.lastName}</PaperText>
        <PaperText style={styles.emailText}>{user.email}</PaperText>
      </LinearGradient>

      {/* Modern Menu Items */}
      <ScrollView style={styles.menuSection} showsVerticalScrollIndicator={false}>
        {menuItems.map((item, index) => {
          const isActive = currentRoute === item.screen;
          
          return (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.menuItem,
                isActive && styles.activeMenuItem
              ]}
              onPress={() => {
                onNavigate(item.screen);
                onClose();
              }}
              activeOpacity={0.7}
            >
              <View style={[
                styles.iconContainer,
                isActive && styles.activeIconContainer
              ]}>
                <MaterialCommunityIcons
                  name={item.icon as any}
                  size={22}
                  color={isActive ? colors.primary.main : colors.neutral[600]}
                />
              </View>
              <View style={styles.menuTextContainer}>
                <PaperText style={[
                  styles.menuTitle,
                  isActive && styles.activeMenuTitle
                ]}>
                  {item.title}
                </PaperText>
                <PaperText style={styles.menuDescription}>
                  {item.description}
                </PaperText>
              </View>
            </TouchableOpacity>
          );
        })}
        
        <Divider style={styles.divider} />
        
        {/* Modern Logout */}
        <View style={styles.logoutSection}>
          <TouchableOpacity
            style={styles.logoutItem}
            onPress={() => {
              // Pass 'Logout' to trigger the logout confirmation in AppHeader
              onNavigate('Logout');
              onClose();
            }}
            activeOpacity={0.7}
          >
            <View style={styles.logoutIconContainer}>
              <MaterialCommunityIcons
                name="logout"
                size={22}
                color={colors.semantic.error}
              />
            </View>
            <View style={styles.logoutTextContainer}>
              <PaperText style={styles.logoutTitle}>
                Sign Out
              </PaperText>
              <PaperText style={styles.logoutDescription}>
                Sign out of your account
              </PaperText>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SideMenu;
