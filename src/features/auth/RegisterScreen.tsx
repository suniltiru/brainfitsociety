import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeMode } from '../../app/ThemeContext';
import {
  View,
  StyleSheet,
  Switch,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import {
  Button as PaperButton,
  Text as PaperText,
  IconButton,
  Portal,
  Dialog,
  Paragraph,
  Checkbox,
  TextInput as PaperTextInput,
} from 'react-native-paper';
import FormField from '../../components/FormField';
import SubscriptionOptions from '../../components/SubscriptionOptions';
import { LinearGradient } from 'expo-linear-gradient';
import PasswordStrengthMeter from '../../components/PasswordStrengthMeter';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Types
interface SubscriptionPlan {
  id: string;
  months: number;
  price: number;
  originalPrice?: number;
  isPopular?: boolean;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  pro: boolean;
  orgId: string;
  activationCode: string;
  selectedPlan: string;
  voucherCode: string;
  agreeToTerms: boolean;
}

// Constants
const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  { id: '1', months: 1, price: 29.99 },
  { id: '3', months: 3, price: 79.99, originalPrice: 89.97, isPopular: true },
  { id: '6', months: 6, price: 149.99, originalPrice: 179.94 },
];

// Schema
const getSchema = (step: number) => {
  const baseSchema = {
    firstName: yup.string().required('First name is required'),
    lastName: yup.string().required('Last name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().min(12, 'Password must be at least 12 characters').required('Password is required'),
    pro: yup.boolean(),
  };

  if (step >= 2) {
    Object.assign(baseSchema, {
      activationCode: yup.string().required('Activation code is required'),
    });
  }

  if (step >= 3) {
    Object.assign(baseSchema, {
      selectedPlan: yup.string().required('Please select a plan'),
      agreeToTerms: yup.boolean().oneOf([true], 'You must agree to terms'),
    });
  }

  if (step >= 4) {
    Object.assign(baseSchema, {
      orgId: yup.string().when('pro', (pro, schema) =>
        pro ? schema.required('Org ID required for professionals') : schema
      ),
    });
  }

  return yup.object().shape(baseSchema);
};

// Utility functions
const buttonStyle = (theme: any) => ({
  marginTop: 16,
  marginBottom: 8,
  backgroundColor: theme.colors.primary,
  borderRadius: 18,
  height: 48,
  justifyContent: 'center' as 'center',
  elevation: 2,
});

const calculateTotal = (plan: SubscriptionPlan, voucherDiscount: number = 0) => {
  const discount = (plan.price * voucherDiscount) / 100;
  return plan.price - discount;
};

// Consistent input style for PaperText
function inputTextStyle(theme: any): object {
  return {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    width: '100%',
    maxWidth: 308,
    fontSize: 16,
    marginBottom: 0,
    height: 48,
    fontFamily: theme.fonts.regular,
    textAlign: 'center' as import('react-native').TextStyle['textAlign'],
    paddingHorizontal: 16,
    color: theme.colors.text,
  };
}

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(12, 'Password must be at least 12 characters').required('Password is required'),
  orgId: yup.string().when('pro', (pro, schema) =>
    pro ? schema.required('Org ID required for professionals') : schema
  ),
  pro: yup.boolean(),
  activationCode: yup.string(),
  selectedPlan: yup.string(),
  voucherCode: yup.string(),
  agreeToTerms: yup.boolean(),
});

const RegisterScreen = () => {
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPasswordInfo, setShowPasswordInfo] = useState(false);
  const [showEmailExists, setShowEmailExists] = useState(false);
  const [voucherDiscount, setVoucherDiscount] = useState(0);

  const { control, handleSubmit, getValues, watch, formState: { errors }, setValue, trigger } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      orgId: '',
      pro: false,
      activationCode: '',
      selectedPlan: '3',
      voucherCode: '',
      agreeToTerms: false,
    },
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const pro = watch('pro');
  const selectedPlan = watch('selectedPlan');
  const voucherCode = watch('voucherCode');

  const handleNext = async () => {
    const maxSteps = pro ? 4 : 3;
    
    // Validate only current step fields
    let fieldsToValidate: (keyof FormData)[] = [];
    
    switch (step) {
      case 1:
        fieldsToValidate = ['firstName', 'lastName', 'email', 'password'];
        break;
      case 2:
        fieldsToValidate = ['activationCode'];
        break;
      case 3:
        fieldsToValidate = ['selectedPlan', 'agreeToTerms'];
        break;
      case 4:
        if (pro) {
          fieldsToValidate = ['orgId'];
        }
        break;
    }
    
    // Trigger validation for current step fields
    const isStepValid = await trigger(fieldsToValidate);
    
    if (!isStepValid) {
      return; // Don't proceed if validation fails
    }
    
    if (step < maxSteps) {
      setStep(step + 1);
    } else {
      await handleRegistration();
    }
  };

  const handleRegistration = async () => {
    try {
      console.log('Registration data:', getValues());
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  const handleVoucherValidation = async () => {
    if (voucherCode === 'SAVE20') {
      setVoucherDiscount(20);
    } else if (voucherCode === 'SAVE10') {
      setVoucherDiscount(10);
    } else {
      setVoucherDiscount(0);
    }
  };

  const selectedPlanData = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan);
  const total = selectedPlanData ? calculateTotal(selectedPlanData, voucherDiscount) : 0;

  const { theme } = useThemeMode();

  const renderStep1 = () => (
    <>
      <FormField
        control={control}
        name="firstName"
        label="First Name"
        error={errors.firstName?.message}
        inputProps={{
          accessibilityLabel: "First Name",
          autoCapitalize: "words",
        }}
      />
      
      <FormField
        control={control}
        name="lastName"
        label="Last Name"
        error={errors.lastName?.message}
        inputProps={{
          accessibilityLabel: "Last Name",
          autoCapitalize: "words",
        }}
      />
      
      <FormField
        control={control}
        name="email"
        label="Email"
        error={errors.email?.message}
        inputProps={{
          accessibilityLabel: "Email",
          autoCapitalize: "none",
          keyboardType: "email-address",
        }}
      />
      
      <FormField
        control={control}
        name="password"
        label="Password"
        error={errors.password?.message}
        showInfoIcon
        onInfoPress={() => setShowPasswordInfo(true)}
        inputProps={{
          accessibilityLabel: "Password",
          autoCapitalize: "none",
          secureTextEntry: true,
        }}
      />
      
      <PasswordStrengthMeter password={getValues('password')} />
      
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16 }}>
        <PaperText style={{ color: theme.colors.text, marginRight: 8 }}>
          Professional Account?
        </PaperText>
        <Controller
          control={control}
          name="pro"
          render={({ field: { value, onChange } }) => (
            <Switch value={value} onValueChange={onChange} />
          )}
        />
      </View>
    </>
  );

  const renderStep2 = () => (
    <>
      <PaperText style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: 16,
      }}>
        Account Activation
      </PaperText>
      
      <PaperText style={{
        fontSize: 14,
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: 24,
      }}>
        We've sent a 6-digit code to {getValues('email')}
      </PaperText>
      
      <FormField
        control={control}
        name="activationCode"
        label="Activation Code"
        error={errors.activationCode?.message}
        inputProps={{
          accessibilityLabel: "Activation Code",
          keyboardType: "number-pad",
          maxLength: 6,
        }}
      />
      
      <PaperButton
        mode="text"
        onPress={() => console.log('Resending activation code')}
        style={{ marginTop: 8 }}
      >
        Resend Code
      </PaperButton>
    </>
  );

  const renderStep3 = () => (
    <>
      <SubscriptionOptions
        plans={SUBSCRIPTION_PLANS}
        selectedPlan={selectedPlan || '3'}
        onSelectPlan={(planId) => setValue('selectedPlan', planId)}
      />
      
      <View style={{ width: '100%', marginTop: 16 }}>
        <PaperTextInput
          label="Voucher Code (Optional)"
          value={voucherCode}
          onChangeText={(text) => setValue('voucherCode', text)}
          onBlur={handleVoucherValidation}
          mode="outlined"
          style={{ marginBottom: 16 }}
        />
        
        {voucherDiscount > 0 && (
          <PaperText style={{
            color: theme.colors.success,
            textAlign: 'center',
            marginBottom: 16,
          }}>
            {voucherDiscount}% discount applied!
          </PaperText>
        )}
        
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingVertical: 16,
          borderTopWidth: 1,
          borderColor: theme.colors.border,
        }}>
          <PaperText style={{ fontSize: 18, fontWeight: 'bold' }}>Total:</PaperText>
          <PaperText style={{ fontSize: 18, fontWeight: 'bold' }}>${total.toFixed(2)}</PaperText>
        </View>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
          <Controller
            control={control}
            name="agreeToTerms"
            render={({ field: { value, onChange } }) => (
              <Checkbox
                status={value ? 'checked' : 'unchecked'}
                onPress={() => onChange(!value)}
              />
            )}
          />
          <PaperText style={{ flex: 1, marginLeft: 8 }}>
            I agree to the Terms & Conditions and Privacy Policy
          </PaperText>
        </View>
        
        {errors.agreeToTerms && (
          <PaperText style={{
            color: theme.colors.error,
            textAlign: 'center',
            marginBottom: 16,
          }}>
            {errors.agreeToTerms.message}
          </PaperText>
        )}
      </View>
    </>
  );

  const renderStep4 = () => (
    <>
      <PaperText style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: 16,
      }}>
        Professional Validation
      </PaperText>
      
      <FormField
        control={control}
        name="orgId"
        label="Organization ID"
        error={errors.orgId?.message}
        inputProps={{
          accessibilityLabel: "Organization ID",
        }}
      />
      
      <PaperText style={{
        fontSize: 12,
        color: theme.colors.accent,
        textAlign: 'center',
        marginTop: 8,
      }}>
        Your professional credentials will be verified within 24 hours
      </PaperText>
    </>
  );

  const getStepTitle = () => {
    switch (step) {
      case 1: return 'CREATE ACCOUNT';
      case 2: return 'ACTIVATE ACCOUNT';
      case 3: return 'CHOOSE PLAN';
      case 4: return 'PROFESSIONAL SETUP';
      default: return 'CREATE ACCOUNT';
    }
  };

  const renderCurrentStep = () => {
    switch (step) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return renderStep1();
    }
  };

  const maxSteps = pro ? 4 : 3;
  const isLastStep = step === maxSteps;

  return (
    <KeyboardAvoidingView
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: 'transparent',
      }}
      behavior="height"
      keyboardVerticalOffset={0}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 24,
          paddingBottom: 32,
        }}
        style={{ backgroundColor: 'transparent', flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SafeAreaView style={{ flex: 1, width: '100%', backgroundColor: 'transparent' }}>
          <LinearGradient
            colors={[theme.colors.gradientStart, theme.colors.gradientEnd]}
            style={[styles.gradient, { flex: 1, backgroundColor: 'transparent', minHeight: '100%' }]}
          >
            {/* Header Section: WELCOME, App Icon, App Name */}
            <View style={{ alignItems: 'center', marginBottom: 8 }}>
              <PaperText
                style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: theme.colors.primary,
                  letterSpacing: 1,
                  marginTop: 8,
                  fontFamily: theme.fonts.heading,
                }}
              >
                WELCOME
              </PaperText>
              <View
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: 36,
                  padding: 4,
                  marginTop: 4,
                  marginBottom: 4,
                }}
              >
                <Image
                  source={require('../../../assets/icon.png')}
                  style={{ width: 72, height: 72, borderRadius: 36 }}
                />
              </View>
              <PaperText
                style={{
                  fontSize: 22,
                  fontWeight: 'bold',
                  color: theme.colors.primary,
                  marginBottom: 4,
                  letterSpacing: 1.2,
                  fontFamily: theme.fonts.heading,
                }}
              >
                BRAINFITSOCIETY
              </PaperText>
            </View>
            <View
              style={{
                alignSelf: 'center',
                width: 340,
                padding: 16,
                borderRadius: 16,
                shadowColor: theme.colors.primary,
                shadowOpacity: 0.18,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 4 },
                backgroundColor: 'transparent',
              }}
            >
              <PaperText
                style={{
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: theme.colors.text,
                  marginBottom: 18,
                  textAlign: 'center',
                  letterSpacing: 0.5,
                  fontFamily: theme.fonts.heading,
                }}
              >
                {getStepTitle()}
              </PaperText>
              
              {renderCurrentStep()}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  width: '100%',
                }}
              >
                <PaperButton
                  mode="contained"
                  onPress={handleNext}
                  style={[buttonStyle(theme), { width: 120 }]}
                  accessibilityLabel={
                    step < (pro ? 4 : 3) ? 'Next step' : 'Register'
                  }
                  labelStyle={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 18,
                  }}
                >
                  {step < (pro ? 4 : 3) ? 'Next' : 'Register'}
                </PaperButton>
              </View>
            </View>
            {/* Bottom login prompt - single line */}
            <View style={{ marginTop: 12, alignItems: 'center' }}>
              <PaperText
                style={{
                  color: theme.colors.accent,
                  fontSize: 15,
                  fontFamily: theme.fonts.medium,
                }}
              >
                Already have an account?{' '}
                <PaperText
                  style={{
                    color: theme.colors.primary,
                    fontWeight: 'bold',
                    textDecorationLine: 'underline',
                    fontFamily: theme.fonts.heading,
                  }}
                >
                  Click here to login!
                </PaperText>
              </PaperText>
            </View>
          </LinearGradient>
        </SafeAreaView>
      </ScrollView>
      
      {/* Password Info Dialog */}
      <Portal>
        <Dialog
          visible={showPasswordInfo}
          onDismiss={() => setShowPasswordInfo(false)}
        >
          <Dialog.Title>Password Requirements</Dialog.Title>
          <Dialog.Content>
            <PaperText>
              Your password should be comprised of at least 12 characters. Use a combo of uppercase letters, lowercase letters, numbers, and even some special characters (!, @, $, %, ^, &, *, +, #). Change your password several times a year! Make sure that your new password is not similar to your older ones.
            </PaperText>
          </Dialog.Content>
          <Dialog.Actions>
            <PaperButton onPress={() => setShowPasswordInfo(false)}>
              Got it!
            </PaperButton>
          </Dialog.Actions>
        </Dialog>
        
        <Dialog
          visible={showEmailExists}
          onDismiss={() => setShowEmailExists(false)}
        >
          <Dialog.Title>Email Already Exists</Dialog.Title>
          <Dialog.Content>
            <PaperText>
              An account with this email already exists. Would you like to login instead?
            </PaperText>
          </Dialog.Content>
          <Dialog.Actions>
            <PaperButton
              onPress={() => {
                setShowEmailExists(false);
                // Navigate to login screen
              }}
            >
              Login
            </PaperButton>
            <PaperButton onPress={() => setShowEmailExists(false)}>
              Cancel
            </PaperButton>
          </Dialog.Actions>
        </Dialog>
        
        <Dialog
          visible={showSuccess}
          onDismiss={() => setShowSuccess(false)}
        >
          <Dialog.Title>Registration Successful!</Dialog.Title>
          <Dialog.Content>
            <PaperText>
              Welcome to BrainFit Society! Your account has been created successfully.
            </PaperText>
          </Dialog.Content>
          <Dialog.Actions>
            <PaperButton onPress={() => setShowSuccess(false)}>
              Continue
            </PaperButton>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createAccount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 18,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  card: {},
  fieldGroup: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    fontSize: 15,
    color: '#333',
    marginBottom: 4,
    fontWeight: 'bold',
  },
  error: {
    color: '#d32f2f',
    textAlign: 'center',
    marginTop: 8,
    fontSize: 15,
  },
});

export default RegisterScreen;
