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
import { DesignSystem } from '../../theme/DesignSystem';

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
            color={DesignSystem.colors.neutral[500]}
            style={styles.leftIcon}
          />
        )}
        
        <TextInput
          ref={ref}
          style={inputStyle}
          placeholderTextColor={DesignSystem.colors.neutral[500]}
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
              color={DesignSystem.colors.neutral[500]}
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

const styles = StyleSheet.create({
  container: {
    marginBottom: DesignSystem.spacing.md,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: DesignSystem.colors.neutral[900],
    marginBottom: DesignSystem.spacing.xs,
  },
  required: {
    color: DesignSystem.colors.semantic.error,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    backgroundColor: DesignSystem.colors.neutral[50],
    borderWidth: 1,
    borderColor: DesignSystem.colors.neutral[200],
    borderRadius: DesignSystem.borderRadius.md,
    paddingHorizontal: DesignSystem.spacing.md,
    paddingVertical: DesignSystem.spacing.sm,
    fontSize: 16,
    color: DesignSystem.colors.neutral[900],
    minHeight: 48,
  },
  inputSmall: {
    minHeight: 40,
    fontSize: 14,
    paddingHorizontal: DesignSystem.spacing.sm,
    paddingVertical: DesignSystem.spacing.xs,
  },
  inputLarge: {
    minHeight: 56,
    fontSize: 18,
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.md,
  },
  inputError: {
    borderColor: DesignSystem.colors.semantic.error,
    backgroundColor: DesignSystem.colors.semantic.errorLight,
  },
  inputWithLeftIcon: {
    paddingLeft: 48,
  },
  inputWithRightIcon: {
    paddingRight: 48,
  },
  leftIcon: {
    position: 'absolute',
    left: DesignSystem.spacing.md,
    top: '50%',
    transform: [{ translateY: -10 }],
    zIndex: 1,
  },
  rightIcon: {
    position: 'absolute',
    right: DesignSystem.spacing.md,
    top: '50%',
    transform: [{ translateY: -10 }],
    padding: 4,
    zIndex: 1,
  },
  errorText: {
    fontSize: 14,
    color: DesignSystem.colors.semantic.error,
    marginTop: DesignSystem.spacing.xs,
    fontWeight: '500',
  },
  helperText: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[600],
    marginTop: DesignSystem.spacing.xs,
  },
});

export default BFInput;