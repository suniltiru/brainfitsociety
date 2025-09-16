import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { 
  authCommonStyles, 
  loginStyles, 
  authDynamicStyles 
} from '../styles/auth.styles';

/**
 * LoginScreen - Example Usage of Feature-Specific Styles
 * 
 * This demonstrates how to use:
 * 1. Common auth styles shared across feature
 * 2. Screen-specific styles (loginStyles)
 * 3. Dynamic styles based on state
 */

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onSignup: () => void;
  isLoading?: boolean;
  error?: string;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin,
  onForgotPassword,
  onSignup,
  isLoading = false,
  error,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = () => {
    // Reset errors
    setEmailError('');
    setPasswordError('');

    // Basic validation
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!password) {
      setPasswordError('Password is required');
      return;
    }

    onLogin(email, password);
  };

  // Get dynamic styles based on state
  const emailInputStyle = authDynamicStyles.getInputStyle(!!emailError, emailFocused);
  const passwordInputStyle = authDynamicStyles.getInputStyle(!!passwordError, passwordFocused);
  const loginButtonStyle = authDynamicStyles.getButtonStyle(isLoading, !email || !password);

  return (
    <SafeAreaView style={authCommonStyles.safeContainer}>
      <View style={authCommonStyles.screenContainer}>
        
        {/* Logo Section */}
        <View style={authCommonStyles.logoContainer}>
          <Text style={authCommonStyles.brandText}>BrainFit Society</Text>
          <Text style={authCommonStyles.taglineText}>Empowering Mental Wellness</Text>
        </View>

        {/* Welcome Section */}
        <View style={loginStyles.welcomeContainer}>
          <Text style={loginStyles.welcomeTitle}>Welcome Back</Text>
          <Text style={loginStyles.welcomeSubtitle}>
            Sign in to continue your wellness journey
          </Text>
        </View>

        {/* Error Display */}
        {error && (
          <View style={authCommonStyles.errorContainer}>
            <Text style={authCommonStyles.errorText}>{error}</Text>
          </View>
        )}

        {/* Form Section */}
        <View style={authCommonStyles.formContainer}>
          
          {/* Email Input */}
          <View style={authCommonStyles.inputGroup}>
            <TextInput
              style={emailInputStyle}
              placeholder="Email address"
              value={email}
              onChangeText={setEmail}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {emailError && (
              <Text style={authCommonStyles.errorText}>{emailError}</Text>
            )}
          </View>

          {/* Password Input */}
          <View style={authCommonStyles.inputGroup}>
            <TextInput
              style={passwordInputStyle}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              secureTextEntry
            />
            {passwordError && (
              <Text style={authCommonStyles.errorText}>{passwordError}</Text>
            )}
          </View>

          {/* Forgot Password Link */}
          <TouchableOpacity 
            style={authCommonStyles.forgotPasswordLink}
            onPress={onForgotPassword}
          >
            <Text style={authCommonStyles.linkText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity 
            style={loginButtonStyle}
            onPress={handleLogin}
            disabled={isLoading || !email || !password}
          >
            <Text style={authCommonStyles.primaryAction}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={loginStyles.dividerContainer}>
            <View style={loginStyles.dividerLine} />
            <Text style={loginStyles.dividerText}>or</Text>
            <View style={loginStyles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <View style={loginStyles.socialLoginContainer}>
            <TouchableOpacity style={loginStyles.socialButton}>
              <Text style={loginStyles.socialIcon}>🔍</Text>
              <Text>Continue with Google</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={loginStyles.socialButton}>
              <Text style={loginStyles.socialIcon}>📱</Text>
              <Text>Continue with Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Signup Link */}
          <TouchableOpacity 
            style={authCommonStyles.navigationLink}
            onPress={onSignup}
          >
            <Text style={authCommonStyles.linkText}>
              Don't have an account? Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
