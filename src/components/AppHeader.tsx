import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Appbar, Avatar, Text as PaperText, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeMode } from '../app/ThemeContext';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

interface AppHeaderProps {
  title: string;
  showBackButton?: boolean;
  showProfileInfo?: boolean;
  onBackPress?: () => void;
  onMenuPress?: () => void;
  onProfilePress?: () => void;
}

const AppHeader = ({ 
  title, 
  showBackButton = false, 
  showProfileInfo = true,
  onBackPress,
  onMenuPress,
  onProfilePress 
}: AppHeaderProps) => {
  const { theme } = useThemeMode();
  const { width } = Dimensions.get('window');
  
  // Mock user data - replace with actual user selector
  const user = {
    firstName: 'Peter-Jan',
    lastName: 'Doe',
    avatar: null
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.surface,
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    gradientHeader: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: showProfileInfo ? 8 : 0,
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    rightSection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      marginLeft: showBackButton ? 8 : 0,
    },
    profileSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    welcomeSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    avatar: {
      marginRight: 12,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    welcomeText: {
      fontSize: 16,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      opacity: 0.9,
    },
    nameText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
    },
    profileLabel: {
      fontSize: 12,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      opacity: 0.8,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    profileButton: {
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      borderRadius: theme.roundness,
    },
  });

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientHeader}
      >
        {/* Top Row - Title and Navigation */}
        <View style={styles.topRow}>
          <View style={styles.leftSection}>
            {showBackButton && (
              <IconButton
                icon="arrow-left"
                iconColor="#FFFFFF"
                size={24}
                onPress={onBackPress}
                accessibilityLabel="Go back"
              />
            )}
            <PaperText style={styles.title}>{title}</PaperText>
          </View>
          
          <View style={styles.rightSection}>
            {onMenuPress && (
              <IconButton
                icon="menu"
                iconColor="#FFFFFF"
                size={24}
                onPress={onMenuPress}
                accessibilityLabel="Open menu"
              />
            )}
          </View>
        </View>

        {/* Profile Section */}
        {showProfileInfo && (
          <View style={styles.profileSection}>
            <View style={styles.welcomeSection}>
              <Avatar.Text
                size={40}
                label={getInitials(user.firstName, user.lastName)}
                style={styles.avatar}
                labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
              />
              <View>
                <PaperText style={styles.welcomeText}>Welcome</PaperText>
                <PaperText style={styles.nameText}>{user.firstName}</PaperText>
              </View>
            </View>
            
            <IconButton
              icon="account-circle"
              iconColor="#FFFFFF"
              size={24}
              style={styles.profileButton}
              onPress={onProfilePress}
              accessibilityLabel="View profile"
            />
          </View>
        )}
        
        {showProfileInfo && (
          <PaperText style={styles.profileLabel}>YOUR PROFILE</PaperText>
        )}
      </LinearGradient>
    </View>
  );
};

export default AppHeader;
