import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme/useAppTheme';

interface BFButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  gradient?: string[];
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const BFButton: React.FC<BFButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  gradient,
  disabled = false,
  icon,
  fullWidth = false,
  style,
  textStyle,
}) => {
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();
  
  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    contentContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconContainer: {
      marginRight: spacing.sm,
    },
  });
  
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      height: size === 'sm' ? 36 : size === 'lg' ? 56 : 48,
      paddingHorizontal: size === 'sm' ? spacing.md : size === 'lg' ? spacing.xl : spacing.lg,
      paddingVertical: size === 'sm' ? spacing.sm : spacing.md,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      opacity: disabled ? 0.6 : 1,
      ...{shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3},
    };

    if (fullWidth) {
      baseStyle.width = '100%';
    }

    switch (variant) {
      case 'outline':
        return {
          ...baseStyle,
          borderWidth: 2,
          borderColor: colors.primary.main,
          backgroundColor: 'transparent',
        };
      case 'ghost':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          shadowOpacity: 0,
          elevation: 0,
        };
      default:
        return baseStyle;
    }
  };

  const getTextStyle = () => {
    const baseTextStyle = {
      ...typography.button,
      fontSize: size === 'sm' ? 14 : size === 'lg' ? 18 : 16,
    };

    switch (variant) {
      case 'primary':
        return { ...baseTextStyle, color: colors.neutral.white };
      case 'secondary':
        return { ...baseTextStyle, color: colors.neutral.white };
      case 'outline':
        return { ...baseTextStyle, color: colors.primary.main };
      case 'ghost':
        return { ...baseTextStyle, color: colors.neutral[700] };
      default:
        return { ...baseTextStyle, color: colors.neutral.white };
    }
  };

  const getGradient = (): [string, string] => {
    if (gradient && gradient.length >= 2) return [gradient[0], gradient[1]];
    switch (variant) {
      case 'primary':
        return [colors.primary.main, colors.primary.main];
      case 'secondary':
        return [colors.secondary.main, colors.secondary.main];
      default:
        return [colors.primary.main, colors.primary.main];
    }
  };

  const renderContent = () => (
    <View style={styles.contentContainer}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={[getTextStyle(), textStyle]}>{title}</Text>
    </View>
  );

  if (variant === 'outline' || variant === 'ghost') {
    return (
      <TouchableOpacity
        style={[getButtonStyle(), style]}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
      >
        {renderContent()}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={getGradient()}
        style={[getButtonStyle()]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {renderContent()}
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default BFButton;
