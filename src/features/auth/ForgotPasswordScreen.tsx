// Enhanced Forgot Password Screen - Design-Compliant Password Recovery
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';

const { width } = Dimensions.get('window');

type ForgotPasswordStep = 'email' | 'verification' | 'reset' | 'success';

const ForgotPasswordScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  const [currentStep, setCurrentStep] = useState<ForgotPasswordStep>('email');
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    code?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const validateEmail = (): boolean => {
    const newErrors: typeof errors = {};
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateCode = (): boolean => {
    const newErrors: typeof errors = {};
    
    if (!verificationCode.trim()) {
      newErrors.code = 'Verification code is required';
    } else if (verificationCode.length !== 6) {
      newErrors.code = 'Code must be 6 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePasswordReset = (): boolean => {
    const newErrors: typeof errors = {};
    
    if (!newPassword.trim()) {
      newErrors.password = 'New password is required';
    } else if (newPassword.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }
    
    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendCode = async () => {
    if (!validateEmail()) return;
    
    setIsLoading(true);
    try {
      // Simulate sending verification code
      await new Promise(resolve => setTimeout(resolve, 1500));
      setCurrentStep('verification');
      Alert.alert('Code Sent', 'Check your email for the verification code.');
    } catch (error) {
      Alert.alert('Error', 'Failed to send verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!validateCode()) return;
    
    setIsLoading(true);
    try {
      // Simulate code verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCurrentStep('reset');
    } catch (error) {
      Alert.alert('Error', 'Invalid verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!validatePasswordReset()) return;
    
    setIsLoading(true);
    try {
      // Simulate password reset
      await new Promise(resolve => setTimeout(resolve, 1500));
      setCurrentStep('success');
    } catch (error) {
      Alert.alert('Error', 'Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (currentStep === 'email') {
      navigation.goBack();
    } else if (currentStep === 'verification') {
      setCurrentStep('email');
    } else if (currentStep === 'reset') {
      setCurrentStep('verification');
    }
  };

  const handleBackToLogin = () => {
    navigation.navigate('Login');
  };

  const renderEmailStep = () => (
    <>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Reset Your Password</Text>
        <Text style={styles.stepDescription}>
          Enter your email address and we'll send you a verification code to reset your password.
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email Address</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            placeholder="Enter your email"
            style={styles.textInput}
            mode="outlined"
            error={!!errors.email}
            theme={{
              colors: {
                primary: colors.primary.main,
                outline: errors.email ? colors.semantic.error : colors.neutral[300],
              },
            }}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
        </View>

        <Button
          mode="contained"
          onPress={handleSendCode}
          loading={isLoading}
          disabled={!email.trim() || isLoading}
          style={styles.primaryButton}
          contentStyle={styles.buttonContent}
          buttonColor={colors.primary.main}
          textColor={colors.neutral.white}
        >
          Send Verification Code
        </Button>
      </View>
    </>
  );

  const renderVerificationStep = () => (
    <>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Enter Verification Code</Text>
        <Text style={styles.stepDescription}>
          We've sent a 6-digit code to{'\n'}
          <Text style={styles.emailHighlight}>{email}</Text>
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Verification Code</Text>
          <TextInput
            value={verificationCode}
            onChangeText={setVerificationCode}
            keyboardType="number-pad"
            placeholder="Enter 6-digit code"
            maxLength={6}
            style={styles.textInput}
            mode="outlined"
            error={!!errors.code}
            theme={{
              colors: {
                primary: colors.primary.main,
                outline: errors.code ? colors.semantic.error : colors.neutral[300],
              },
            }}
          />
          {errors.code && <Text style={styles.errorText}>{errors.code}</Text>}
        </View>

        <Button
          mode="contained"
          onPress={handleVerifyCode}
          loading={isLoading}
          disabled={verificationCode.length !== 6 || isLoading}
          style={styles.primaryButton}
          contentStyle={styles.buttonContent}
          buttonColor={colors.primary.main}
          textColor={colors.neutral.white}
        >
          Verify Code
        </Button>

        <TouchableOpacity 
          style={styles.resendContainer}
          onPress={handleSendCode}
        >
          <Text style={styles.resendText}>
            Didn't receive the code?{' '}
            <Text style={styles.linkText}>Resend</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );

  const renderResetStep = () => (
    <>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Create New Password</Text>
        <Text style={styles.stepDescription}>
          Your new password must be different from your previous password.
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>New Password</Text>
          <TextInput
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry={!showNewPassword}
            placeholder="Enter new password"
            style={styles.textInput}
            mode="outlined"
            error={!!errors.password}
            right={
              <TextInput.Icon 
                icon={showNewPassword ? "eye-off" : "eye"} 
                onPress={() => setShowNewPassword(!showNewPassword)}
              />
            }
            theme={{
              colors: {
                primary: colors.primary.main,
                outline: errors.password ? colors.semantic.error : colors.neutral[300],
              },
            }}
          />
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Confirm New Password</Text>
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            placeholder="Confirm new password"
            style={styles.textInput}
            mode="outlined"
            error={!!errors.confirmPassword}
            right={
              <TextInput.Icon 
                icon={showConfirmPassword ? "eye-off" : "eye"} 
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            }
            theme={{
              colors: {
                primary: colors.primary.main,
                outline: errors.confirmPassword ? colors.semantic.error : colors.neutral[300],
              },
            }}
          />
          {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
        </View>

        <Button
          mode="contained"
          onPress={handleResetPassword}
          loading={isLoading}
          disabled={!newPassword.trim() || !confirmPassword.trim() || isLoading}
          style={styles.primaryButton}
          contentStyle={styles.buttonContent}
          buttonColor={colors.primary.main}
          textColor={colors.neutral.white}
        >
          Reset Password
        </Button>
      </View>
    </>
  );

  const renderSuccessStep = () => (
    <>
      <View style={styles.stepContent}>
        <View style={styles.successIcon}>
          <Text style={styles.successIconText}>✓</Text>
        </View>
        <Text style={styles.stepTitle}>Password Reset Successful!</Text>
        <Text style={styles.stepDescription}>
          Your password has been successfully reset. You can now sign in with your new password.
        </Text>

        <Button
          mode="contained"
          onPress={handleBackToLogin}
          style={styles.primaryButton}
          contentStyle={styles.buttonContent}
          buttonColor={colors.primary.main}
          textColor={colors.neutral.white}
        >
          Back to Sign In
        </Button>
      </View>
    </>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'email':
        return renderEmailStep();
      case 'verification':
        return renderVerificationStep();
      case 'reset':
        return renderResetStep();
      case 'success':
        return renderSuccessStep();
      default:
        return renderEmailStep();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary.main, colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <KeyboardAvoidingView 
          style={styles.keyboardView} 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              {currentStep !== 'success' && (
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                  <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
              )}
              <View style={styles.headerContent}>
                <View style={styles.logoContainer}>
                  <Text style={styles.logoIcon}>🔐</Text>
                </View>
              </View>
            </View>

            {/* Progress Indicator */}
            {currentStep !== 'success' && (
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  {['email', 'verification', 'reset'].map((step, index) => (
                    <View
                      key={step}
                      style={[
                        styles.progressStep,
                        ['email', 'verification', 'reset'].indexOf(currentStep) >= index && styles.progressStepActive,
                      ]}
                    />
                  ))}
                </View>
              </View>
            )}

            {/* Form Container */}
            <View style={styles.formContainer}>
              {renderCurrentStep()}
            </View>

            {/* Footer */}
            {currentStep === 'email' && (
              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  Remember your password?{' '}
                  <Text 
                    style={styles.linkText}
                    onPress={handleBackToLogin}
                  >
                    Sign In
                  </Text>
                </Text>
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
  },
  header: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  backButtonText: {
    fontSize: 20,
    color: colors.neutral.white,
    fontWeight: '600',
  },
  headerContent: {
    alignItems: 'center',
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.neutral.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  logoIcon: {
    fontSize: 32,
  },
  progressContainer: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  progressBar: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  progressStep: {
    width: 60,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.neutral.white + '30',
  },
  progressStepActive: {
    backgroundColor: colors.neutral.white,
  },
  formContainer: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  stepContent: {
    alignItems: 'center',
  },
  stepTitle: {
    ...typography.h2,
    color: colors.neutral[900],
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  stepDescription: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  emailHighlight: {
    color: colors.primary.main,
    fontWeight: '600',
  },
  inputGroup: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  inputLabel: {
    ...typography.body2,
    fontWeight: '600',
    color: colors.neutral[700],
    marginBottom: spacing.sm,
  },
  textInput: {
    backgroundColor: colors.neutral[50],
    fontSize: 16,
  },
  errorText: {
    ...typography.caption,
    color: colors.semantic.error,
    marginTop: spacing.xs,
  },
  primaryButton: {
    width: '100%',
    borderRadius: 12,
    marginTop: spacing.md,
    elevation: 0,
  },
  buttonContent: {
    height: 48,
  },
  resendContainer: {
    marginTop: spacing.lg,
  },
  resendText: {
    ...typography.body2,
    color: colors.neutral[600],
    textAlign: 'center',
  },
  linkText: {
    color: colors.primary.main,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.semantic.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  successIconText: {
    fontSize: 32,
    color: colors.neutral.white,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  footerText: {
    ...typography.body2,
    color: colors.neutral.white,
    opacity: 0.9,
  },
});

export default ForgotPasswordScreen;
