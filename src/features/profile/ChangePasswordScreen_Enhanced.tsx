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

import { Colors, Typography, Spacing } from '../../theme/EnhancedDesignSystem';
import { API_URL } from '../../utils/api';

// Enhanced Secure TextInput Component
const SecureTextInput: React.FC<{
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  isValid?: boolean;
  errorMessage?: string;
}> = ({ label, value, onChangeText, placeholder, isValid = true, errorMessage }) => {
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
          placeholderTextColor={Colors.neutral[400]}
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

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary.main, Colors.primary.light]}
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
              buttonColor={canSubmit ? Colors.primary.main : Colors.neutral[300]}
              textColor={Colors.neutral.white}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: Colors.neutral.white,
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.neutral.white,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    ...Typography.body2,
    color: Colors.neutral.white,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  formCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    ...Typography.body2,
    color: Colors.neutral[700],
    marginBottom: Spacing.sm,
    fontWeight: '600',
  },
  inputWrapper: {
    backgroundColor: Colors.neutral[50],
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputWrapperFocused: {
    borderColor: Colors.primary.main,
    backgroundColor: Colors.neutral.white,
  },
  inputWrapperError: {
    borderColor: Colors.semantic.error,
    backgroundColor: Colors.semantic.error + '10',
  },
  textInput: {
    ...Typography.body1,
    color: Colors.neutral[900],
    flex: 1,
    minHeight: 44,
    textAlignVertical: 'center',
  },
  visibilityToggle: {
    padding: Spacing.sm,
  },
  visibilityIcon: {
    fontSize: 18,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.semantic.error,
    marginTop: Spacing.xs,
  },
  requirementsCard: {
    backgroundColor: Colors.neutral[50],
    borderRadius: 12,
    padding: Spacing.md,
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  requirementsTitle: {
    ...Typography.body2,
    color: Colors.neutral[700],
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  requirementIcon: {
    ...Typography.body2,
    color: Colors.neutral[400],
    marginRight: Spacing.sm,
    width: 16,
  },
  requirementMet: {
    color: Colors.semantic.success,
  },
  requirementText: {
    ...Typography.caption,
    color: Colors.neutral[600],
  },
  requirementTextMet: {
    color: Colors.neutral[700],
  },
  matchIndicator: {
    borderRadius: 8,
    padding: Spacing.sm,
    marginTop: Spacing.sm,
  },
  matchIndicatorSuccess: {
    backgroundColor: Colors.semantic.success + '15',
  },
  matchIndicatorError: {
    backgroundColor: Colors.semantic.error + '15',
  },
  matchText: {
    ...Typography.caption,
    textAlign: 'center',
    fontWeight: '600',
  },
  matchTextSuccess: {
    color: Colors.semantic.success,
  },
  matchTextError: {
    color: Colors.semantic.error,
  },
  tipsCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  tipsTitle: {
    ...Typography.h3,
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  tipsList: {
    gap: Spacing.sm,
  },
  tipItem: {
    ...Typography.body2,
    color: Colors.neutral[600],
    lineHeight: 20,
  },
  actionContainer: {
    marginTop: Spacing.md,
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
    backgroundColor: Colors.neutral[800],
  },
  snackbarSuccess: {
    backgroundColor: Colors.semantic.success,
  },
  snackbarError: {
    backgroundColor: Colors.semantic.error,
  },
});

export default ChangePasswordScreen;
