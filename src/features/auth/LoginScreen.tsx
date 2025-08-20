import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { login } from '../../utils/api';
import GradientBackground from '../../app/GradientBackground';
import { useThemeMode } from '../../app/ThemeContext';
import { Provider as PaperProvider, Button as PaperButton, TextInput as PaperTextInput, Card, Title, Text as PaperText } from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { Animated, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
  Activation: undefined;
  TwoFA: undefined;
  ForgotPassword: undefined;
  Register: undefined;
};

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleLogin = async () => {
    setError('');
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    try {
      const res = await login(email, password);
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
      <GradientBackground style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={64}
        >
          <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
            <Animated.View style={{ opacity: cardAnim, transform: [{ scale: cardAnim }], width: '100%', alignItems: 'center' }}>
              <Card style={{ padding: 32, borderRadius: theme.roundness * 2, backgroundColor: theme.colors.card, elevation: 12, minWidth: 340, maxWidth: 400, alignItems: 'center', shadowColor: theme.colors.primary, shadowOpacity: 0.18, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } }}>
                <LottieView
                  source={require('../../../assets/success-lottie.json')}
                  autoPlay
                  loop
                  style={{ width: 140, height: 140, marginBottom: 16 }}
                />
                <Title style={{ textAlign: 'center', color: theme.colors.primary, marginBottom: 18, fontSize: 32, fontFamily: theme.fonts.heading }}>Welcome Back</Title>
                <PaperTextInput
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  style={{ marginBottom: 18, backgroundColor: theme.colors.surface, borderRadius: theme.roundness * 2, borderWidth: 2, borderColor: theme.colors.primary, width: 260, fontSize: 16 }}
                  mode="outlined"
                  left={<PaperTextInput.Icon icon="email" color={theme.colors.primary} />}
                  outlineColor={theme.colors.primary}
                  activeOutlineColor={theme.colors.primary}
                />
                <PaperTextInput
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  style={{ marginBottom: 18, backgroundColor: theme.colors.surface, borderRadius: theme.roundness * 2, borderWidth: 2, borderColor: theme.colors.primary, width: 260, fontSize: 16 }}
                  mode="outlined"
                  left={<PaperTextInput.Icon icon="lock" color={theme.colors.primary} />}
                  outlineColor={theme.colors.primary}
                  activeOutlineColor={theme.colors.primary}
                />
                {error ? <PaperText style={{ color: theme.colors.error, textAlign: 'center', marginBottom: 12, fontSize: 15 }}>{error}</PaperText> : null}
                <PaperButton
                  mode="contained"
                  onPress={handleLogin}
                  style={{ marginBottom: 16, backgroundColor: theme.colors.primary, borderRadius: theme.roundness * 2, width: 260, height: 48, justifyContent: 'center', elevation: 2 }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold', fontSize: 18, letterSpacing: 1 }}
                >
                  Login
                </PaperButton>
                <PaperButton
                  mode="text"
                  onPress={() => navigation.navigate('ForgotPassword')}
                  style={{ marginBottom: 8, borderRadius: theme.roundness * 2, width: 260, height: 40, justifyContent: 'center' }}
                  labelStyle={{ color: theme.colors.accent, fontWeight: 'bold', fontSize: 16 }}
                >
                  Forgot Password?
                </PaperButton>
                <PaperButton
                  mode="text"
                  onPress={() => navigation.navigate('Register')}
                  style={{ borderRadius: theme.roundness * 2, width: 260, height: 40, justifyContent: 'center' }}
                  labelStyle={{ color: theme.colors.accent, fontWeight: 'bold', fontSize: 16 }}
                >
                  Register
                </PaperButton>
              </Card>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </GradientBackground>
    </PaperProvider>
  );
};

export default LoginScreen;
