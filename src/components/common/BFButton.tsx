/**
 * BFButton - BrainFitSociety Standardized Button Component
 * 
 * Professional, reusable button component with consistent styling
 * and built-in design system integration
 */

import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/useAppTheme';

interface BFButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  leftIcon?: string;
  rightIcon?: string;
  fullWidth?: boolean;
}

const BFButton: React.FC<BFButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = true,
  disabled,
  style,
  ...props
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  const buttonStyle = [
    styles.button,
    styles[`${variant}Button`],
    styles[`${size}Button`],
    fullWidth && styles.fullWidth,
    (disabled || loading) && styles.disabled,
    style,
  ];

  const textStyle = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    (disabled || loading) && styles.disabledText,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      disabled={disabled || loading}
      {...props}
    >
      <View style={styles.content}>
        {loading && (
          <ActivityIndicator
            size={size === 'large' ? 'large' : 'small'}
            color={variant === 'primary' ? colors.neutral.white : colors.primary.main}
            style={styles.loader}
          />
        )}
        
        {!loading && leftIcon && (
          <MaterialCommunityIcons
            name={leftIcon as any}
            size={size === 'large' ? 24 : size === 'small' ? 16 : 20}
            color={variant === 'primary' ? colors.neutral.white : colors.primary.main}
            style={styles.leftIcon}
          />
        )}
        
        <Text style={textStyle}>
          {loading ? 'Loading...' : title}
        </Text>
        
        {!loading && rightIcon && (
          <MaterialCommunityIcons
            name={rightIcon as any}
            size={size === 'large' ? 24 : size === 'small' ? 16 : 20}
            color={variant === 'primary' ? colors.neutral.white : colors.primary.main}
            style={styles.rightIcon}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  button: {
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  loader: {
    marginRight: spacing.xs,
  },
  leftIcon: {
    marginRight: spacing.xs,
  },
  rightIcon: {
    marginLeft: spacing.xs,
  },
  
  // Variant Styles
  primaryButton: {
    backgroundColor: colors.primary.main,
  },
  secondaryButton: {
    backgroundColor: colors.secondary.main,
  },
  accentButton: {
    backgroundColor: colors.accent.main,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderColor: colors.primary.main,
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  
  // Text Styles
  primaryText: {
    color: colors.neutral.white,
  },
  secondaryText: {
    color: colors.neutral.white,
  },
  accentText: {
    color: colors.neutral.white,
  },
  outlineText: {
    color: colors.primary.main,
  },
  ghostText: {
    color: colors.primary.main,
  },
  
  // Size Styles
  smallButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    minHeight: 36,
  },
  mediumButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    minHeight: 48,
  },
  largeButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    minHeight: 56,
  },
  
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
  
  // Disabled State
  disabled: {
    opacity: 0.6,
  },
  disabledText: {
    opacity: 0.8,
  },
});

export default BFButton;