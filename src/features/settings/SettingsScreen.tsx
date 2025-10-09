// Modern Professional SettingsScreen - Clean UX/UI Implementation
import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Switch,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';
import { useAuth } from '../../services/ServiceSwitcher';
import { NotificationService } from '../../services/notification/NotificationService';

const { width } = Dimensions.get('window');

interface SettingsScreenProps {}

type SettingsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

const SettingsScreen: React.FC<SettingsScreenProps> = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const { logout, user } = useAuth();
  const { isDark, toggleTheme, colors, spacing, typography, borderRadius, shadows, theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  // Settings state
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load notification preferences on mount
  useEffect(() => {
    loadNotificationPreferences();
  }, []);

  const loadNotificationPreferences = async () => {
    try {
      const notificationService = NotificationService.getInstance();
      const response = await notificationService.getPreferences();
      if (response.success && response.data) {
        setNotificationsEnabled(response.data.preferences.pushNotifications);
      }
    } catch (error) {
      console.warn('Failed to load notification preferences:', error);
    }
  };

  const updateNotificationPreferences = async (enabled: boolean) => {
    try {
      setLoading(true);
      const notificationService = NotificationService.getInstance();
      await notificationService.updatePreferences({
        pushNotifications: enabled,
      });
      setNotificationsEnabled(enabled);
      
      Alert.alert(
        'Preferences Updated',
        `Push notifications have been ${enabled ? 'enabled' : 'disabled'}.`
      );
    } catch (error) {
      console.error('Failed to update notification preferences:', error);
      Alert.alert('Error', 'Failed to update notification preferences. Please try again.');
      // Revert the change
      setNotificationsEnabled(!enabled);
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricsToggle = async (enabled: boolean) => {
    if (enabled) {
      Alert.alert(
        'Biometric Authentication',
        'This feature will be available in a future update. Biometric authentication will allow you to sign in using your fingerprint or face ID.',
        [{ text: 'OK' }]
      );
    } else {
      setBiometricsEnabled(false);
    }
  };

  const handleThemeToggle = () => {
    toggleTheme();
    const newMode = isDark ? 'Light' : 'Dark';
    // Small feedback to user
    setTimeout(() => {
      Alert.alert('Theme Changed', `Switched to ${newMode} mode`);
    }, 100);
  };

  // Dynamic styles based on current theme
  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: 16,
      padding: spacing.xs,
      shadowColor: isDark ? colors.neutral[100] : colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 8,
      elevation: 2,
      borderWidth: 1,
      borderColor: isDark ? colors.neutral[700] : colors.neutral[100],
    },
    settingTitle: {
      ...typography.body1,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: 2,
    },
    settingSubtitle: {
      ...typography.caption,
      color: isDark ? colors.neutral[400] : colors.neutral[600],
    },
    sectionTitle: {
      ...typography.h3,
      color: isDark ? colors.neutral[300] : colors.neutral[700],
      marginBottom: spacing.md,
      fontWeight: '600',
    },
    dangerCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: 16,
      padding: spacing.xs,
      shadowColor: colors.semantic.error,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 2,
      borderWidth: 1,
      borderColor: colors.semantic.error + '20',
    },
  });

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out of your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: logout },
      ]
    );
  };

  const handle2FASetup = () => {
    navigation.navigate('TwoFactorAuth', { 
      isSetup: true, 
      method: 'sms',
      email: user?.email,
      phone: user?.phoneNumber 
    });
  };

  const handleProfileEdit = () => {
    navigation.navigate('Profile');
  };

  const handleSupport = () => {
    Alert.alert('Help & Support', 'Contact our support team at support@brainfitsociety.com');
  };

  const handlePrivacy = () => {
    Alert.alert('Privacy Policy', 'Our privacy policy protects your data and ensures confidentiality.');
  };

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xl }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
          <View style={styles.logoContainer}>
            <MaterialCommunityIcons name="cog" size={32} color={colors.primary.main} />
          </View>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Manage your account and preferences</Text>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Account</Text>
          <View style={dynamicStyles.card}>
            <TouchableOpacity style={styles.settingItem} onPress={handleProfileEdit}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary.main + '15' }]}>
                  <MaterialCommunityIcons name="account-edit" size={20} color={colors.primary.main} />
                </View>
                <View style={styles.settingText}>
                  <Text style={dynamicStyles.settingTitle}>Edit Profile</Text>
                  <Text style={dynamicStyles.settingSubtitle}>Update your personal information</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.neutral[400]} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handle2FASetup}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: twoFactorEnabled ? colors.semantic.success + '15' : colors.semantic.warning + '15' }]}>
                  <MaterialCommunityIcons name="shield-check" size={20} color={twoFactorEnabled ? colors.semantic.success : colors.semantic.warning} />
                </View>
                <View style={styles.settingText}>
                  <Text style={dynamicStyles.settingTitle}>Two-Factor Authentication</Text>
                  <Text style={dynamicStyles.settingSubtitle}>{twoFactorEnabled ? 'Enabled' : 'Not configured'}</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.neutral[400]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Preferences</Text>
          <View style={dynamicStyles.card}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.semantic.info + '15' }]}>
                  <MaterialCommunityIcons name="bell" size={20} color={colors.semantic.info} />
                </View>
                <View style={styles.settingText}>
                  <Text style={dynamicStyles.settingTitle}>Push Notifications</Text>
                  <Text style={dynamicStyles.settingSubtitle}>Receive app notifications</Text>
                </View>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={updateNotificationPreferences}
                trackColor={{ false: colors.neutral[300], true: colors.primary.main + '50' }}
                thumbColor={notificationsEnabled ? colors.primary.main : colors.neutral[500]}
                ios_backgroundColor={colors.neutral[300]}
                disabled={loading}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.neutral[600] + '15' }]}>
                  <MaterialCommunityIcons name="theme-light-dark" size={20} color={colors.neutral[600]} />
                </View>
                <View style={styles.settingText}>
                  <Text style={dynamicStyles.settingTitle}>Dark Mode</Text>
                  <Text style={dynamicStyles.settingSubtitle}>{isDark ? 'Dark theme enabled' : 'Switch to dark theme'}</Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={handleThemeToggle}
                trackColor={{ false: colors.neutral[300], true: colors.primary.main + '50' }}
                thumbColor={isDark ? colors.primary.main : colors.neutral[500]}
                ios_backgroundColor={colors.neutral[300]}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.secondary.main + '15' }]}>
                  <MaterialCommunityIcons name="fingerprint" size={20} color={colors.secondary.main} />
                </View>
                <View style={styles.settingText}>
                  <Text style={dynamicStyles.settingTitle}>Biometric Login</Text>
                  <Text style={dynamicStyles.settingSubtitle}>Use fingerprint or face ID</Text>
                </View>
              </View>
              <Switch
                value={biometricsEnabled}
                onValueChange={handleBiometricsToggle}
                trackColor={{ false: colors.neutral[300], true: colors.primary.main + '50' }}
                thumbColor={biometricsEnabled ? colors.primary.main : colors.neutral[500]}
                ios_backgroundColor={colors.neutral[300]}
              />
            </View>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Support</Text>
          <View style={dynamicStyles.card}>
            <TouchableOpacity style={styles.settingItem} onPress={handleSupport}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.accent.main + '15' }]}>
                  <MaterialCommunityIcons name="help-circle" size={20} color={colors.accent.main} />
                </View>
                <View style={styles.settingText}>
                  <Text style={dynamicStyles.settingTitle}>Help & Support</Text>
                  <Text style={dynamicStyles.settingSubtitle}>Get help and contact support</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.neutral[400]} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handlePrivacy}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary.main + '15' }]}>
                  <MaterialCommunityIcons name="shield-account" size={20} color={colors.primary.main} />
                </View>
                <View style={styles.settingText}>
                  <Text style={dynamicStyles.settingTitle}>Privacy Policy</Text>
                  <Text style={dynamicStyles.settingSubtitle}>View our privacy policy</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.neutral[400]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <View style={dynamicStyles.dangerCard}>
            <TouchableOpacity style={styles.dangerItem} onPress={handleLogout}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.semantic.error + '15' }]}>
                  <MaterialCommunityIcons name="logout" size={20} color={colors.semantic.error} />
                </View>
                <View style={styles.settingText}>
                  <Text style={[dynamicStyles.settingTitle, styles.dangerText]}>Sign Out</Text>
                  <Text style={dynamicStyles.settingSubtitle}>Sign out of your account</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.semantic.error} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Clean, Professional Styles with DesignSystem
const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.white,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  
  // Header
  header: {
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  logoContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    shadowColor: colors.primary.main,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    ...typography.h1,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
  },
  
  // Sections
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.neutral[700],
    marginBottom: spacing.md,
    fontWeight: '600',
  },
  
  // Cards
  card: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.xs,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: colors.neutral[100],
  },
  dangerCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.xs,
    shadowColor: colors.semantic.error,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: colors.semantic.error + '20',
  },
  
  // Setting Items
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 64,
  },
  dangerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 64,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.neutral[900],
    marginBottom: 2,
  },
  settingSubtitle: {
    ...typography.caption,
    color: colors.neutral[600],
  },
  dangerText: {
    color: colors.semantic.error,
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral[100],
    marginHorizontal: spacing.md,
  },
});

export default SettingsScreen;