// SettingsScreen - Design Asset Compliant
// Based on design-64 from categorized/profile/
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
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { 
  DesignAssetColors, 
  DesignAssetTypography, 
  DesignAssetLayout,
  DesignAssetComponents 
} from '../../theme/DesignAssetSystem';
import type { RootStackParamList } from '../../types';

const SettingsScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);

  const SettingItem = ({ 
    title, 
    hasToggle = false, 
    toggleValue = false, 
    onToggle,
    onPress,
    isDestructive = false 
  }: {
    title: string;
    hasToggle?: boolean;
    toggleValue?: boolean;
    onToggle?: (value: boolean) => void;
    onPress?: () => void;
    isDestructive?: boolean;
  }) => (
    <TouchableOpacity 
      style={[
        styles.settingItem,
        isDestructive && styles.destructiveItem
      ]}
      onPress={onPress}
      disabled={hasToggle}
    >
      <Text style={[
        styles.settingTitle,
        isDestructive && styles.destructiveText
      ]}>
        {title}
      </Text>
      
      {hasToggle && onToggle && (
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>On</Text>
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
            trackColor={{ 
              false: DesignAssetColors.background.gray, 
              true: DesignAssetColors.teal.primary 
            }}
            thumbColor={toggleValue ? DesignAssetColors.background.white : DesignAssetColors.background.white}
            style={styles.switch}
          />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignAssetColors.teal.gradient}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>Welcome Peter-Jan</Text>
          </View>
          
          <TouchableOpacity style={styles.profileButton}>
            <View style={styles.profileIcon}>
              <Text style={styles.profileIconText}>👤</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Page Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.pageTitle}>Settings</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Settings Card */}
          <View style={styles.settingsCard}>
            {/* Notifications Setting */}
            <SettingItem
              title="Notifications"
              hasToggle
              toggleValue={notificationsEnabled}
              onToggle={setNotificationsEnabled}
            />
            
            {/* 2FA Setting */}
            <SettingItem
              title="2FA"
              hasToggle
              toggleValue={twoFAEnabled}
              onToggle={setTwoFAEnabled}
            />
          </View>

          {/* Action Buttons Card */}
          <View style={styles.actionsCard}>
            <SettingItem
              title="About Brainfitsociety"
              onPress={() => {
                // Navigate to about page
                console.log('Navigate to About');
              }}
            />
            
            <SettingItem
              title="Terms & conditions"
              onPress={() => {
                // Navigate to terms
                console.log('Navigate to Terms');
              }}
            />
          </View>

          {/* Destructive Actions Card */}
          <View style={styles.destructiveCard}>
            <SettingItem
              title="Remove account"
              isDestructive
              onPress={() => {
                // Handle account removal
                console.log('Remove account');
              }}
            />
          </View>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity 
            style={styles.homeButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.homeIcon}>🏠</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignAssetColors.teal.primary,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingTop: DesignAssetLayout.spacing.md,
    height: 80,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 24,
    color: DesignAssetColors.text.white,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  welcomeText: {
    ...DesignAssetTypography.styles.bodyLarge,
    color: DesignAssetColors.text.white,
    fontWeight: '500',
  },
  profileButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DesignAssetColors.background.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIconText: {
    fontSize: 16,
  },
  titleContainer: {
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.md,
  },
  pageTitle: {
    ...DesignAssetTypography.styles.headerMedium,
    color: DesignAssetColors.text.white,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingTop: DesignAssetLayout.spacing.md,
  },
  settingsCard: {
    ...DesignAssetComponents.contentCard,
    marginBottom: DesignAssetLayout.spacing.md,
  },
  actionsCard: {
    ...DesignAssetComponents.contentCard,
    marginBottom: DesignAssetLayout.spacing.md,
  },
  destructiveCard: {
    ...DesignAssetComponents.contentCard,
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: DesignAssetLayout.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: DesignAssetColors.background.gray,
  },
  destructiveItem: {
    borderBottomWidth: 0,
  },
  settingTitle: {
    ...DesignAssetTypography.styles.bodyLarge,
    flex: 1,
  },
  destructiveText: {
    color: DesignAssetColors.status.error,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DesignAssetLayout.spacing.sm,
  },
  toggleLabel: {
    ...DesignAssetTypography.styles.bodyMedium,
    color: DesignAssetColors.text.secondary,
  },
  switch: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
  },
  bottomNav: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: DesignAssetLayout.spacing.lg,
  },
  homeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: DesignAssetColors.background.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...DesignAssetLayout.shadows.button,
  },
  homeIcon: {
    fontSize: 24,
  },
});

export default SettingsScreen;
