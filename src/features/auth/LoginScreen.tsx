// LoginScreen - Adobe XD Design Implementation with Correct Colors
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useAuth } from '../../contexts/AuthContext';
import { DesignSystem } from '../../theme/DesignSystem';
import type { RootStackParamList } from '../../types';
import { useAppSnackbar } from '../../hooks/useAppSnackbar';
import BrandHeader from '../../components/layout/BrandHeader';

const LoginScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { login, state } = useAuth();
  const { showError } = useAppSnackbar();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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
      showError('validation');
      return;
    }

    try {
      await login({ email, password });
      // 2FA navigation will be handled by useEffect when state changes
    } catch (error) {
      showError('unauthorized');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignSystem.colors.gradients.primary}
        style={styles.gradient}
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
            {/* Professional Login Card */}
            <View style={styles.loginCard}>
              {/* Brand Header */}
              <BrandHeader />

              {/* Welcome Text */}
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>Welcome Back</Text>
                <Text style={styles.welcomeSubtitle}>Sign in to continue your wellness journey</Text>
              </View>

              {/* Login Form */}
              <View style={styles.formContainer}>
                {/* Email Input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Email Address</Text>
                  <View style={styles.inputContainer}>
                    <MaterialCommunityIcons 
                      name="email-outline" 
                      size={20} 
                      color={DesignSystem.colors.primary.main}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Enter your email"
                      placeholderTextColor={DesignSystem.colors.neutral[400]}
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                </View>

                {/* Password Input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Password</Text>
                  <View style={styles.inputContainer}>
                    <MaterialCommunityIcons 
                      name="lock-outline" 
                      size={20} 
                      color={DesignSystem.colors.primary.main}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Enter your password"
                      placeholderTextColor={DesignSystem.colors.neutral[400]}
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      style={styles.eyeIcon}
                      onPress={() => setShowPassword((prev) => !prev)}
                    >
                      <MaterialCommunityIcons
                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                        size={20}
                        color={DesignSystem.colors.neutral[500]}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Login Button */}
                <TouchableOpacity 
                  style={[styles.loginButton, state.isLoading && styles.buttonDisabled]}
                  onPress={handleLogin}
                  disabled={state.isLoading}
                >
                  <Text style={styles.loginButtonText}>
                    {state.isLoading ? 'Signing In...' : 'Sign In'}
                  </Text>
                </TouchableOpacity>

                {/* Forgot Password */}
                <TouchableOpacity 
                  style={styles.forgotPasswordContainer}
                  onPress={() => navigation.navigate('ForgotPassword')}
                >
                  <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
                </TouchableOpacity>
              </View>

              {/* Register Link */}
              <View style={styles.registerContainer}>
                <Text style={styles.registerText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                  <Text style={styles.registerLink}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

// Professional Login Styles using StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignSystem.colors.primary.main,
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center' as const,
    padding: DesignSystem.spacing.lg,
  },
  loginCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: DesignSystem.spacing.xl,
    marginHorizontal: DesignSystem.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  welcomeSection: {
    alignItems: 'center' as const,
    marginBottom: DesignSystem.spacing.xl,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: DesignSystem.colors.neutral[900],
    textAlign: 'center' as const,
    marginBottom: DesignSystem.spacing.xs,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: DesignSystem.colors.neutral[600],
    textAlign: 'center' as const,
    lineHeight: 22,
  },
  formContainer: {
    marginBottom: DesignSystem.spacing.lg,
  },
  inputGroup: {
    marginBottom: DesignSystem.spacing.lg,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: DesignSystem.colors.neutral[900],
    marginBottom: DesignSystem.spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: DesignSystem.colors.neutral[50],
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: DesignSystem.colors.neutral[200],
    paddingHorizontal: DesignSystem.spacing.md,
    height: 52,
  },
  inputIcon: {
    marginRight: DesignSystem.spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: DesignSystem.colors.neutral[900],
    paddingVertical: 0,
  },
  eyeIcon: {
    padding: DesignSystem.spacing.xs,
  },
  loginButton: {
    backgroundColor: DesignSystem.colors.primary.main,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginTop: DesignSystem.spacing.md,
    shadowColor: DesignSystem.colors.primary.main,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: 'white',
    letterSpacing: 0.5,
  },
  forgotPasswordContainer: {
    alignItems: 'center' as const,
    marginTop: DesignSystem.spacing.lg,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: DesignSystem.colors.primary.main,
    fontWeight: '600' as const,
  },
  registerContainer: {
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingTop: DesignSystem.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: DesignSystem.colors.neutral[200],
  },
  registerText: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[600],
  },
  registerLink: {
    fontSize: 14,
    color: DesignSystem.colors.primary.main,
    fontWeight: '700' as const,
  },
});

export default LoginScreen;
