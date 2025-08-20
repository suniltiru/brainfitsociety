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
  Image,
} from 'react-native';
import {
  Button as PaperButton,
  Text as PaperText,
  Card,
  Title,
  Provider as PaperProvider,
  Portal,
  Dialog,
  Paragraph,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import FormField from '../../components/FormField';

type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  TwoFA: undefined;
};

// Form validation schema
const schema = yup.object().shape({
  code: yup.string()
    .matches(/^\d{6}$/, 'Code must be 6 digits')
    .required('Authentication code is required'),
});

interface FormData {
  code: string;
}

const TwoFAScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [error, setError] = useState('');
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
      // await verify2FACode(data.code);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept '123456' as valid code
      if (data.code === '123456') {
        navigation.reset({ 
          index: 0, 
          routes: [{ name: 'Home' }] 
        });
      } else {
        setError('Invalid authentication code. Please try again.');
        reset({ code: '' });
      }
    } catch (error) {
      console.error('2FA verification failed:', error);
      setError('Verification failed. Please try again.');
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

  const SetupDialog = () => (
    <Portal>
      <Dialog visible={showSetup} onDismiss={() => setShowSetup(false)}>
        <Dialog.Title>Setup Google Authenticator</Dialog.Title>
        <Dialog.Content>
          <Paragraph style={{ marginBottom: 16 }}>
            1. Download Google Authenticator from your app store
          </Paragraph>
          <Paragraph style={{ marginBottom: 16 }}>
            2. Open the app and tap the "+" icon
          </Paragraph>
          <Paragraph style={{ marginBottom: 16 }}>
            3. Select "Scan a QR code"
          </Paragraph>
          <Paragraph>
            4. Scan the QR code displayed on your screen
          </Paragraph>
        </Dialog.Content>
        <Dialog.Actions>
          <PaperButton onPress={() => setShowSetup(false)}>
            Got it!
          </PaperButton>
        </Dialog.Actions>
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
                  {/* App Icon/Logo placeholder */}
                  <View style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: theme.colors.primary,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: 16,
                  }}>
                    <PaperText style={{
                      color: '#fff',
                      fontSize: 32,
                      fontWeight: 'bold',
                    }}>
                      BF
                    </PaperText>
                  </View>
                  
                  <Title style={{ 
                    textAlign: 'center', 
                    color: theme.colors.primary, 
                    marginBottom: 8,
                    fontSize: 24,
                    fontFamily: theme.fonts.heading 
                  }}>
                    WELCOME TO
                  </Title>
                  
                  <Title style={{ 
                    textAlign: 'center', 
                    color: theme.colors.text, 
                    marginBottom: 24,
                    fontSize: 20,
                    fontFamily: theme.fonts.heading 
                  }}>
                    BrainFit Society
                  </Title>
                  
                  <PaperText style={{
                    textAlign: 'center',
                    color: theme.colors.text,
                    marginBottom: 24,
                    fontSize: 16,
                    fontWeight: 'bold',
                  }}>
                    Verify your device
                  </PaperText>
                  
                  <PaperText style={{
                    textAlign: 'center',
                    color: theme.colors.accent,
                    marginBottom: 24,
                    fontSize: 14,
                    lineHeight: 20,
                  }}>
                    Enter the 6-digit code from your Google Authenticator app
                  </PaperText>
                  
                  <FormField
                    control={control}
                    name="code"
                    label="Enter code"
                    error={errors.code?.message}
                    inputProps={{
                      keyboardType: "number-pad",
                      maxLength: 6,
                      accessibilityLabel: "Authentication Code",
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
                    {isLoading ? 'Verifying...' : 'Verify Code and Finish'}
                  </PaperButton>
                  
                  <PaperButton
                    mode="text"
                    onPress={() => setShowSetup(true)}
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
                    Need help setting up?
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
          <SetupDialog />
        </SafeAreaView>
      </LinearGradient>
    </PaperProvider>
  );
};

export default TwoFAScreen;
