import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Drawer, Divider, Avatar, Text as PaperText, List } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

interface SideMenuProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
  currentRoute?: string;
}

const SideMenu = ({ visible, onClose, onNavigate, currentRoute }: SideMenuProps) => {
  const { theme } = useThemeMode();

  // Mock user data - replace with actual user selector
  const user = {
    firstName: 'Peter-Jan',
    lastName: 'Doe',
    email: 'peter-jan@example.com',
    avatar: null
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface,
    },
    headerSection: {
      height: 180,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    avatar: {
      marginBottom: 12,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    welcomeText: {
      fontSize: 16,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      opacity: 0.9,
      marginBottom: 4,
    },
    nameText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      marginBottom: 4,
    },
    emailText: {
      fontSize: 14,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      opacity: 0.8,
    },
    menuSection: {
      flex: 1,
      paddingTop: 8,
    },
    menuItem: {
      paddingHorizontal: 20,
      paddingVertical: 12,
    },
    activeMenuItem: {
      backgroundColor: theme.colors.primary + '20',
      borderRightWidth: 3,
      borderRightColor: theme.colors.primary,
    },
    menuTitle: {
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
    },
    activeMenuTitle: {
      color: theme.colors.primary,
      fontWeight: 'bold',
    },
    menuDescription: {
      fontSize: 12,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      opacity: 0.7,
      marginTop: 2,
    },
    divider: {
      marginVertical: 8,
      marginHorizontal: 16,
    },
    logoutSection: {
      paddingBottom: 20,
      paddingHorizontal: 16,
    },
    logoutItem: {
      backgroundColor: theme.colors.error + '10',
      borderRadius: theme.roundness,
      marginHorizontal: 4,
    },
  });

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const menuItems = [
    {
      key: 'Profile',
      title: 'My Profile',
      description: 'Personal information & settings',
      icon: 'account',
      screen: 'Profile'
    },
    {
      key: 'MyTests',
      title: 'My Tests',
      description: 'View completed tests & progress',
      icon: 'clipboard-list',
      screen: 'MyTests'
    },
    {
      key: 'EmotionalThermometer',
      title: 'Emotional Thermometer',
      description: 'Track your emotional state',
      icon: 'thermometer',
      screen: 'EmotionalThermometer'
    },
    {
      key: 'Invoices',
      title: 'Invoices & Subscriptions',
      description: 'Billing & subscription management',
      icon: 'receipt',
      screen: 'Invoices'
    },
    {
      key: 'Settings',
      title: 'Settings',
      description: 'App preferences & notifications',
      icon: 'cog',
      screen: 'Settings'
    }
  ];

  return (
    <Drawer.Section style={styles.container}>
      {/* User Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerSection}
      >
        <Avatar.Text
          size={60}
          label={getInitials(user.firstName, user.lastName)}
          style={styles.avatar}
          labelStyle={{ fontSize: 20, fontWeight: 'bold' }}
        />
        <PaperText style={styles.welcomeText}>Welcome</PaperText>
        <PaperText style={styles.nameText}>{user.firstName} {user.lastName}</PaperText>
        <PaperText style={styles.emailText}>{user.email}</PaperText>
      </LinearGradient>

      {/* Menu Items */}
      <ScrollView style={styles.menuSection} showsVerticalScrollIndicator={false}>
        {menuItems.map((item, index) => (
          <List.Item
            key={item.key}
            title={item.title}
            description={item.description}
            left={props => <List.Icon {...props} icon={item.icon} />}
            onPress={() => {
              onNavigate(item.screen);
              onClose();
            }}
            style={[
              styles.menuItem,
              currentRoute === item.screen && styles.activeMenuItem
            ]}
            titleStyle={[
              styles.menuTitle,
              currentRoute === item.screen && styles.activeMenuTitle
            ]}
            descriptionStyle={styles.menuDescription}
          />
        ))}
        
        <Divider style={styles.divider} />
        
        {/* Logout */}
        <View style={styles.logoutSection}>
          <List.Item
            title="Log Out"
            description="Sign out of your account"
            left={props => <List.Icon {...props} icon="logout" color={theme.colors.error} />}
            onPress={() => {
              // TODO: Implement logout logic
              onNavigate('Login');
              onClose();
            }}
            style={styles.logoutItem}
            titleStyle={{ color: theme.colors.error, fontWeight: 'bold' }}
            descriptionStyle={styles.menuDescription}
          />
        </View>
      </ScrollView>
    </Drawer.Section>
  );
};

export default SideMenu;
