import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeMode } from '../../app/ThemeContext';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
} from 'react-native';
import {
  Button as PaperButton,
  Text as PaperText,
  Card,
  Title,
  Provider as PaperProvider,
  Portal,
  Dialog,
  Snackbar,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import FormField from '../../components/FormField';

type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Activation: undefined;
  Home: undefined;
};

// Form validation schema
const schema = yup.object().shape({
  code: yup.string()
    .matches(/^\d{6}$/, 'Code must be 6 digits')
    .required('Activation code is required'),
});

interface FormData {
  code: string;
}

const ActivationScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showResendSnackbar, setShowResendSnackbar] = useState(false);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useThemeMode();

  const cardAnim = React.useRef(new Animated.Value(0)).current;
  
  React.useEffect(() => {
    Animated.spring(cardAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, [cardAnim]);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      code: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError('');
    
    try {
      // TODO: Replace with actual API call
      // await activateAccount(data.code);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo purposes, accept '123456' as valid code
      if (data.code === '123456') {
        setShowSuccess(true);
        setTimeout(() => {
          navigation.reset({ 
            index: 0, 
            routes: [{ name: 'Login' }] 
          });
        }, 2000);
      } else {
        setError('Invalid activation code. Please check and try again.');
        reset({ code: '' });
      }
    } catch (error) {
      console.error('Account activation failed:', error);
      setError('Activation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    setResendLoading(true);
    try {
      // TODO: Replace with actual API call
      // await resendActivationCode();
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setShowResendSnackbar(true);
    } catch (error) {
      console.error('Resend code failed:', error);
      setError('Failed to resend code. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  const paperTheme = {
    dark: theme.dark,
    roundness: theme.roundness,
    colors: {
      primary: theme.colors.primary,
      accent: theme.colors.accent,
      background: theme.colors.background,
      surface: theme.colors.surface,
      text: theme.colors.text,
      error: theme.colors.error,
      card: theme.colors.card,
      border: theme.colors.border,
      notification: theme.colors.notification,
    },
  };

  const SuccessDialog = () => (
    <Portal>
      <Dialog visible={showSuccess} dismissable={false}>
        <Dialog.Content style={{ alignItems: 'center' }}>
          <LottieView
            source={require('../../../assets/success-lottie.json')}
            autoPlay
            loop={false}
            style={{ width: 100, height: 100, marginBottom: 16 }}
          />
          <Title style={{ 
            textAlign: 'center', 
            color: theme.colors.primary,
            marginBottom: 8,
          }}>
            Account Activated!
          </Title>
          <PaperText style={{
            textAlign: 'center',
            color: theme.colors.text,
            fontSize: 16,
          }}>
            Welcome to BrainFit Society! You can now log in to your account.
          </PaperText>
        </Dialog.Content>
      </Dialog>
    </Portal>
  );

  return (
    <PaperProvider theme={paperTheme}>
      <LinearGradient
        colors={[theme.colors.background, theme.colors.surface]}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={64}
          >
            <ScrollView 
              contentContainerStyle={{ 
                flexGrow: 1, 
                justifyContent: 'center', 
                alignItems: 'center',
                paddingBottom: 32,
                paddingHorizontal: 24,
              }} 
              keyboardShouldPersistTaps="handled"
            >
              <Animated.View style={{ 
                opacity: cardAnim, 
                transform: [{ scale: cardAnim }], 
                width: '100%', 
                alignItems: 'center' 
              }}>
                <Card style={{
                  padding: 32,
                  borderRadius: theme.roundness * 2,
                  backgroundColor: theme.colors.card,
                  elevation: 12,
                  minWidth: 340,
                  maxWidth: 400,
                  alignItems: 'center',
                  shadowColor: theme.colors.primary,
                  shadowOpacity: 0.18,
                  shadowRadius: 16,
                  shadowOffset: { width: 0, height: 8 }
                }}>
                  <LottieView
                    source={require('../../../assets/success-lottie.json')}
                    autoPlay
                    loop
                    style={{ width: 120, height: 120, marginBottom: 24 }}
                  />
                  
                  <Title style={{ 
                    textAlign: 'center', 
                    color: theme.colors.primary, 
                    marginBottom: 8,
                    fontSize: 28,
                    fontFamily: theme.fonts.heading 
                  }}>
                    Activate Account
                  </Title>
                  
                  <PaperText style={{
                    textAlign: 'center',
                    color: theme.colors.text,
                    marginBottom: 24,
                    fontSize: 16,
                    lineHeight: 22,
                  }}>
                    We've sent a 6-digit activation code to your email address. Please enter it below to activate your account.
                  </PaperText>
                  
                  <FormField
                    control={control}
                    name="code"
                    label="Activation Code"
                    error={errors.code?.message}
                    inputProps={{
                      keyboardType: "number-pad",
                      maxLength: 6,
                      accessibilityLabel: "Activation Code",
                      placeholder: "000000",
                      textAlign: "center",
                    }}
                  />
                  
                  {error ? (
                    <PaperText style={{
                      color: theme.colors.error,
                      textAlign: 'center',
                      marginTop: 8,
                      fontSize: 14,
                    }}>
                      {error}
                    </PaperText>
                  ) : null}
                  
                  <PaperButton
                    mode="contained"
                    onPress={handleSubmit(onSubmit)}
                    loading={isLoading}
                    disabled={isLoading}
                    style={{
                      marginTop: 24,
                      marginBottom: 16,
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.roundness * 2,
                      width: 260,
                      height: 48,
                      justifyContent: 'center',
                      elevation: 2,
                    }}
                    labelStyle={{
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: 16,
                      letterSpacing: 0.5,
                    }}
                  >
                    {isLoading ? 'Activating...' : 'Activate Account'}
                  </PaperButton>
                  
                  <PaperButton
                    mode="text"
                    onPress={handleResendCode}
                    loading={resendLoading}
                    disabled={resendLoading}
                    style={{
                      borderRadius: theme.roundness * 2,
                      width: 260,
                      height: 40,
                      justifyContent: 'center',
                      marginBottom: 8,
                    }}
                    labelStyle={{
                      color: theme.colors.accent,
                      fontWeight: 'bold',
                      fontSize: 14,
                    }}
                  >
                    {resendLoading ? 'Sending...' : 'Resend Code'}
                  </PaperButton>
                  
                  <PaperButton
                    mode="text"
                    onPress={() => navigation.navigate('Login')}
                    style={{
                      borderRadius: theme.roundness * 2,
                      width: 260,
                      height: 40,
                      justifyContent: 'center',
                    }}
                    labelStyle={{
                      color: theme.colors.accent,
                      fontSize: 14,
                    }}
                  >
                    Back to Login
                  </PaperButton>
                </Card>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
          
          <SuccessDialog />
          
          <Snackbar
            visible={showResendSnackbar}
            onDismiss={() => setShowResendSnackbar(false)}
            duration={3000}
            style={{ backgroundColor: theme.colors.surface }}
          >
            <PaperText style={{ color: theme.colors.text }}>
              Activation code sent! Please check your email.
            </PaperText>
          </Snackbar>
        </SafeAreaView>
      </LinearGradient>
    </PaperProvider>
  );
};

export default ActivationScreen;
