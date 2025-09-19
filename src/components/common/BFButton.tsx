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
import { DesignSystem } from '../../theme/DesignSystem';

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
            color={variant === 'primary' ? DesignSystem.colors.neutral.white : DesignSystem.colors.primary.main}
            style={styles.loader}
          />
        )}
        
        {!loading && leftIcon && (
          <MaterialCommunityIcons
            name={leftIcon as any}
            size={size === 'large' ? 24 : size === 'small' ? 16 : 20}
            color={variant === 'primary' ? DesignSystem.colors.neutral.white : DesignSystem.colors.primary.main}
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
            color={variant === 'primary' ? DesignSystem.colors.neutral.white : DesignSystem.colors.primary.main}
            style={styles.rightIcon}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: DesignSystem.borderRadius.md,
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
    marginRight: DesignSystem.spacing.xs,
  },
  leftIcon: {
    marginRight: DesignSystem.spacing.xs,
  },
  rightIcon: {
    marginLeft: DesignSystem.spacing.xs,
  },
  
  // Variant Styles
  primaryButton: {
    backgroundColor: DesignSystem.colors.primary.main,
  },
  secondaryButton: {
    backgroundColor: DesignSystem.colors.secondary.main,
  },
  accentButton: {
    backgroundColor: DesignSystem.colors.accent.main,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderColor: DesignSystem.colors.primary.main,
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  
  // Text Styles
  primaryText: {
    color: DesignSystem.colors.neutral.white,
  },
  secondaryText: {
    color: DesignSystem.colors.neutral.white,
  },
  accentText: {
    color: DesignSystem.colors.neutral.white,
  },
  outlineText: {
    color: DesignSystem.colors.primary.main,
  },
  ghostText: {
    color: DesignSystem.colors.primary.main,
  },
  
  // Size Styles
  smallButton: {
    paddingHorizontal: DesignSystem.spacing.md,
    paddingVertical: DesignSystem.spacing.xs,
    minHeight: 36,
  },
  mediumButton: {
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.sm,
    minHeight: 48,
  },
  largeButton: {
    paddingHorizontal: DesignSystem.spacing.xl,
    paddingVertical: DesignSystem.spacing.md,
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