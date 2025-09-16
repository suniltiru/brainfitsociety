import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem } from '../../theme/DesignSystem';

interface EnhancedButtonProps {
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

export const EnhancedButton: React.FC<EnhancedButtonProps> = ({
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
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      height: size === 'sm' ? 36 : size === 'lg' ? 56 : 48,
      paddingHorizontal: size === 'sm' ? DesignSystem.spacing.md : size === 'lg' ? DesignSystem.spacing.xl : DesignSystem.spacing.lg,
      paddingVertical: size === 'sm' ? DesignSystem.spacing.sm : DesignSystem.spacing.md,
      borderRadius: DesignSystem.borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      opacity: disabled ? 0.6 : 1,
      ...DesignSystem.shadows.md,
    };

    if (fullWidth) {
      baseStyle.width = '100%';
    }

    switch (variant) {
      case 'outline':
        return {
          ...baseStyle,
          borderWidth: 2,
          borderColor: DesignSystem.colors.primary.main,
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
      ...DesignSystem.typography.button,
      fontSize: size === 'sm' ? 14 : size === 'lg' ? 18 : 16,
    };

    switch (variant) {
      case 'primary':
        return { ...baseTextStyle, color: DesignSystem.colors.neutral.white };
      case 'secondary':
        return { ...baseTextStyle, color: DesignSystem.colors.neutral.white };
      case 'outline':
        return { ...baseTextStyle, color: DesignSystem.colors.primary.main };
      case 'ghost':
        return { ...baseTextStyle, color: DesignSystem.colors.neutral[700] };
      default:
        return { ...baseTextStyle, color: DesignSystem.colors.neutral.white };
    }
  };

  const getGradient = (): [string, string] => {
    if (gradient && gradient.length >= 2) return [gradient[0], gradient[1]];
    switch (variant) {
      case 'primary':
        return DesignSystem.colors.gradients.primary;
      case 'secondary':
        return DesignSystem.colors.gradients.secondary;
      default:
        return DesignSystem.colors.gradients.primary;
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

const styles = StyleSheet.create({
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: DesignSystem.spacing.sm,
  },
});

export default EnhancedButton;
