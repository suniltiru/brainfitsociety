// Professional Modern 2FA Screen - Clean UX/UI Implementation
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Dimensions,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { RootStackParamList } from '../../types';
import TwoFactorAuthService, { TwoFactorMethod } from '../../services/auth/TwoFactorAuthService';
import { useAuth } from '../../services/ServiceSwitcher';
import { useAppTheme } from '../../theme/useAppTheme';

const { width, height } = Dimensions.get('window');

interface TwoFactorAuthScreenProps {}

type TwoFactorAuthScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'TwoFactorAuth'>;

const TwoFactorAuthScreen: React.FC<TwoFactorAuthScreenProps> = () => {
  const navigation = useNavigation<TwoFactorAuthScreenNavigationProp>();
  const route = useRoute();
  const { complete2FA } = useAuth();
  const insets = useSafeAreaInsets();
  
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();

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
    },
    header: {
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
    },
    headerContent: {
      alignItems: 'center',
      paddingTop: spacing.xl,
      paddingBottom: spacing.xl,
    },
    backButton: {
      position: 'absolute',
      left: 0,
      top: spacing.xl,
      padding: spacing.sm,
    },
    logoContainer: {
      width: 80,
      height: 80,
      borderRadius: 20,
      backgroundColor: colors.neutral[50],
      alignItems: 'center',
      justifyContent: 'center',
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
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    subtitle: {
      ...typography.body1,
      color: colors.neutral[600],
      textAlign: 'center',
      paddingHorizontal: spacing.md,
    },
    form: {
      flex: 1,
      justifyContent: 'center',
      paddingVertical: spacing.md,
    },
    codeContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.xl,
      paddingHorizontal: spacing.xs,
    },
    codeInput: {
      width: 50,
      height: 60,
      borderWidth: 2,
      borderRadius: 12,
      borderColor: colors.neutral[200],
      backgroundColor: colors.neutral[50],
      textAlign: 'center',
      fontSize: 24,
      fontWeight: '600',
      color: colors.neutral[900],
    },
    codeInputFocused: {
      borderColor: colors.primary.main,
      backgroundColor: `${colors.primary.main}10`,
    },
    codeInputFilled: {
      borderColor: colors.primary.main,
      backgroundColor: colors.primary.main,
      color: colors.neutral.white,
    },
    verifyButton: {
      backgroundColor: colors.primary.main,
      borderRadius: 12,
      minHeight: 56,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.lg,
      shadowColor: colors.primary.main,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 6,
    },
    verifyButtonDisabled: {
      backgroundColor: colors.neutral[400],
    },
    verifyButtonText: {
      ...typography.button,
      color: colors.neutral.white,
    },
    resendContainer: {
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    resendText: {
      ...typography.caption,
      color: colors.neutral[600],
      textAlign: 'center',
    },
    resendButton: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
    },
    resendButtonText: {
      ...typography.body1,
      color: colors.primary.main,
      fontWeight: '600',
    },
    footer: {
      alignItems: 'center',
      paddingBottom: spacing.xl,
    },
    helpContainer: {
      backgroundColor: colors.neutral[50],
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: 8,
      alignItems: 'center',
    },
    helpText: {
      ...typography.caption,
      color: colors.neutral[600],
      textAlign: 'center',
      marginLeft: spacing.xs,
    },
    codeInputDisabled: {
      opacity: 0.6,
    },
    resendSection: {
      alignItems: 'center',
      marginVertical: spacing.md,
    },
    timerText: {
      ...typography.caption,
      color: colors.neutral[500],
      textAlign: 'center',
    },
    securityNotice: {
      backgroundColor: colors.neutral[50],
      padding: spacing.md,
      borderRadius: 8,
      marginVertical: spacing.md,
    },
    securityText: {
      ...typography.caption,
      color: colors.neutral[600],
      textAlign: 'center',
    },
  });
  
  // Get parameters from navigation
  const params = route.params as any;
  const verificationType: TwoFactorMethod = params?.method || 'sms';
  const email = params?.email || 'user@example.com';
  const phone = params?.phone || '+1 (555) 123-4567';
  const totpSecret = params?.totpSecret;
  const isSetupMode = params?.isSetup || false;
  
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const twoFactorService = new TwoFactorAuthService();

  // Timer for resend functionality
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-advance to next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyCode = async () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      Alert.alert('Invalid Code', 'Please enter all 6 digits');
      return;
    }

    setIsLoading(true);
    try {
      if (isSetupMode) {
        let result;
        if (verificationType === 'sms') {
          result = await twoFactorService.verifySMSCode(fullCode);
        } else if (verificationType === 'totp') {
          result = await twoFactorService.verifyTOTPCode(fullCode);
        } else {
          throw new Error('Unsupported 2FA method');
        }
        
        if (result.success) {
          Alert.alert(
            'Success',
            'Two-factor authentication has been enabled successfully!',
            [{ text: 'Continue', onPress: () => navigation.navigate('Settings') }]
          );
        } else {
          throw new Error(result.error || 'Verification failed');
        }
      } else {
        await complete2FA(fullCode, verificationType);
      }
    } catch (error) {
      console.error('2FA verification failed:', error);
      Alert.alert('Invalid Code', 'The verification code is incorrect. Please try again.');
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!canResend) return;
    
    try {
      setIsLoading(true);
      if (verificationType === 'sms') {
        await twoFactorService.sendSMSCode(phone);
      } else {
        Alert.alert('Info', 'Please generate a new code from your authenticator app');
        return;
      }
      
      setTimeLeft(60);
      setCanResend(false);
      Alert.alert('Code Sent', 'A new verification code has been sent');
    } catch (error) {
      Alert.alert('Error', 'Failed to resend code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getVerificationMessage = () => {
    switch (verificationType) {
      case 'sms':
        return `We've sent a 6-digit code to ${phone}`;
      case 'email':
        return `We've sent a 6-digit code to ${email}`;
      case 'totp':
        return 'Enter the 6-digit code from your authenticator app';
      default:
        return 'Enter your verification code';
    }
  };

  const isFormValid = code.every(digit => digit.length === 1) && !isLoading;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
            <TouchableOpacity 
              style={[styles.backButton, { top: insets.top + spacing.lg }]} 
              onPress={() => navigation.goBack()}
              disabled={isLoading}
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color={colors.neutral[700]} />
            </TouchableOpacity>
            
            <View style={styles.logoContainer}>
              <MaterialCommunityIcons name="shield-check" size={48} color={colors.primary.main} />
            </View>
            
            <Text style={styles.title}>Verification Code</Text>
            <Text style={styles.subtitle}>{getVerificationMessage()}</Text>
          </View>

          {/* Code Input */}
          <View style={styles.form}>
            <View style={styles.codeContainer}>
              {code.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputRefs.current[index] = ref;
                  }}
                  style={[
                    styles.codeInput,
                    digit && styles.codeInputFilled,
                    isLoading && styles.codeInputDisabled,
                  ]}
                  value={digit}
                  onChangeText={(value) => handleCodeChange(value.slice(-1), index)}
                  onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  selectTextOnFocus
                  editable={!isLoading}
                  autoFocus={index === 0}
                  returnKeyType={index === 5 ? 'done' : 'next'}
                  blurOnSubmit={index === 5}
                />
              ))}
            </View>

            {/* Verify Button */}
            <TouchableOpacity
              style={[styles.verifyButton, !isFormValid && styles.verifyButtonDisabled]}
              onPress={handleVerifyCode}
              disabled={!isFormValid}
            >
              {isLoading ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Text style={styles.verifyButtonText}>Verify Code</Text>
              )}
            </TouchableOpacity>

            {/* Resend Section */}
            <View style={styles.resendSection}>
              {!canResend ? (
                <Text style={styles.timerText}>
                  Resend code in {timeLeft}s
                </Text>
              ) : (
                <TouchableOpacity 
                  onPress={handleResendCode}
                  disabled={isLoading}
                  style={styles.resendButton}
                >
                  <Text style={styles.resendButtonText}>Resend Code</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Security Notice */}
          <View style={styles.footer}>
            <View style={styles.securityNotice}>
              <MaterialCommunityIcons 
                name="information-outline" 
                size={16} 
                color={colors.neutral[600]}
              />
              <Text style={styles.securityText}>
                For your security, this code expires in 5 minutes
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};


export default TwoFactorAuthScreen;
