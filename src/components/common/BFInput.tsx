/**
 * BFInput - BrainFitSociety Standardized Input Component
 * 
 * Professional, reusable input component with consistent styling
 * and built-in design system integration
 */

import React, { forwardRef } from 'react';
import {
  TextInput,
  TextInputProps,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme';

interface BFInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  variant?: 'default' | 'small' | 'large';
  required?: boolean;
}

const BFInput = forwardRef<TextInput, BFInputProps>(({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  variant = 'default',
  required = false,
  style,
  ...props
}, ref) => {
  const { colors, spacing, borderRadius } = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      marginBottom: spacing.md,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    required: {
      color: colors.semantic.error,
    },
    inputContainer: {
      position: 'relative',
    },
    input: {
      backgroundColor: colors.neutral[50],
      borderWidth: 1,
      borderColor: colors.neutral[200],
      borderRadius: borderRadius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: 16,
      color: colors.neutral[900],
      minHeight: 48,
    },
    inputSmall: {
      minHeight: 40,
      fontSize: 14,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
    },
    inputLarge: {
      minHeight: 56,
      fontSize: 18,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    inputError: {
      borderColor: colors.semantic.error,
      backgroundColor: colors.semantic.errorLight || colors.semantic.error + '20',
    },
    inputWithLeftIcon: {
      paddingLeft: 48,
    },
    inputWithRightIcon: {
      paddingRight: 48,
    },
    leftIcon: {
      position: 'absolute',
      left: spacing.md,
      top: '50%',
      transform: [{ translateY: -10 }],
      zIndex: 1,
    },
    rightIcon: {
      position: 'absolute',
      right: spacing.md,
      top: '50%',
      transform: [{ translateY: -10 }],
      padding: 4,
      zIndex: 1,
    },
    errorText: {
      fontSize: 14,
      color: colors.semantic.error,
      marginTop: spacing.xs,
      fontWeight: '500',
    },
    helperText: {
      fontSize: 14,
      color: colors.neutral[600],
      marginTop: spacing.xs,
    },
  });

  const inputStyle = [
    styles.input,
    variant === 'small' && styles.inputSmall,
    variant === 'large' && styles.inputLarge,
    error && styles.inputError,
    leftIcon && styles.inputWithLeftIcon,
    rightIcon && styles.inputWithRightIcon,
    style,
  ];

  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}
      
      <View style={styles.inputContainer}>
        {leftIcon && (
          <MaterialCommunityIcons
            name={leftIcon as any}
            size={20}
            color={colors.neutral[500]}
            style={styles.leftIcon}
          />
        )}
        
        <TextInput
          ref={ref}
          style={inputStyle}
          placeholderTextColor={colors.neutral[500]}
          {...props}
        />
        
        {rightIcon && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
          >
            <MaterialCommunityIcons
              name={rightIcon as any}
              size={20}
              color={colors.neutral[500]}
            />
          </TouchableOpacity>
        )}
      </View>
      
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
});

BFInput.displayName = 'BFInput';

export default BFInput;