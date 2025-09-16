import { StyleSheet } from 'react-native';
import { DesignSystem } from '../../../theme/DesignSystem';

/**
 * Authentication Feature Styles
 * 
 * This demonstrates feature-specific styling that:
 * 1. Uses design system as foundation
 * 2. Creates feature-specific patterns
 * 3. Shares common styles across feature screens
 */

// Common styles used across all auth screens
export const authCommonStyles = StyleSheet.create({
  // Screen containers
  screenContainer: {
    flex: 1,
    backgroundColor: DesignSystem.colors.neutral.white,
    padding: DesignSystem.spacing.lg,
  },
  
  safeContainer: {
    flex: 1,
    paddingTop: DesignSystem.spacing.md,
  },
  
  // Logo and branding
  logoContainer: {
    alignItems: 'center',
    marginTop: DesignSystem.spacing.xxxl,
    marginBottom: DesignSystem.spacing.xl,
  },
  
  brandText: {
    ...DesignSystem.typography.h1,
    color: DesignSystem.colors.primary.main,
    textAlign: 'center',
    marginTop: DesignSystem.spacing.md,
  },
  
  taglineText: {
    ...DesignSystem.typography.body2,
    color: DesignSystem.colors.neutral[600],
    textAlign: 'center',
    marginTop: DesignSystem.spacing.xs,
  },
  
  // Form sections
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  
  formSection: {
    marginBottom: DesignSystem.spacing.lg,
  },
  
  inputGroup: {
    marginBottom: DesignSystem.spacing.md,
  },
  
  // Action buttons
  primaryAction: {
    ...DesignSystem.components.button.primary,
    marginTop: DesignSystem.spacing.xl,
    marginBottom: DesignSystem.spacing.lg,
  },
  
  secondaryAction: {
    alignItems: 'center',
    paddingVertical: DesignSystem.spacing.md,
  },
  
  // Links and navigation
  forgotPasswordLink: {
    alignSelf: 'flex-end',
    marginTop: DesignSystem.spacing.sm,
    paddingVertical: DesignSystem.spacing.xs,
  },
  
  navigationLink: {
    alignItems: 'center',
    marginTop: DesignSystem.spacing.md,
    paddingVertical: DesignSystem.spacing.sm,
  },
  
  linkText: {
    ...DesignSystem.typography.link,
    color: DesignSystem.colors.primary.main,
  },
  
  // Error and feedback
  errorContainer: {
    backgroundColor: DesignSystem.colors.semantic.errorLight,
    borderColor: DesignSystem.colors.semantic.error,
    borderWidth: 1,
    borderRadius: DesignSystem.borderRadius.md,
    padding: DesignSystem.spacing.md,
    marginBottom: DesignSystem.spacing.md,
  },
  
  errorText: {
    ...DesignSystem.typography.body2,
    color: DesignSystem.colors.semantic.error,
    textAlign: 'center',
  },
  
  successContainer: {
    backgroundColor: DesignSystem.colors.semantic.successLight,
    borderColor: DesignSystem.colors.semantic.success,
    borderWidth: 1,
    borderRadius: DesignSystem.borderRadius.md,
    padding: DesignSystem.spacing.md,
    marginBottom: DesignSystem.spacing.md,
  },
  
  successText: {
    ...DesignSystem.typography.body2,
    color: DesignSystem.colors.semantic.success,
    textAlign: 'center',
  },
});

// Login-specific styles
export const loginStyles = StyleSheet.create({
  welcomeContainer: {
    marginBottom: DesignSystem.spacing.xl,
  },
  
  welcomeTitle: {
    ...DesignSystem.typography.h2,
    color: DesignSystem.colors.neutral[800],
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.sm,
  },
  
  welcomeSubtitle: {
    ...DesignSystem.typography.body1,
    color: DesignSystem.colors.neutral[600],
    textAlign: 'center',
  },
  
  socialLoginContainer: {
    marginBottom: DesignSystem.spacing.lg,
  },
  
  socialButton: {
    ...DesignSystem.components.button.outline,
    marginBottom: DesignSystem.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  
  socialIcon: {
    marginRight: DesignSystem.spacing.sm,
  },
  
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: DesignSystem.spacing.lg,
  },
  
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: DesignSystem.colors.neutral[200],
  },
  
  dividerText: {
    ...DesignSystem.typography.body2,
    color: DesignSystem.colors.neutral[500],
    marginHorizontal: DesignSystem.spacing.md,
  },
});

// Signup-specific styles
export const signupStyles = StyleSheet.create({
  progressContainer: {
    marginBottom: DesignSystem.spacing.xl,
  },
  
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: DesignSystem.spacing.lg,
  },
  
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: DesignSystem.colors.neutral[300],
    marginHorizontal: DesignSystem.spacing.xs,
  },
  
  stepDotActive: {
    backgroundColor: DesignSystem.colors.primary.main,
  },
  
  stepDotCompleted: {
    backgroundColor: DesignSystem.colors.semantic.success,
  },
  
  termsContainer: {
    marginVertical: DesignSystem.spacing.lg,
  },
  
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: DesignSystem.spacing.sm,
  },
  
  checkbox: {
    marginRight: DesignSystem.spacing.sm,
    marginTop: 2, // Align with text
  },
  
  termsText: {
    ...DesignSystem.typography.body2,
    color: DesignSystem.colors.neutral[600],
    flex: 1,
    lineHeight: 20,
  },
});

// Password reset specific styles
export const passwordResetStyles = StyleSheet.create({
  instructionContainer: {
    backgroundColor: DesignSystem.colors.primary[50],
    borderRadius: DesignSystem.borderRadius.md,
    padding: DesignSystem.spacing.lg,
    marginBottom: DesignSystem.spacing.xl,
  },
  
  instructionTitle: {
    ...DesignSystem.typography.h4,
    color: DesignSystem.colors.primary.main,
    marginBottom: DesignSystem.spacing.sm,
  },
  
  instructionText: {
    ...DesignSystem.typography.body2,
    color: DesignSystem.colors.neutral[700],
    lineHeight: 22,
  },
  
  resendContainer: {
    alignItems: 'center',
    marginTop: DesignSystem.spacing.lg,
  },
  
  resendText: {
    ...DesignSystem.typography.body2,
    color: DesignSystem.colors.neutral[600],
    marginBottom: DesignSystem.spacing.sm,
  },
  
  resendButton: {
    paddingVertical: DesignSystem.spacing.sm,
    paddingHorizontal: DesignSystem.spacing.md,
  },
  
  timerText: {
    ...DesignSystem.typography.caption,
    color: DesignSystem.colors.neutral[500],
    marginTop: DesignSystem.spacing.xs,
  },
});

/**
 * Dynamic styles for auth feature
 */
export const authDynamicStyles = {
  getInputStyle: (hasError: boolean, isFocused: boolean) => [
    // Base input style from design system
    DesignSystem.components.input?.default || {
      borderWidth: 1,
      borderRadius: DesignSystem.borderRadius.md,
      paddingHorizontal: DesignSystem.spacing.md,
      paddingVertical: DesignSystem.spacing.sm,
      backgroundColor: DesignSystem.colors.neutral.white,
    },
    // Error state
    hasError && {
      borderColor: DesignSystem.colors.semantic.error,
      backgroundColor: DesignSystem.colors.semantic.errorLight,
    },
    // Focused state
    isFocused && {
      borderColor: DesignSystem.colors.primary.main,
      borderWidth: 2,
    },
    // Default state
    !hasError && !isFocused && {
      borderColor: DesignSystem.colors.neutral[300],
    },
  ],
  
  getButtonStyle: (isLoading: boolean, disabled: boolean) => [
    authCommonStyles.primaryAction,
    disabled && {
      opacity: 0.6,
    },
    isLoading && {
      backgroundColor: DesignSystem.colors.neutral[400],
    },
  ],
};
