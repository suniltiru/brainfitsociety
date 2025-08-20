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
  Dimensions,
} from 'react-native';
import {
  Button as PaperButton,
  Text as PaperText,
  Card,
  Title,
  Provider as PaperProvider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import QRCode from 'react-native-qrcode-svg';

type RootStackParamList = {
  Login: undefined;
  TwoFA: undefined;
  QRSetup: undefined;
};

const QRSetupScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useThemeMode();
  const [qrSecret] = useState('JBSWY3DPEHPK3PXP'); // Demo secret - replace with actual

  const cardAnim = React.useRef(new Animated.Value(0)).current;
  
  React.useEffect(() => {
    Animated.spring(cardAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, [cardAnim]);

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

  const qrValue = `otpauth://totp/BrainFitSociety:user@example.com?secret=${qrSecret}&issuer=BrainFitSociety`;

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
                    marginBottom: 16,
                    fontSize: 16,
                    fontWeight: 'bold',
                  }}>
                    Add your account to Google Authenticator
                  </PaperText>
                  
                  <PaperText style={{
                    textAlign: 'center',
                    color: theme.colors.accent,
                    marginBottom: 24,
                    fontSize: 14,
                    lineHeight: 20,
                  }}>
                    After clicking the "+" icon in Google Authenticator, use the camera to scan the QR code on the screen
                  </PaperText>
                  
                  {/* QR Code */}
                  <View style={{
                    backgroundColor: 'white',
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 24,
                    elevation: 4,
                  }}>
                    <QRCode
                      value={qrValue}
                      size={200}
                      backgroundColor="white"
                      color="black"
                    />
                  </View>
                  
                  <PaperButton
                    mode="text"
                    onPress={() => {
                      // Show manual entry dialog with secret
                    }}
                    style={{
                      borderRadius: theme.roundness * 2,
                      width: 260,
                      height: 40,
                      justifyContent: 'center',
                      marginBottom: 16,
                    }}
                    labelStyle={{
                      color: theme.colors.accent,
                      fontSize: 14,
                      textDecorationLine: 'underline',
                    }}
                  >
                    Can't scan the QR code?
                  </PaperButton>
                  
                  <PaperButton
                    mode="contained"
                    onPress={() => navigation.navigate('TwoFA')}
                    style={{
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
                    I've Added the Account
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
        </SafeAreaView>
      </LinearGradient>
    </PaperProvider>
  );
};

export default QRSetupScreen;
