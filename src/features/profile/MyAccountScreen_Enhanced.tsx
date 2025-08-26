// Enhanced My Account Screen - Design-Compliant
import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity,
  SafeAreaView,
  Switch,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Colors, Typography, Spacing } from '../../theme/EnhancedDesignSystem';
import type { RootStackParamList } from '../../types';

interface MenuItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  onPress: () => void;
  showArrow?: boolean;
}

interface SettingsToggle {
  id: string;
  title: string;
  description: string;
  value: boolean;
  onToggle: (value: boolean) => void;
}

const MyAccountScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  // Mock user data - would come from Redux/API
  const user = {
    firstName: 'Peter-Jan',
    lastName: 'Doe',
    email: 'peter-jan@example.com',
    phone: '+31 6 12345678',
    memberSince: '2024-01-15',
    subscription: {
      type: '3 Months Premium',
      status: 'Active',
      expiryDate: '2025-11-20',
      amount: '€60',
      nextBilling: '2025-11-20'
    }
  };

  const accountMenuItems: MenuItem[] = [
    {
      id: 'profile',
      title: 'Profile Information',
      description: 'Edit your personal details',
      icon: '👤',
      onPress: () => navigation.navigate('Profile'),
      showArrow: true,
    },
    {
      id: 'password',
      title: 'Change Password',
      description: 'Update your account password',
      icon: '🔒',
      onPress: () => navigation.navigate('ChangePassword'),
      showArrow: true,
    },
    {
      id: 'subscription',
      title: 'Subscription Details',
      description: 'Manage your premium subscription',
      icon: '💎',
      onPress: () => navigation.navigate('Subscription'),
      showArrow: true,
    },
    {
      id: 'tests',
      title: 'My Test History',
      description: 'View and download your assessments',
      icon: '📋',
      onPress: () => navigation.navigate('MyTests'),
      showArrow: true,
    },
    {
      id: 'favorites',
      title: 'Favorites',
      description: 'Your saved content and bookmarks',
      icon: '❤️',
      onPress: () => navigation.navigate('Favorites'),
      showArrow: true,
    },
  ];

  const securitySettings: SettingsToggle[] = [
    {
      id: 'notifications',
      title: 'Push Notifications',
      description: 'Receive wellness reminders and updates',
      value: notificationsEnabled,
      onToggle: setNotificationsEnabled,
    },
    {
      id: 'twofa',
      title: 'Two-Factor Authentication',
      description: 'Extra security for your account',
      value: twoFAEnabled,
      onToggle: setTwoFAEnabled,
    },
    {
      id: 'biometrics',
      title: 'Biometric Login',
      description: 'Use fingerprint or face ID',
      value: biometricsEnabled,
      onToggle: setBiometricsEnabled,
    },
    {
      id: 'marketing',
      title: 'Marketing Communications',
      description: 'Receive wellness tips and offers',
      value: marketingEnabled,
      onToggle: setMarketingEnabled,
    },
  ];

  const renderMenuItem = (item: MenuItem) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemIcon}>
        <Text style={styles.menuItemIconText}>{item.icon}</Text>
      </View>
      <View style={styles.menuItemContent}>
        <Text style={styles.menuItemTitle}>{item.title}</Text>
        <Text style={styles.menuItemDescription}>{item.description}</Text>
      </View>
      {item.showArrow && (
        <Text style={styles.menuItemArrow}>→</Text>
      )}
    </TouchableOpacity>
  );

  const renderSettingsToggle = (setting: SettingsToggle) => (
    <View key={setting.id} style={styles.settingsItem}>
      <View style={styles.settingsContent}>
        <Text style={styles.settingsTitle}>{setting.title}</Text>
        <Text style={styles.settingsDescription}>{setting.description}</Text>
      </View>
      <Switch
        value={setting.value}
        onValueChange={setting.onToggle}
        trackColor={{ 
          false: Colors.neutral[300], 
          true: Colors.primary.main + '40' 
        }}
        thumbColor={setting.value ? Colors.primary.main : Colors.neutral[500]}
        ios_backgroundColor={Colors.neutral[300]}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary.main, Colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Account</Text>
          <Text style={styles.headerSubtitle}>
            Manage your profile and preferences
          </Text>
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* User Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </Text>
              </View>
            </View>
            
            <View style={styles.userInfo}>
              <Text style={styles.userName}>
                {user.firstName} {user.lastName}
              </Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <Text style={styles.userPhone}>{user.phone}</Text>
              <Text style={styles.memberSince}>
                Member since {new Date(user.memberSince).toLocaleDateString()}
              </Text>
            </View>
          </View>

          {/* Subscription Status */}
          <View style={styles.subscriptionCard}>
            <View style={styles.subscriptionHeader}>
              <Text style={styles.subscriptionIcon}>💎</Text>
              <Text style={styles.subscriptionTitle}>Premium Subscription</Text>
            </View>
            
            <View style={styles.subscriptionDetails}>
              <View style={styles.subscriptionRow}>
                <Text style={styles.subscriptionLabel}>Plan:</Text>
                <Text style={styles.subscriptionValue}>{user.subscription.type}</Text>
              </View>
              <View style={styles.subscriptionRow}>
                <Text style={styles.subscriptionLabel}>Status:</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{user.subscription.status}</Text>
                </View>
              </View>
              <View style={styles.subscriptionRow}>
                <Text style={styles.subscriptionLabel}>Next Billing:</Text>
                <Text style={styles.subscriptionValue}>
                  {new Date(user.subscription.nextBilling).toLocaleDateString()}
                </Text>
              </View>
              <View style={styles.subscriptionRow}>
                <Text style={styles.subscriptionLabel}>Amount:</Text>
                <Text style={styles.subscriptionValueBold}>{user.subscription.amount}</Text>
              </View>
            </View>
          </View>

          {/* Account Settings */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Account Settings</Text>
            {accountMenuItems.map(renderMenuItem)}
          </View>

          {/* Privacy & Security */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Privacy & Security</Text>
            {securitySettings.map(renderSettingsToggle)}
          </View>

          {/* Quick Actions */}
          <View style={styles.actionsCard}>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('Subscription')}
              style={styles.primaryButton}
              contentStyle={styles.buttonContent}
              buttonColor={Colors.primary.main}
              textColor={Colors.neutral.white}
            >
              Manage Subscription
            </Button>

            <Button
              mode="outlined"
              onPress={() => navigation.navigate('Profile')}
              style={styles.outlineButton}
              contentStyle={styles.buttonContent}
              buttonColor="transparent"
              textColor={Colors.primary.main}
            >
              Edit Profile
            </Button>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.neutral.white,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    ...Typography.body2,
    color: Colors.neutral.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  profileCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    ...Typography.h2,
    color: Colors.neutral.white,
    fontWeight: 'bold',
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    ...Typography.h2,
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  userEmail: {
    ...Typography.body1,
    color: Colors.neutral[600],
    marginBottom: Spacing.xs,
  },
  userPhone: {
    ...Typography.body2,
    color: Colors.neutral[500],
    marginBottom: Spacing.xs,
  },
  memberSince: {
    ...Typography.caption,
    color: Colors.neutral[400],
  },
  subscriptionCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  subscriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  subscriptionIcon: {
    fontSize: 24,
    marginRight: Spacing.sm,
  },
  subscriptionTitle: {
    ...Typography.h3,
    color: Colors.neutral[900],
  },
  subscriptionDetails: {
    gap: Spacing.md,
  },
  subscriptionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subscriptionLabel: {
    ...Typography.body2,
    color: Colors.neutral[600],
  },
  subscriptionValue: {
    ...Typography.body2,
    color: Colors.neutral[900],
  },
  subscriptionValueBold: {
    ...Typography.body1,
    color: Colors.neutral[900],
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: Colors.semantic.success + '20',
    borderRadius: 12,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  statusText: {
    ...Typography.caption,
    color: Colors.semantic.success,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.neutral[900],
    marginBottom: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary.main + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuItemIconText: {
    fontSize: 18,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    ...Typography.body1,
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  menuItemDescription: {
    ...Typography.caption,
    color: Colors.neutral[500],
  },
  menuItemArrow: {
    ...Typography.h3,
    color: Colors.neutral[400],
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  settingsContent: {
    flex: 1,
    marginRight: Spacing.md,
  },
  settingsTitle: {
    ...Typography.body1,
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  settingsDescription: {
    ...Typography.caption,
    color: Colors.neutral[500],
  },
  actionsCard: {
    gap: Spacing.md,
  },
  primaryButton: {
    borderRadius: 12,
    elevation: 0,
  },
  outlineButton: {
    borderRadius: 12,
    borderColor: Colors.primary.main,
    borderWidth: 2,
  },
  buttonContent: {
    height: 48,
  },
});

export default MyAccountScreen;
