import React from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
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
  title: string;
  showBackButton?: boolean;
  showProfileInfo?: boolean;
  onBackPress?: () => void;
  onMenuPress?: () => void;
  onProfilePress?: () => void;
  onNotificationPress?: () => void;
}

const AppHeader = ({ 
  title, 
  showBackButton = false, 
  showProfileInfo = true,
  onBackPress,
  onMenuPress,
  onProfilePress,
  onNotificationPress 
}: AppHeaderProps) => {
  const theme = useEnhancedTheme();
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();
  const gradients = useThemeGradients();
  const { width } = Dimensions.get('window');
  
  // Mock user data - replace with actual user selector
  const user = {
    firstName: 'Peter-Jan',
    lastName: 'Smith',
    avatar: null,
    status: 'Premium Member'
  };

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

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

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
              onPress={onMenuPress}
              accessibilityLabel="Open menu"
            />
          </View>
          
          {/* Right Section - Welcome Username + User Icon */}
          <View style={styles.rightSection}>
            <View style={styles.welcomeContainer}>
              <PaperText style={styles.welcomeUserText}>
                Welcome {user.firstName}
              </PaperText>
            </View>
            <TouchableOpacity onPress={onProfilePress}>
              <Avatar.Text
                size={36}
                label={getInitials(user.firstName, user.lastName)}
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
    </View>
  );
};

export default AppHeader;
