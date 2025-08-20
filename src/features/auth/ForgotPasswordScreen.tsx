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
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import FormField from '../../components/FormField';

type RootStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
};

// Form validation schema
const schema = yup.object().shape({
  email: yup.string().email('Invalid email address').required('Email is required'),
});

interface FormData {
  email: string;
}

const ForgotPasswordScreen = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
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
    getValues,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      // await forgotPassword(data.email);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
    } catch (error) {
      console.error('Forgot password failed:', error);
      // In real implementation, show error message
    } finally {
      setIsLoading(false);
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

  if (isSubmitted) {
    return (
      <PaperProvider theme={paperTheme}>
        <LinearGradient
          colors={[theme.colors.background, theme.colors.surface]}
          style={{ flex: 1 }}
        >
          <SafeAreaView style={{ flex: 1 }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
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
                    loop={false}
                    style={{ width: 120, height: 120, marginBottom: 24 }}
                  />
                  
                  <Title style={{ 
                    textAlign: 'center', 
                    color: theme.colors.primary, 
                    marginBottom: 16,
                    fontSize: 24,
                    fontFamily: theme.fonts.heading 
                  }}>
                    Check Your Email
                  </Title>
                  
                  <PaperText style={{
                    textAlign: 'center',
                    color: theme.colors.text,
                    marginBottom: 24,
                    fontSize: 16,
                    lineHeight: 24,
                  }}>
                    If an account with{' '}
                    <PaperText style={{ fontWeight: 'bold', color: theme.colors.primary }}>
                      {getValues('email')}
                    </PaperText>
                    {' '}exists, we've sent a password reset link.
                  </PaperText>
                  
                  <PaperText style={{
                    textAlign: 'center',
                    color: theme.colors.accent,
                    marginBottom: 32,
                    fontSize: 14,
                  }}>
                    Please check your email and follow the instructions to reset your password.
                  </PaperText>
                  
                  <PaperButton
                    mode="contained"
                    onPress={() => navigation.navigate('Login')}
                    style={{
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.roundness * 2,
                      width: 200,
                      height: 48,
                      justifyContent: 'center',
                      elevation: 2,
                    }}
                    labelStyle={{
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: 16,
                    }}
                  >
                    Back to Login
                  </PaperButton>
                </Card>
              </Animated.View>
            </View>
          </SafeAreaView>
        </LinearGradient>
      </PaperProvider>
    );
  }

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
                    style={{ width: 100, height: 100, marginBottom: 24 }}
                  />
                  
                  <Title style={{ 
                    textAlign: 'center', 
                    color: theme.colors.primary, 
                    marginBottom: 8,
                    fontSize: 28,
                    fontFamily: theme.fonts.heading 
                  }}>
                    Forgot Password?
                  </Title>
                  
                  <PaperText style={{
                    textAlign: 'center',
                    color: theme.colors.text,
                    marginBottom: 32,
                    fontSize: 16,
                    lineHeight: 22,
                  }}>
                    Enter your email address and we'll send you a link to reset your password.
                  </PaperText>
                  
                  <FormField
                    control={control}
                    name="email"
                    label="Email Address"
                    error={errors.email?.message}
                    inputProps={{
                      keyboardType: "email-address",
                      autoCapitalize: "none",
                      accessibilityLabel: "Email Address",
                      placeholder: "Enter your email",
                    }}
                  />
                  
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
                    {isLoading ? 'Sending...' : 'Send Reset Link'}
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
                      fontWeight: 'bold',
                      fontSize: 14,
                    }}
                  >
                    Back to Login
                  </PaperButton>
                </Card>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </PaperProvider>
  );
};

export default ForgotPasswordScreen;
