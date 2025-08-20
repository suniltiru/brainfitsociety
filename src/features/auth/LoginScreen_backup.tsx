import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { login } from '../../utils/api';
import { useThemeMode } from '../../app/ThemeContext';
import { 
  Provider as PaperProvider, 
  Button as PaperButton, 
  Card, 
  Title, 
  Text as PaperText 
} from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { 
  Animated, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import FormField from '../../components/FormField';

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
  Activation: undefined;
  TwoFA: undefined;
  ForgotPassword: undefined;
  Register: undefined;
};

// Form validation schema
const schema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required'),
});

interface FormData {
  email: string;
  password: string;
}

const LoginScreen = () => {
  const [error, setError] = useState('');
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
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setError('');
    setIsLoading(true);
    
    try {
      const res = await login(data.email, data.password);
      if (res.requiresActivation) {
        navigation.navigate('Activation');
        return;
      }
      if (res.requires2FA) {
        navigation.navigate('TwoFA');
        return;
      }
      if (res.token) {
        // Save token in SecureStore in real app
        navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
        return;
      }
      setError('Unable to login. Please try again later.');
    } catch (e: any) {
      if (e?.message && typeof e.message === 'string') {
        setError(e.message);
      } else {
        setError('Unable to login. Please check your credentials or try again later.');
      }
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
                    style={{ width: 140, height: 140, marginBottom: 16 }}
                  />
                  
                  <Title style={{ 
                    textAlign: 'center', 
                    color: theme.colors.primary, 
                    marginBottom: 18, 
                    fontSize: 32, 
                    fontFamily: theme.fonts.heading 
                  }}>
                    Welcome Back
                  </Title>
                  
                  <FormField
                    control={control}
                    name="email"
                    label="Email"
                    error={errors.email?.message}
                    inputProps={{
                      keyboardType: "email-address",
                      autoCapitalize: "none",
                      accessibilityLabel: "Email",
                      placeholder: "Enter your email",
                    }}
                  />
                  
                  <FormField
                    control={control}
                    name="password"
                    label="Password"
                    error={errors.password?.message}
                    inputProps={{
                      secureTextEntry: true,
                      autoCapitalize: "none",
                      accessibilityLabel: "Password",
                      placeholder: "Enter your password",
                    }}
                  />
                  
                  {error ? (
                    <PaperText style={{ 
                      color: theme.colors.error, 
                      textAlign: 'center', 
                      marginBottom: 12, 
                      fontSize: 15 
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
                      marginBottom: 16, 
                      backgroundColor: theme.colors.primary, 
                      borderRadius: theme.roundness * 2, 
                      width: 260, 
                      height: 48, 
                      justifyContent: 'center', 
                      elevation: 2 
                    }}
                    labelStyle={{ 
                      color: '#fff', 
                      fontWeight: 'bold', 
                      fontSize: 18, 
                      letterSpacing: 1 
                    }}
                  >
                    {isLoading ? 'Logging in...' : 'Login'}
                  </PaperButton>
                  
                  <PaperButton
                    mode="text"
                    onPress={() => navigation.navigate('ForgotPassword')}
                    style={{ 
                      marginBottom: 8, 
                      borderRadius: theme.roundness * 2, 
                      width: 260, 
                      height: 40, 
                      justifyContent: 'center' 
                    }}
                    labelStyle={{ 
                      color: theme.colors.accent, 
                      fontWeight: 'bold', 
                      fontSize: 16 
                    }}
                  >
                    Forgot Password?
                  </PaperButton>
                  
                  <PaperButton
                    mode="text"
                    onPress={() => navigation.navigate('Register')}
                    style={{ 
                      borderRadius: theme.roundness * 2, 
                      width: 260, 
                      height: 40, 
                      justifyContent: 'center' 
                    }}
                    labelStyle={{ 
                      color: theme.colors.accent, 
                      fontWeight: 'bold', 
                      fontSize: 16 
                    }}
                  >
                    Create Account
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

export default LoginScreen;
