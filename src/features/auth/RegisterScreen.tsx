// RegisterScreen - Multi-Step, Design-Compliant Registration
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
import BrandHeader from '../../components/layout/BrandHeader';
import { DesignSystem } from '../../theme/DesignSystem';
import type { RootStackParamList } from '../../types';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const RegisterScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  // Step state: 0 = account, 1 = activation, 2 = subscription
  const [step, setStep] = useState(0);

  // Step 1: Account
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Step 2: Activation
  const [activationCode, setActivationCode] = useState('');
  const [activationError, setActivationError] = useState('');
  const [resendLoading, setResendLoading] = useState(false);

  // Step 3: Subscription
  const [selectedPlan, setSelectedPlan] = useState('3');
  const [discountCode, setDiscountCode] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [termsError, setTermsError] = useState('');

  // Mock API simulation
  const handleAccountNext = async () => {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(1);
    }, 1000);
  };

  const handleActivationNext = async () => {
    if (!activationCode.trim()) {
      setActivationError('Code is required');
      return;
    }
    setActivationError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleResendEmail = () => {
    setResendLoading(true);
    setTimeout(() => {
      setResendLoading(false);
      Alert.alert(
        'Email sent',
        'A new activation code has been sent to your email.',
      );
    }, 1000);
  };

  const handlePay = () => {
    if (!agreeTerms) {
      setTermsError('You must agree to the terms to continue.');
      Alert.alert('Error', 'Please agree to the terms.');
      return;
    }
    setTermsError('');
    setPayLoading(true);
    setTimeout(() => {
      setPayLoading(false);
      Alert.alert('Success', 'Subscription activated!');
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    }, 1200);
  };

  // Subscription plans
  const plans = [
    { id: '1', label: '1 MONTH', price: 25, color: '#3CB6A6', icon: '🧠' },
    { id: '2', label: '2 MONTHS', price: 20, color: '#F9C846', icon: '🧠' },
    { id: '3', label: '3 MONTHS', price: 15, color: '#F97C46', icon: '🧠' },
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
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.inputSmall}
                      placeholder="First name"
                      placeholderTextColor={DesignSystem.colors.neutral[50]}
                      value={firstName}
                      onChangeText={setFirstName}
                      autoCapitalize="words"
                      autoCorrect={false}
                    />
                  </View>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.inputSmall}
                      placeholder="Last name"
                      placeholderTextColor={DesignSystem.colors.neutral[50]}
                      value={lastName}
                      onChangeText={setLastName}
                      autoCapitalize="words"
                      autoCorrect={false}
                    />
                  </View>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.inputSmall}
                      placeholder="E-mail"
                      placeholderTextColor={DesignSystem.colors.neutral[50]}
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.inputSmall}
                      placeholder="Password"
                      placeholderTextColor={DesignSystem.colors.neutral[50]}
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
                        size={22}
                        color={DesignSystem.colors.neutral[50]}
                      />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={styles.nextButton}
                    onPress={handleAccountNext}
                    disabled={isLoading}
                  >
                    <Text style={styles.nextButtonText}>
                      {isLoading ? 'CREATING...' : 'NEXT'}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
              {/* Step 2: Activation */}
              {step === 1 && (
                <View style={styles.formContainer}>
                  <Text style={styles.formTitle}>ACTIVATION CODE</Text>
                  <Text style={styles.activationDesc}>
                    We sent you an email with a code. Please fill in the code to
                    activate your account.
                  </Text>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Code"
                      placeholderTextColor={DesignSystem.colors.neutral[50]}
                      value={activationCode}
                      onChangeText={setActivationCode}
                      autoCapitalize="characters"
                    />
                  </View>
                  <TouchableOpacity
                    style={styles.nextButton}
                    onPress={handleActivationNext}
                    disabled={isLoading}
                  >
                    <Text style={styles.nextButtonText}>
                      {isLoading ? 'CHECKING...' : 'NEXT'}
                    </Text>
                  </TouchableOpacity>
                  {activationError ? (
                    <Text style={styles.errorText}>{activationError}</Text>
                  ) : null}

                  <View>
                    <Text>
                      We sent you an email with a code. Please fill in the code
                      to activate your account.
                    </Text>

                    <TouchableOpacity
                      style={styles.resendButton}
                      onPress={handleResendEmail}
                      disabled={resendLoading}
                    >
                      <Text style={styles.resendButtonText}>
                        {resendLoading ? 'SENDING...' : 'RESEND EMAIL'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
              {/* Step 3: Subscription */}
              {step === 2 && (
                <View style={styles.formContainer}>
                  <Text style={styles.formTitle}>CHOOSE YOUR SUBSCRIPTION</Text>
                  <View style={styles.plansRow}>
                    {plans.map((plan) => (
                      <TouchableOpacity
                        key={plan.id}
                        style={[
                          styles.planCard,
                          selectedPlan === plan.id && styles.planCardSelected,
                          { backgroundColor: plan.color },
                        ]}
                        onPress={() => setSelectedPlan(plan.id)}
                      >
                        <Text style={styles.planIcon}>{plan.icon}</Text>
                        <Text style={styles.planLabel}>{plan.label}</Text>
                        <Text style={styles.planPrice}>
                          €{plan.price} <Text style={styles.planPm}>pm</Text>
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Discount code"
                      placeholderTextColor={DesignSystem.colors.neutral[50]}
                      value={discountCode}
                      onChangeText={setDiscountCode}
                      autoCapitalize="characters"
                    />

                    <TouchableOpacity style={styles.nextButton}>
                      <Text style={styles.nextButtonText}>ACTIVATE</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.paymentRow}>
                    <Text style={styles.paymentText}>
                      Total to pay: €
                      {selectedPlan === '1'
                        ? 25
                        : selectedPlan === '2'
                          ? 20
                          : 15}{' '}
                      (
                      {selectedPlan === '1'
                        ? '1 month'
                        : selectedPlan === '2'
                          ? '2 months'
                          : '3 months'}
                      )
                    </Text>
                  </View>
                  <View style={styles.termsRowCheckbox}>
                    <TouchableOpacity
                      style={styles.checkbox}
                      onPress={() => setAgreeTerms(!agreeTerms)}
                    >
                      <MaterialCommunityIcons
                        name={
                          agreeTerms
                            ? 'checkbox-marked'
                            : 'checkbox-blank-outline'
                        }
                        size={22}
                        color={
                          agreeTerms
                            ? DesignSystem.colors.primary[500]
                            : DesignSystem.colors.neutral[600]
                        }
                      />
                    </TouchableOpacity>
                    <Text style={styles.termsTextCheckbox}>
                      Agree to the terms
                    </Text>
                  </View>
                  {termsError ? (
                    <Text style={styles.errorText}>{termsError}</Text>
                  ) : null}
                  <TouchableOpacity
                    style={styles.payButton}
                    onPress={handlePay}
                    disabled={payLoading}
                  >
                    <Text style={styles.payButtonText}>
                      {payLoading ? 'PROCESSING...' : 'Pay'}
                    </Text>
                  </TouchableOpacity>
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
    backgroundColor: DesignSystem.colors.primary[500],
    borderRadius: DesignSystem.borderRadius.md,
    paddingHorizontal: DesignSystem.spacing.md,
    paddingVertical: DesignSystem.spacing.md,
    fontSize: 14,
    color: DesignSystem.colors.neutral[50],
    fontWeight: '400',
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
});

export default RegisterScreen;
