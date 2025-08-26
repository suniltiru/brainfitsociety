// LoginScreen - Design Asset Compliant (design-02)
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useAuth } from '../../contexts/AuthContext';
import { 
  DesignAssetColors, 
  DesignAssetTypography, 
  DesignAssetLayout,
  DesignAssetComponents 
} from '../../theme/DesignAssetSystem';
import type { RootStackParamList } from '../../types';
import BrandHeader from '../../components/BrandHeader';

const LoginScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { login, state } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await login({ email, password });
      // Navigation will be handled by auth context
    } catch (error) {
      Alert.alert('Login Failed', 'Please check your credentials');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignAssetColors.teal.gradient}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <KeyboardAvoidingView 
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Main Content Card */}
            <View style={styles.contentCard}>
              {/* Header with Logo */}
              <BrandHeader />

              {/* Login Form */}
              <View style={styles.formContainer}>
                <Text style={styles.formTitle}>LOG IN</Text>

                {/* Email Input */}
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Your e-mail address"
                    placeholderTextColor={DesignAssetColors.text.white}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                {/* Password Input */}
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Your Password"
                    placeholderTextColor={DesignAssetColors.text.white}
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
                      size={24}
                      color={DesignAssetColors.text.white}
                    />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity 
                  style={styles.loginButtonRight}
                  onPress={handleLogin}
                  disabled={state.isLoading}
                >
                  <Text style={styles.loginButtonText}>
                    {state.isLoading ? 'LOADING...' : 'LOGIN'}
                  </Text>
                </TouchableOpacity>

                {/* Forgot Password */}
                <TouchableOpacity 
                  style={styles.forgotPassword}
                  onPress={() => navigation.navigate('ForgotPassword')}
                >
                  <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                </TouchableOpacity>
              </View>

              {/* Register Link */}
              <View style={styles.registerContainer}>
                <Text style={styles.registerText}>No account yet? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                  <Text style={styles.registerLink}>Register here</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.xl,
  },
  contentCard: {
    backgroundColor: DesignAssetColors.background.white,
    borderRadius: DesignAssetLayout.borderRadius.large,
    padding: DesignAssetLayout.spacing.xl,
    ...DesignAssetLayout.shadows.card,
  },
  formContainer: {
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: DesignAssetColors.text.primary,
    textAlign: 'center',
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  inputContainer: {
    marginBottom: DesignAssetLayout.spacing.lg,
    position: 'relative',
  },
  input: {
    backgroundColor: DesignAssetColors.teal.primary,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.lg,
    fontSize: 16,
    color: DesignAssetColors.text.white,
    fontWeight: '400' as const,
  },
  loginButtonRight: {
    // marginTop: DesignAssetLayout.spacing.md,
    backgroundColor: DesignAssetColors.buttons.primary.background,
    borderRadius: DesignAssetLayout.borderRadius.large,
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
    alignSelf: 'flex-end',
    elevation: 2,
    shadowColor: DesignAssetColors.buttons.primary.background,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  loginButtonText: {
    color: DesignAssetColors.buttons.primary.text,
    fontSize: 16,
    fontWeight: '700' as const,
    letterSpacing: 1,
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: -12 }],
    padding: 4,
    zIndex: 1,
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: DesignAssetLayout.spacing.md,
  },
  forgotPasswordText: {
    color: DesignAssetColors.teal.primary,
    fontSize: 14,
    fontWeight: '400' as const,
    textDecorationLine: 'underline',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerText: {
    fontSize: 14,
    color: DesignAssetColors.text.secondary,
  },
  registerLink: {
    fontSize: 14,
    color: DesignAssetColors.teal.primary,
    fontWeight: '500' as const,
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
