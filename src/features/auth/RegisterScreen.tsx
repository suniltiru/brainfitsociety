// RegisterScreen - Multi-Step, Design-Compliant Registration
import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BrandHeader from '../../components/layout/BrandHeader';
import { DesignSystem } from '../../theme/DesignSystem';
import type { RootStackParamList } from '../../types';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { authService } from '../../services';
import type { RegisterRequest, VerifyEmailRequest } from '../../services/auth/AuthService';
import { ApiError } from '../../types/api.types';
import { BFInput, BFButton } from '../../components/common';

const RegisterScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  // Step state: 0 = account, 1 = activation, 2 = subscription
  const [step, setStep] = useState(1);

  // Step 1: Account
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [accountError, setAccountError] = useState('');
  const [showEmailExistsDialog, setShowEmailExistsDialog] = useState(false);

  // Debug effect to track dialog state changes
  useEffect(() => {
    console.log('📱 showEmailExistsDialog state changed:', showEmailExistsDialog);
  }, [showEmailExistsDialog]);

  // Step 2: Activation
  const [activationCode, setActivationCode] = useState('');
  const [activationError, setActivationError] = useState('');
  const [resendLoading, setResendLoading] = useState(false);
  const [userId, setUserId] = useState(''); // Store userId from registration

  // Step 3: Subscription
  const [selectedPlan, setSelectedPlan] = useState('3');
  const [discountCode, setDiscountCode] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [termsError, setTermsError] = useState('');

  // Form validation
  const validateAccountForm = (): boolean => {
    if (!firstName.trim()) {
      setAccountError('First name is required');
      return false;
    }
    if (!lastName.trim()) {
      setAccountError('Last name is required');
      return false;
    }
    if (!email.trim()) {
      setAccountError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAccountError('Please enter a valid email address');
      return false;
    }
    if (!password.trim()) {
      setAccountError('Password is required');
      return false;
    }
    if (password.length < 12) {
      setAccountError('Password must be at least 12 characters long');
      return false;
    }
    // Check for password complexity
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
      setAccountError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character');
      return false;
    }
    setAccountError('');
    return true;
  };

  // Email exists dialog handlers
  const handleGoToLogin = () => {
    console.log('🚪 handleGoToLogin called');
    setShowEmailExistsDialog(false);
    navigation.navigate('Login');
  };

  const handleCancelEmailDialog = () => {
    console.log('❌ handleCancelEmailDialog called');
    setShowEmailExistsDialog(false);
  };

  // Step 1: Account creation with backend API
  const handleAccountNext = async () => {
    if (!validateAccountForm()) {
      return;
    }

    setIsLoading(true);
    setAccountError('');

    try {
      const registerRequest: RegisterRequest = {
        email: email.trim(),
        password: password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        acceptTerms: true
      };

      const response = await authService.register(registerRequest);
      
      if (response.success && response.data) {
        setUserId(response.data.userId);
        setStep(1);
        Alert.alert(
          'Account Created!', 
          'We\'ve sent you an email with a verification code. Please check your inbox.'
        );
      } else {
        const errorMessage = response.error || 'Registration failed. Please try again.';
        console.log('🔍 Response error:', errorMessage);
        console.log('🔍 Full response:', response);
        
        // Check if error indicates email already exists
        if (errorMessage.toLowerCase().includes('email') && 
            (errorMessage.toLowerCase().includes('exists') || 
             errorMessage.toLowerCase().includes('already') ||
             errorMessage.toLowerCase().includes('taken'))) {
          console.log('🚨 Detected email exists in response error - showing dialog');
          setShowEmailExistsDialog(true);
        } else {
          setAccountError(errorMessage);
        }
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      console.error('Error type:', typeof error);
      console.error('Error instanceof ApiError:', error instanceof ApiError);
      console.error('Error status:', error.status);
      console.error('Error message:', error.message);
      
      // Check if error is ApiError with 409 status (Conflict - email exists)
      if (error instanceof ApiError && error.status === 409) {
        console.log('🚨 Detected 409 conflict - showing email exists dialog');
        setShowEmailExistsDialog(true);
        return;
      }
      
      const errorMessage = error.message || error.toString() || '';
      // Check if error message indicates email already exists
      if (errorMessage.toLowerCase().includes('email') && 
          (errorMessage.toLowerCase().includes('exists') || 
           errorMessage.toLowerCase().includes('already') ||
           errorMessage.toLowerCase().includes('taken'))) {
        console.log('🚨 Detected email exists in message - showing dialog');
        setShowEmailExistsDialog(true);
      } else {
        setAccountError('Network error. Please check your connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Email verification with backend API
  const handleActivationNext = async () => {
    if (!activationCode.trim()) {
      setActivationError('Verification code is required');
      return;
    }

    if (!userId) {
      setActivationError('Session expired. Please restart registration.');
      return;
    }

    setIsLoading(true);
    setActivationError('');

    try {
      const verifyRequest: VerifyEmailRequest = {
        userId: userId,
        verificationCode: activationCode.trim()
      };

      const response = await authService.verifyEmail(verifyRequest);
      
      if (response.success) {
        setStep(2);
        Alert.alert('Email Verified!', 'Your email has been successfully verified. Now choose your subscription plan.');
      } else {
        setActivationError(response.error || 'Invalid verification code. Please try again.');
      }
    } catch (error) {
      console.error('Email verification error:', error);
      setActivationError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = async () => {
    if (!userId) {
      Alert.alert('Error', 'Session expired. Please restart registration.');
      return;
    }

    setResendLoading(true);
    
    try {
      // Resend using the same registration data
      const registerRequest: RegisterRequest = {
        email: email.trim(),
        password: password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        acceptTerms: true
      };

      const response = await authService.register(registerRequest);
      
      if (response.success) {
        Alert.alert(
          'Email Sent!',
          'A new verification code has been sent to your email address.'
        );
      } else {
        Alert.alert('Error', 'Failed to resend email. Please try again.');
      }
    } catch (error) {
      console.error('Resend email error:', error);
      Alert.alert('Error', 'Network error. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  // Step 3: Complete profile and subscription
  const handlePay = async () => {
    if (!agreeTerms) {
      setTermsError('You must agree to the terms to continue.');
      Alert.alert('Error', 'Please agree to the terms.');
      return;
    }

    if (!userId) {
      Alert.alert('Error', 'Session expired. Please restart registration.');
      return;
    }

    setTermsError('');
    setPayLoading(true);

    try {
      // Complete profile with subscription preferences
      const completeProfileRequest = {
        userId: userId,
        theme: 'light' as const,
        language: 'en',
        timezone: 'America/New_York',
        notificationPreferences: {
          email: true,
          push: true,
          marketing: false
        }
      };

      const response = await authService.completeProfile(completeProfileRequest);
      
      if (response.success) {
        Alert.alert(
          'Registration Complete!', 
          'Welcome to BrainFit Society! Your account is now active.',
          [
            {
              text: 'Continue to Login',
              onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })
            }
          ]
        );
      } else {
        Alert.alert('Error', response.error || 'Failed to complete registration. Please try again.');
      }
    } catch (error) {
      console.error('Profile completion error:', error);
      Alert.alert('Error', 'Network error. Please try again.');
    } finally {
      setPayLoading(false);
    }
  };

  // Subscription plans
  const plans = [
    { 
      id: '1', 
      label: 'Monthly', 
      price: 29, 
      originalPrice: 29,
      duration: '1 month',
      totalPrice: 29,
      color: '#3CB6A6', 
      icon: '🧠',
      popular: false,
      savings: null
    },
    { 
      id: '2', 
      label: 'Quarterly', 
      price: 22, 
      originalPrice: 29,
      duration: '3 months',
      totalPrice: 66,
      color: '#F9C846', 
      icon: '🧠',
      popular: false,
      savings: '24%'
    },
    { 
      id: '3', 
      label: 'Semi-Annual', 
      price: 19, 
      originalPrice: 29,
      duration: '6 months',
      totalPrice: 114,
      color: '#F97C46', 
      icon: '🧠',
      popular: true,
      savings: '35%'
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[DesignSystem.colors.primary[500], DesignSystem.colors.primary[600]]}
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
            <View style={styles.contentCard}>
              <BrandHeader />
              {/* Step 1: Account */}
              {step === 0 && (
                <View style={styles.formContainer}>
                  <Text style={styles.formTitle}>CREATE ACCOUNT</Text>
                  
                  <BFInput
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="First name"
                    autoCapitalize="words"
                    autoCorrect={false}
                    leftIcon="account"
                    variant="small"
                  />
                  
                  <BFInput
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Last name"
                    autoCapitalize="words"
                    autoCorrect={false}
                    leftIcon="account"
                    variant="small"
                  />
                  
                  <BFInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="E-mail"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    leftIcon="email"
                    variant="small"
                  />
                  
                  <BFInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Password"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    leftIcon="lock"
                    rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
                    onRightIconPress={() => setShowPassword((prev) => !prev)}
                    variant="small"
                  />

                  <BFButton
                    title="NEXT"
                    onPress={handleAccountNext}
                    loading={isLoading}
                    variant="primary"
                    size="large"
                  />
                  {accountError ? (
                    <Text style={styles.errorText}>{accountError}</Text>
                  ) : null}
                </View>
              )}
              {/* Step 2: Activation */}
              {step === 1 && (
                <View style={styles.formContainer}>
                  <Text style={styles.formTitle}>VERIFY YOUR EMAIL</Text>
                  <Text style={styles.activationDesc}>
                    We've sent a 6-digit verification code to your email address. Please enter it below to activate your account.
                  </Text>
                  
                  <BFInput
                    value={activationCode}
                    onChangeText={setActivationCode}
                    placeholder="Enter 6-digit code"
                    maxLength={6}
                    keyboardType="number-pad"
                    autoCapitalize="characters"
                    error={activationError}
                    leftIcon="email-check"
                    variant="large"
                    style={styles.activationInput}
                  />

                  <BFButton
                    title="VERIFY EMAIL"
                    onPress={handleActivationNext}
                    loading={isLoading}
                    variant="primary"
                    size="large"
                  />

                  <View style={styles.resendContainer}>
                    <Text style={styles.resendText}>
                      Didn't receive the code?
                    </Text>
                    <BFButton
                      title="RESEND EMAIL"
                      onPress={handleResendEmail}
                      loading={resendLoading}
                      variant="outline"
                      size="medium"
                    />
                  </View>
                </View>
              )}
              {/* Step 3: Subscription */}
              {step === 2 && (
                <View style={styles.subscriptionContainer}>
                  <View style={styles.subscriptionHeader}>
                    <MaterialCommunityIcons
                      name="crown"
                      size={32}
                      color={DesignSystem.colors.primary[500]}
                      style={styles.crownIcon}
                    />
                    <Text style={styles.subscriptionTitle}>Choose Your Plan</Text>
                    <Text style={styles.subscriptionSubtitle}>
                      Unlock your full potential with premium brain training
                    </Text>
                  </View>

                  {/* Premium Plan Cards */}
                  <View style={styles.modernPlansContainer}>
                    {plans.map((plan) => {
                      const isSelected = selectedPlan === plan.id;
                      
                      return (
                        <TouchableOpacity
                          key={plan.id}
                          style={[
                            styles.modernPlanCard,
                            isSelected && styles.modernPlanCardSelected,
                          ]}
                          onPress={() => setSelectedPlan(plan.id)}
                        >
                          {plan.popular && (
                            <View style={styles.popularBadge}>
                              <Text style={styles.popularText}>MOST POPULAR</Text>
                            </View>
                          )}
                          
                          <View style={styles.planCardHeader}>
                            <View style={styles.planDuration}>
                              <Text style={styles.planDurationText}>
                                {plan.label}
                              </Text>
                              {plan.savings && (
                                <View style={styles.savingsBadge}>
                                  <Text style={styles.savingsText}>Save {plan.savings}</Text>
                                </View>
                              )}
                            </View>
                          </View>

                          <View style={styles.planPricing}>
                            <Text style={styles.modernPlanPrice}>€{plan.price}</Text>
                            <Text style={styles.modernPlanPeriod}>per month</Text>
                            {plan.originalPrice > plan.price && (
                              <Text style={styles.originalPrice}>
                                was €{plan.originalPrice}/mo
                              </Text>
                            )}
                          </View>

                          <View style={styles.planFeatures}>
                            <View style={styles.feature}>
                              <MaterialCommunityIcons name="check-circle" size={16} color={DesignSystem.colors.semantic.success} />
                              <Text style={styles.featureText}>Unlimited brain training</Text>
                            </View>
                            <View style={styles.feature}>
                              <MaterialCommunityIcons name="check-circle" size={16} color={DesignSystem.colors.semantic.success} />
                              <Text style={styles.featureText}>Progress analytics</Text>
                            </View>
                            <View style={styles.feature}>
                              <MaterialCommunityIcons name="check-circle" size={16} color={DesignSystem.colors.semantic.success} />
                              <Text style={styles.featureText}>Premium exercises</Text>
                            </View>
                            {plan.id !== '1' && (
                              <View style={styles.feature}>
                                <MaterialCommunityIcons name="check-circle" size={16} color={DesignSystem.colors.semantic.success} />
                                <Text style={styles.featureText}>Priority support</Text>
                              </View>
                            )}
                          </View>

                          {isSelected && (
                            <View style={styles.selectedIndicator}>
                              <MaterialCommunityIcons
                                name="check-circle"
                                size={24}
                                color={DesignSystem.colors.primary[500]}
                              />
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {/* Discount Code Section */}
                  <View style={styles.discountSection}>
                    <BFInput
                      value={discountCode}
                      onChangeText={setDiscountCode}
                      placeholder="Have a promo code?"
                      autoCapitalize="characters"
                      leftIcon="ticket-percent"
                      variant="small"
                    />
                  </View>

                  {/* Payment Summary */}
                  <View style={styles.paymentSummary}>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Plan Duration:</Text>
                      <Text style={styles.summaryValue}>
                        {plans.find(p => p.id === selectedPlan)?.duration || '1 month'}
                      </Text>
                    </View>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Monthly Price:</Text>
                      <Text style={styles.summaryValue}>
                        €{plans.find(p => p.id === selectedPlan)?.price || 29}
                      </Text>
                    </View>
                    <View style={styles.summaryDivider} />
                    <View style={styles.summaryRow}>
                      <Text style={styles.totalLabel}>Total:</Text>
                      <Text style={styles.totalValue}>
                        €{plans.find(p => p.id === selectedPlan)?.totalPrice || 29}
                      </Text>
                    </View>
                  </View>

                  {/* Terms Agreement */}
                  <TouchableOpacity
                    style={styles.modernTermsContainer}
                    onPress={() => setAgreeTerms(!agreeTerms)}
                  >
                    <MaterialCommunityIcons
                      name={agreeTerms ? 'checkbox-marked' : 'checkbox-blank-outline'}
                      size={24}
                      color={agreeTerms ? DesignSystem.colors.primary[500] : DesignSystem.colors.neutral[400]}
                    />
                    <Text style={styles.modernTermsText}>
                      I agree to the <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                      <Text style={styles.termsLink}>Privacy Policy</Text>
                    </Text>
                  </TouchableOpacity>

                  {termsError ? (
                    <Text style={styles.errorText}>{termsError}</Text>
                  ) : null}

                  {/* Complete Registration Button */}
                  <BFButton
                    title={payLoading ? "PROCESSING..." : "COMPLETE REGISTRATION"}
                    onPress={handlePay}
                    loading={payLoading}
                    disabled={!agreeTerms}
                    variant="primary"
                    size="large"
                    style={styles.completeButton}
                  />

                  <Text style={styles.securePaymentText}>
                    🔒 Secure payment • Cancel anytime • 30-day money back guarantee
                  </Text>
                </View>
              )}
              {/* Login Link (bottom) */}
              {step === 0 && (
                <View style={styles.loginContainer}>
                  <Text style={styles.loginText}>Already an account? </Text>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Login')}
                  >
                    <Text style={styles.loginLink}>Log in</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>

      {/* Email Already Exists Dialog */}
      <Modal
        visible={showEmailExistsDialog}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelEmailDialog}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Email Already Exists</Text>
            <Text style={styles.modalMessage}>
              An account with this email address already exists. You can either go to the login page to sign in, or cancel to try registering with a different email address.
            </Text>
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={handleCancelEmailDialog}
              >
                <Text style={styles.cancelButtonText}>Try Different Email</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.loginButton]}
                onPress={handleGoToLogin}
              >
                <Text style={styles.loginButtonText}>Go to Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.xl,
  },
  contentCard: {
    backgroundColor: DesignSystem.colors.neutral[50],
    borderRadius: DesignSystem.borderRadius.lg,
    padding: DesignSystem.spacing.xl,
    ...DesignSystem.shadows.md,
  },
  formContainer: {
    marginBottom: DesignSystem.spacing.xl,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: DesignSystem.colors.neutral[800],
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.xl,
  },
  inputContainer: {
    marginBottom: DesignSystem.spacing.lg,
    position: 'relative',
  },
  input: {
    backgroundColor: DesignSystem.colors.primary[500],
    borderRadius: DesignSystem.borderRadius.md,
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.lg,
    fontSize: 16,
    color: DesignSystem.colors.neutral[50],
    fontWeight: '400',
  },
  inputSmall: {
    backgroundColor: DesignSystem.colors.neutral.white,
    borderRadius: DesignSystem.borderRadius.md,
    paddingHorizontal: DesignSystem.spacing.md,
    paddingVertical: DesignSystem.spacing.md,
    fontSize: 14,
    color: DesignSystem.colors.neutral[900],
    fontWeight: '400',
    borderWidth: 1,
    borderColor: DesignSystem.colors.neutral[300],
  },
  nextButton: {
    // marginTop: DesignSystem.spacing.md,
    backgroundColor: DesignSystem.colors.primary[500],
    borderRadius: DesignSystem.borderRadius.lg,
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
    alignSelf: 'flex-end',
    elevation: 2,
    shadowColor: DesignSystem.colors.primary[500],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  nextButtonText: {
    color: DesignSystem.colors.neutral[50],
    fontSize: 16,
    fontWeight: '700' as const,
    letterSpacing: 1,
  },
  errorText: {
    color: DesignSystem.colors.semantic.error,
    fontSize: 14,
    marginTop: DesignSystem.spacing.sm,
    textAlign: 'center',
  },
  activationDesc: {
    fontSize: 15,
    color: DesignSystem.colors.neutral[600],
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.lg,
  },
  resendButton: {
    alignSelf: 'center',
    backgroundColor: DesignSystem.colors.primary[500],
    borderRadius: DesignSystem.borderRadius.md,
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: 8,
    marginTop: DesignSystem.spacing.md,
  },
  resendButtonText: {
    color: DesignSystem.colors.neutral[50],
    fontWeight: '600',
    fontSize: 14,
  },
  plansRow: {
    flexDirection: 'row',
    gap: DesignSystem.spacing.md,
    marginBottom: DesignSystem.spacing.lg,
    justifyContent: 'center',
  },
  planCard: {
    flex: 1,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    marginHorizontal: 2,
    opacity: 0.8,
  },
  planCardSelected: {
    opacity: 1,
    borderWidth: 2,
    borderColor: DesignSystem.colors.primary[500],
  },
  planIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  planLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: DesignSystem.colors.neutral[50],
    marginBottom: 2,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: DesignSystem.colors.neutral[50],
  },
  planPm: {
    fontSize: 12,
    color: DesignSystem.colors.neutral[50],
  },
  activateButton: {
    // position: 'absolute',
    right: 4,
    top: 4,
    bottom: 4,
    backgroundColor: DesignSystem.colors.primary[500],
    borderRadius: DesignSystem.borderRadius.md,
    paddingHorizontal: DesignSystem.spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
  },
  activateButtonText: {
    color: DesignSystem.colors.neutral[50],
    fontSize: 14,
    fontWeight: '600',
  },
  paymentRow: {
    alignItems: 'center',
    marginBottom: DesignSystem.spacing.md,
  },
  paymentText: {
    fontSize: 16,
    color: DesignSystem.colors.neutral[800],
    fontWeight: '600',
  },
  payButton: {
    backgroundColor: DesignSystem.colors.primary[500],
    borderRadius: DesignSystem.borderRadius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: DesignSystem.spacing.md,
    marginBottom: DesignSystem.spacing.sm,
  },
  payButtonText: {
    color: DesignSystem.colors.neutral[50],
    fontSize: 16,
    fontWeight: '700',
  },
  termsRow: {
    alignItems: 'center',
    marginTop: DesignSystem.spacing.sm,
  },
  termsRowCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: DesignSystem.spacing.sm,
    marginBottom: DesignSystem.spacing.sm,
  },
  checkbox: {
    marginRight: 8,
    padding: 2,
  },
  termsText: {
    color: DesignSystem.colors.neutral[600],
    textDecorationLine: 'underline',
    fontWeight: '500',
    fontSize: 14,
  },
  termsTextCheckbox: {
    color: DesignSystem.colors.neutral[600],
    fontWeight: '500',
    fontSize: 14,
  },
  termsTextChecked: {
    color: DesignSystem.colors.primary[500],
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: DesignSystem.spacing.lg,
  },
  loginText: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[600],
  },
  loginLink: {
    fontSize: 14,
    color: DesignSystem.colors.primary[500],
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: -11 }],
    padding: 4,
    zIndex: 1,
  },
  // Email exists modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: DesignSystem.spacing.lg,
  },
  modalContainer: {
    backgroundColor: DesignSystem.colors.neutral[50],
    borderRadius: DesignSystem.borderRadius.lg,
    padding: DesignSystem.spacing.xl,
    maxWidth: '90%',
    width: '100%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: DesignSystem.colors.neutral[900],
    marginBottom: DesignSystem.spacing.md,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 16,
    color: DesignSystem.colors.neutral[700],
    marginBottom: DesignSystem.spacing.xl,
    textAlign: 'center',
    lineHeight: 22,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    gap: DesignSystem.spacing.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: DesignSystem.spacing.md,
    borderRadius: DesignSystem.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: DesignSystem.colors.neutral[200],
  },
  loginButton: {
    backgroundColor: DesignSystem.colors.primary[500],
  },
  cancelButtonText: {
    color: DesignSystem.colors.neutral[700],
    fontSize: 16,
    fontWeight: '600',
  },
  loginButtonText: {
    color: DesignSystem.colors.neutral[50],
    fontSize: 16,
    fontWeight: '600',
  },
  // Activation screen styles
  activationInput: {
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 4,
    fontWeight: '700',
  },
  resendContainer: {
    marginTop: DesignSystem.spacing.xl,
    alignItems: 'center',
    gap: DesignSystem.spacing.md,
  },
  resendText: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[600],
    textAlign: 'center',
  },
  // Modern Subscription Styles
  subscriptionContainer: {
    marginBottom: DesignSystem.spacing.xl,
  },
  subscriptionHeader: {
    alignItems: 'center',
    marginBottom: DesignSystem.spacing.xl,
  },
  crownIcon: {
    marginBottom: DesignSystem.spacing.sm,
  },
  subscriptionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: DesignSystem.colors.neutral[900],
    marginBottom: DesignSystem.spacing.xs,
    textAlign: 'center',
  },
  subscriptionSubtitle: {
    fontSize: 16,
    color: DesignSystem.colors.neutral[600],
    textAlign: 'center',
    lineHeight: 22,
  },
  modernPlansContainer: {
    gap: DesignSystem.spacing.md,
    marginBottom: DesignSystem.spacing.xl,
  },
  modernPlanCard: {
    backgroundColor: DesignSystem.colors.neutral[50],
    borderRadius: DesignSystem.borderRadius.lg,
    padding: DesignSystem.spacing.lg,
    borderWidth: 2,
    borderColor: DesignSystem.colors.neutral[200],
    position: 'relative',
    ...DesignSystem.shadows.sm,
  },
  modernPlanCardSelected: {
    borderColor: DesignSystem.colors.primary[500],
    backgroundColor: DesignSystem.colors.primary[50],
    ...DesignSystem.shadows.md,
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    left: DesignSystem.spacing.md,
    right: DesignSystem.spacing.md,
    backgroundColor: DesignSystem.colors.secondary[500],
    borderRadius: DesignSystem.borderRadius.sm,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  popularText: {
    fontSize: 12,
    fontWeight: '700',
    color: DesignSystem.colors.neutral[50],
    letterSpacing: 0.5,
  },
  planCardHeader: {
    marginBottom: DesignSystem.spacing.md,
  },
  planDuration: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planDurationText: {
    fontSize: 18,
    fontWeight: '600',
    color: DesignSystem.colors.neutral[900],
  },
  savingsBadge: {
    backgroundColor: DesignSystem.colors.semantic.success,
    borderRadius: DesignSystem.borderRadius.sm,
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  savingsText: {
    fontSize: 12,
    fontWeight: '600',
    color: DesignSystem.colors.neutral[50],
  },
  planPricing: {
    alignItems: 'flex-start',
    marginBottom: DesignSystem.spacing.md,
  },
  modernPlanPrice: {
    fontSize: 32,
    fontWeight: '700',
    color: DesignSystem.colors.primary[600],
    lineHeight: 36,
  },
  modernPlanPeriod: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[600],
    marginTop: -4,
  },
  originalPrice: {
    fontSize: 12,
    color: DesignSystem.colors.neutral[500],
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  planFeatures: {
    gap: DesignSystem.spacing.sm,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DesignSystem.spacing.sm,
  },
  featureText: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[700],
    flex: 1,
  },
  selectedIndicator: {
    position: 'absolute',
    top: DesignSystem.spacing.md,
    right: DesignSystem.spacing.md,
  },
  discountSection: {
    marginBottom: DesignSystem.spacing.xl,
  },
  paymentSummary: {
    backgroundColor: DesignSystem.colors.neutral[100],
    borderRadius: DesignSystem.borderRadius.md,
    padding: DesignSystem.spacing.lg,
    marginBottom: DesignSystem.spacing.xl,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: DesignSystem.spacing.xs,
  },
  summaryLabel: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[600],
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: DesignSystem.colors.neutral[800],
  },
  summaryDivider: {
    height: 1,
    backgroundColor: DesignSystem.colors.neutral[300],
    marginVertical: DesignSystem.spacing.sm,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: DesignSystem.colors.neutral[900],
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: DesignSystem.colors.primary[600],
  },
  modernTermsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: DesignSystem.spacing.sm,
    marginBottom: DesignSystem.spacing.lg,
  },
  modernTermsText: {
    fontSize: 14,
    color: DesignSystem.colors.neutral[600],
    lineHeight: 20,
    flex: 1,
  },
  termsLink: {
    color: DesignSystem.colors.primary[500],
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  completeButton: {
    marginBottom: DesignSystem.spacing.md,
  },
  securePaymentText: {
    fontSize: 12,
    color: DesignSystem.colors.neutral[500],
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default RegisterScreen;
