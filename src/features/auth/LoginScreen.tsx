// Professional Modern LoginScreen - Clean UX/UI Implementation
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '../../services/ServiceSwitcher';
import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';
import { useAppSnackbar } from '../../hooks/useAppSnackbar';

const { width, height } = Dimensions.get('window');

const LoginScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { login, state } = useAuth();
  
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { showError } = useAppSnackbar();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Handle 2FA navigation when state changes
  useEffect(() => {
    if (state.requires2FA) {
      navigation.navigate('TwoFactorAuth', {
        method: (state.twoFAMethod || 'sms') as 'sms' | 'totp' | 'email',
        phone: state.twoFAUserPhone,
        email: state.twoFAUserEmail,
        isSetup: false,
      });
    }
  }, [state.requires2FA, state.twoFAMethod, state.twoFAUserPhone, state.twoFAUserEmail, navigation]);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      showError('Please enter both email and password');
      return;
    }
    
    setIsLoading(true);
    try {
      await login({ email: email.trim(), password });
    } catch (error: any) {
      showError('Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = email.trim() && password.trim() && !isLoading;

  // Dynamic styles using theme values
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral.white,
    },
    keyboardView: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: spacing.lg,
      justifyContent: 'space-between',
      minHeight: height,
    },
    header: {
      alignItems: 'center',
      paddingTop: height * 0.08,
      paddingBottom: spacing.xl,
    },
    logoContainer: {
      width: 80,
      height: 80,
      borderRadius: 20,
      backgroundColor: colors.neutral[50],
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.lg,
      marginTop: spacing.md,
      shadowColor: colors.primary.main,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 8,
    },
    title: {
      ...typography.h1,
      color: colors.neutral[900],
      marginBottom: spacing.xs,
      textAlign: 'center',
    },
    subtitle: {
      ...typography.body1,
      color: colors.neutral[600],
      textAlign: 'center',
    },
    form: {
      flex: 1,
      justifyContent: 'center',
      paddingVertical: spacing.lg,
    },
    inputGroup: {
      marginBottom: spacing.lg,
    },
    label: {
      ...typography.body1,
      fontWeight: '600',
      color: colors.neutral[700],
      marginBottom: spacing.xs,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      borderColor: colors.neutral[200],
      borderWidth: 1,
      paddingHorizontal: spacing.md,
      minHeight: 56,
    },
    inputIcon: {
      marginRight: spacing.sm,
    },
    input: {
      flex: 1,
      ...typography.body1,
      color: colors.neutral[900],
    },
    eyeButton: {
      padding: spacing.xs,
      position: 'absolute',
      right: spacing.md,
    },
    loginButton: {
      backgroundColor: colors.primary.main,
      borderRadius: 12,
      minHeight: 56,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: spacing.xs,
      shadowColor: colors.primary.main,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 6,
    },
    loginButtonDisabled: {
      backgroundColor: colors.neutral[400],
    },
    loginButtonText: {
      ...typography.button,
      color: colors.neutral.white,
    },
    testButton: {
      marginTop: spacing.md,
      paddingVertical: spacing.sm,
      alignItems: 'center',
    },
    testButtonText: {
      ...typography.caption,
      color: colors.primary.main,
      textDecorationLine: 'underline',
    },
    footer: {
      alignItems: 'center',
      paddingBottom: spacing.xl,
    },
    linkButton: {
      paddingVertical: spacing.sm,
      marginBottom: spacing.lg,
    },
    linkText: {
      ...typography.body1,
      color: colors.primary.main,
      fontWeight: '500',
    },
    signupSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    signupPrompt: {
      ...typography.body1,
      color: colors.neutral[600],
    },
    signupLink: {
      ...typography.body1,
      color: colors.primary.main,
      fontWeight: '600',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Clean Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <MaterialCommunityIcons name="brain" size={48} color={colors.primary.main} />
            </View>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to your account</Text>
          </View>

          {/* Clean Form */}
          <View style={styles.form}>
            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons 
                  name="email-outline" 
                  size={20} 
                  color={colors.neutral[500]} 
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor={colors.neutral[400]}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  editable={!isLoading}
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons 
                  name="lock-outline" 
                  size={20} 
                  color={colors.neutral[500]} 
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, { paddingRight: 50 }]}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={colors.neutral[400]}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password"
                  editable={!isLoading}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  <MaterialCommunityIcons
                    name={showPassword ? "eye-off" : "eye"}
                    size={20}
                    color={colors.neutral[500]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, !isFormValid && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={!isFormValid}
            >
              {isLoading ? (
                <ActivityIndicator color={colors.neutral.white} size="small" />
              ) : (
                <Text style={styles.loginButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Quick Test Login */}
            <TouchableOpacity
              style={styles.testButton}
              onPress={() => {
                setEmail('admin@brainfitsociety.com');
                setPassword('admin');
              }}
              disabled={isLoading}
            >
              <Text style={styles.testButtonText}>Use Test Account</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity 
              onPress={() => navigation.navigate('ForgotPassword')}
              disabled={isLoading}
              style={styles.linkButton}
            >
              <Text style={styles.linkText}>Forgot Password?</Text>
            </TouchableOpacity>
            
            <View style={styles.signupSection}>
              <Text style={styles.signupPrompt}>Don't have an account? </Text>
              <TouchableOpacity 
                onPress={() => navigation.navigate('Register')}
                disabled={isLoading}
              >
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
