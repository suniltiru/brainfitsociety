import React from 'react';
import { View, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { Text, Badge } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '../../theme/useAppTheme';
import type { RootState } from '../../store/store';
import ModernAppLogo from './ModernAppLogo';

interface MinimalHeaderProps {
  title?: string;
  showTitle?: boolean;
  showLogo?: boolean;
  onProfilePress?: () => void;
  onNotificationPress?: () => void;
  backgroundColor?: string;
  variant?: 'light' | 'dark' | 'transparent' | 'overlay';
}

const MinimalHeader: React.FC<MinimalHeaderProps> = ({
  title,
  showTitle = false,
  showLogo = true,
  onProfilePress,
  onNotificationPress,
  backgroundColor,
  variant = 'light'
}) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { colors, spacing, typography, shadows } = useAppTheme();
  
  // Get user info from Redux store
  const user = useSelector((state: RootState) => state.user);
  
  // Mock notifications count - in a real app this would come from a notifications slice
  const unreadCount = 3; // This would be from state.notifications.unreadCount or similar

  // Determine colors based on variant
  const getVariantColors = () => {
    switch (variant) {
      case 'dark':
        return {
          background: backgroundColor || colors.neutral.black,
          text: colors.neutral.white,
          icon: colors.neutral.white,
          border: colors.neutral[800]
        };
      case 'transparent':
      case 'overlay':
        return {
          background: backgroundColor || 'transparent',
          text: colors.neutral[900],
          icon: colors.neutral[700],
          border: 'transparent'
        };
      default: // light
        return {
          background: backgroundColor || colors.neutral.white,
          text: colors.neutral[900],
          icon: colors.neutral[600],
          border: colors.neutral[200]
        };
    }
  };

  const variantColors = getVariantColors();

  // Default handlers
  const handleProfilePress = onProfilePress || (() => {
    console.log('🙋‍♂️ Profile button pressed');
    // @ts-ignore - navigation might have this route
    navigation.navigate('Profile' as never);
  });

  const handleNotificationPress = onNotificationPress || (() => {
    console.log('🔔 Notifications button pressed');
    // @ts-ignore - navigation might have this route
    navigation.navigate('Notifications' as never);
  });

  const styles = StyleSheet.create({
    container: {
      backgroundColor: variantColors.background,
      paddingTop: insets.top,
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.md,
      borderBottomWidth: variant === 'transparent' || variant === 'overlay' ? 0 : 1,
      borderBottomColor: variantColors.border,
      ...(variant !== 'transparent' && variant !== 'overlay' && shadows.sm),
      ...(variant === 'overlay' && {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }),
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 48,
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    centerSection: {
      flex: 2,
      alignItems: 'center',
    },
    rightSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      flex: 1,
    },
    profileButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primary.main + '10',
      alignItems: 'center',
      justifyContent: 'center',
    },
    notificationButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: spacing.sm,
      position: 'relative',
    },
    title: {
      ...typography.headlineSmall,
      color: variantColors.text,
      fontWeight: '600',
    },
    badge: {
      position: 'absolute',
      top: 2,
      right: 2,
      minWidth: 18,
      height: 18,
    },
  });

  return (
    <>
      <StatusBar 
        barStyle={variant === 'dark' ? 'light-content' : 'dark-content'} 
        backgroundColor={variantColors.background}
        translucent={variant === 'transparent' || variant === 'overlay'}
      />
      <View style={styles.container}>
        <View style={styles.content}>
          {/* Left Section - Profile */}
          <View style={styles.leftSection}>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={handleProfilePress}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="account-circle"
                size={24}
                color={colors.primary.main}
              />
            </TouchableOpacity>
          </View>

          {/* Center Section - Logo or Title */}
          <View style={styles.centerSection}>
            {showLogo && !showTitle && (
              <ModernAppLogo 
                size={32} 
                variant={variant === 'dark' ? 'monochrome' : 'default'}
                showGradient={variant !== 'dark'}
              />
            )}
            {showTitle && title && (
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
            )}
          </View>

          {/* Right Section - Notifications */}
          <View style={styles.rightSection}>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={handleNotificationPress}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="bell-outline"
                size={24}
                color={variantColors.icon}
              />
              {unreadCount > 0 && (
                <Badge
                  style={styles.badge}
                  size={18}
                >
                  {unreadCount > 99 ? '99+' : unreadCount.toString()}
                </Badge>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
};

export default MinimalHeader;