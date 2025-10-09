// Enhanced Change Password Screen - Design-Compliant
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import { Button, Snackbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

import { useAppTheme } from '../../theme/useAppTheme';
import { API_URL } from '../../utils/api';

// Enhanced Secure TextInput Component
const SecureTextInput: React.FC<{
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  isValid?: boolean;
  errorMessage?: string;
  colors: any;
  styles: any;
}> = ({ label, value, onChangeText, placeholder, isValid = true, errorMessage, colors, styles }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={[
        styles.inputWrapper,
        isFocused && styles.inputWrapperFocused,
        !isValid && styles.inputWrapperError,
      ]}>
        <TextInput
          style={styles.textInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.neutral[400]}
          secureTextEntry={!isVisible}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TouchableOpacity
          style={styles.visibilityToggle}
          onPress={() => setIsVisible(!isVisible)}
        >
          <Text style={styles.visibilityIcon}>
            {isVisible ? '🙈' : '👁️'}
          </Text>
        </TouchableOpacity>
      </View>
      {!isValid && errorMessage && (
        <Text style={styles.errorText}>{errorMessage}</Text>
      )}
    </View>
  );
};

const ChangePasswordScreen = () => {
  const navigation = useNavigation();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showSnackbar, setShowSnackbar] = useState(false);

  // Password validation
  const validatePassword = (password: string) => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    return {
      isValid: minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar,
      requirements: {
        minLength,
        hasUpperCase,
        hasLowerCase,
        hasNumber,
        hasSpecialChar,
      }
    };
  };

  const passwordValidation = validatePassword(newPassword);
  const passwordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;

  const canSubmit = currentPassword.length > 0 && 
                   passwordValidation.isValid && 
                   passwordsMatch;

  const handleChangePassword = async () => {
    setError('');
    setSuccess('');
    setLoading(true);

    if (!canSubmit) {
      setError('Please ensure all requirements are met');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/user/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      if (response.ok) {
        setSuccess('Password changed successfully!');
        setShowSnackbar(true);
        // Clear form
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        // Navigate back after delay
        setTimeout(() => {
          navigation.goBack();
        }, 2000);
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to change password');
        setShowSnackbar(true);
      }
    } catch (err) {
      setError('Network error. Please try again.');
      setShowSnackbar(true);
    } finally {
      setLoading(false);
    }
  };

  const renderPasswordRequirement = (met: boolean, text: string) => (
    <View style={styles.requirementItem}>
      <Text style={[styles.requirementIcon, met && styles.requirementMet]}>
        {met ? '✓' : '○'}
      </Text>
      <Text style={[styles.requirementText, met && styles.requirementTextMet]}>
        {text}
      </Text>
    </View>
  );

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary.main, colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Change Password</Text>
            <Text style={styles.headerSubtitle}>
              Create a strong, secure password
            </Text>
          </View>
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Form Card */}
          <View style={styles.formCard}>
            {/* Current Password */}
            <SecureTextInput
              label="Current Password"
              value={currentPassword}
              onChangeText={setCurrentPassword}
              placeholder="Enter your current password"
              colors={colors}
              styles={styles}
            />

            {/* New Password */}
            <SecureTextInput
              label="New Password"
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="Enter your new password"
              isValid={newPassword.length === 0 || passwordValidation.isValid}
              errorMessage={newPassword.length > 0 && !passwordValidation.isValid ? 
                'Password does not meet requirements' : undefined}
              colors={colors}
              styles={styles}
            />

            {/* Password Requirements */}
            {newPassword.length > 0 && (
              <View style={styles.requirementsCard}>
                <Text style={styles.requirementsTitle}>Password Requirements:</Text>
                {renderPasswordRequirement(
                  passwordValidation.requirements.minLength,
                  'At least 8 characters'
                )}
                {renderPasswordRequirement(
                  passwordValidation.requirements.hasUpperCase,
                  'One uppercase letter'
                )}
                {renderPasswordRequirement(
                  passwordValidation.requirements.hasLowerCase,
                  'One lowercase letter'
                )}
                {renderPasswordRequirement(
                  passwordValidation.requirements.hasNumber,
                  'One number'
                )}
                {renderPasswordRequirement(
                  passwordValidation.requirements.hasSpecialChar,
                  'One special character'
                )}
              </View>
            )}

            {/* Confirm Password */}
            <SecureTextInput
              label="Confirm New Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm your new password"
              isValid={confirmPassword.length === 0 || passwordsMatch}
              errorMessage={confirmPassword.length > 0 && !passwordsMatch ? 
                'Passwords do not match' : undefined}
              colors={colors}
              styles={styles}
            />

            {/* Password Match Indicator */}
            {confirmPassword.length > 0 && (
              <View style={[
                styles.matchIndicator,
                passwordsMatch ? styles.matchIndicatorSuccess : styles.matchIndicatorError
              ]}>
                <Text style={[
                  styles.matchText,
                  passwordsMatch ? styles.matchTextSuccess : styles.matchTextError
                ]}>
                  {passwordsMatch ? '✓ Passwords match' : '✗ Passwords do not match'}
                </Text>
              </View>
            )}
          </View>

          {/* Security Tips */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>🔒 Security Tips</Text>
            <View style={styles.tipsList}>
              <Text style={styles.tipItem}>• Use a unique password you don't use elsewhere</Text>
              <Text style={styles.tipItem}>• Consider using a password manager</Text>
              <Text style={styles.tipItem}>• Avoid personal information in passwords</Text>
              <Text style={styles.tipItem}>• Update your password regularly</Text>
            </View>
          </View>

          {/* Submit Button */}
          <View style={styles.actionContainer}>
            <Button
              mode="contained"
              onPress={handleChangePassword}
              loading={loading}
              disabled={!canSubmit || loading}
              style={[styles.submitButton, !canSubmit && styles.submitButtonDisabled]}
              contentStyle={styles.buttonContent}
              buttonColor={canSubmit ? colors.primary.main : colors.neutral[300]}
              textColor={colors.neutral.white}
            >
              {loading ? 'Changing Password...' : 'Change Password'}
            </Button>
          </View>
        </ScrollView>

        {/* Snackbar */}
        <Snackbar
          visible={showSnackbar}
          onDismiss={() => setShowSnackbar(false)}
          duration={4000}
          style={[
            styles.snackbar,
            success ? styles.snackbarSuccess : styles.snackbarError
          ]}
        >
          {success || error}
        </Snackbar>
      </LinearGradient>
    </SafeAreaView>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: colors.neutral.white,
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.neutral.white,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.body2,
    color: colors.neutral.white,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  formCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  inputContainer: {
    marginBottom: spacing.lg,
  },
  inputLabel: {
    ...typography.body2,
    color: colors.neutral[700],
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  inputWrapper: {
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.neutral[200],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputWrapperFocused: {
    borderColor: colors.primary.main,
    backgroundColor: colors.neutral.white,
  },
  inputWrapperError: {
    borderColor: colors.semantic.error,
    backgroundColor: colors.semantic.error + '10',
  },
  textInput: {
    ...typography.body1,
    color: colors.neutral[900],
    flex: 1,
    minHeight: 44,
    textAlignVertical: 'center',
  },
  visibilityToggle: {
    padding: spacing.sm,
  },
  visibilityIcon: {
    fontSize: 18,
  },
  errorText: {
    ...typography.caption,
    color: colors.semantic.error,
    marginTop: spacing.xs,
  },
  requirementsCard: {
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    padding: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  requirementsTitle: {
    ...typography.body2,
    color: colors.neutral[700],
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  requirementIcon: {
    ...typography.body2,
    color: colors.neutral[400],
    marginRight: spacing.sm,
    width: 16,
  },
  requirementMet: {
    color: colors.semantic.success,
  },
  requirementText: {
    ...typography.caption,
    color: colors.neutral[600],
  },
  requirementTextMet: {
    color: colors.neutral[700],
  },
  matchIndicator: {
    borderRadius: 8,
    padding: spacing.sm,
    marginTop: spacing.sm,
  },
  matchIndicatorSuccess: {
    backgroundColor: colors.semantic.success + '15',
  },
  matchIndicatorError: {
    backgroundColor: colors.semantic.error + '15',
  },
  matchText: {
    ...typography.caption,
    textAlign: 'center',
    fontWeight: '600',
  },
  matchTextSuccess: {
    color: colors.semantic.success,
  },
  matchTextError: {
    color: colors.semantic.error,
  },
  tipsCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  tipsTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginBottom: spacing.md,
  },
  tipsList: {
    gap: spacing.sm,
  },
  tipItem: {
    ...typography.body2,
    color: colors.neutral[600],
    lineHeight: 20,
  },
  actionContainer: {
    marginTop: spacing.md,
  },
  submitButton: {
    borderRadius: 12,
    elevation: 0,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  buttonContent: {
    height: 48,
  },
  snackbar: {
    backgroundColor: colors.neutral[800],
  },
  snackbarSuccess: {
    backgroundColor: colors.semantic.success,
  },
  snackbarError: {
    backgroundColor: colors.semantic.error,
  },
});

export default ChangePasswordScreen;
