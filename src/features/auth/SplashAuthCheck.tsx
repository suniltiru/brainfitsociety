import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeMode } from '../../app/ThemeContext';
import {
  Provider as PaperProvider,
  Text as PaperText,
  ActivityIndicator as PaperActivityIndicator,
} from 'react-native-paper';
import LottieView from 'lottie-react-native';

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
};

// import SecureStore from 'expo-secure-store'; // Use for real token storage

const SplashAuthCheck = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useThemeMode();

  useEffect(() => {
    // Simulate token check
    setTimeout(() => {
      // Replace with actual token check logic
      const token = null; // e.g. await SecureStore.getItemAsync('token');
      if (token) {
        // Validate token with backend
        navigation.reset({ 
          index: 0, 
          routes: [{ name: 'Home' as keyof RootStackParamList }] 
        });
      } else {
        navigation.reset({ 
          index: 0, 
          routes: [{ name: 'Login' as keyof RootStackParamList }] 
        });
      }
    }, 2000); // Extended time to show the splash
  }, [navigation]);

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
          <View style={{ 
            flex: 1, 
            justifyContent: 'center', 
            alignItems: 'center',
            paddingHorizontal: 24,
          }}>
            {/* App Logo/Icon */}
            <View style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: theme.colors.primary,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 32,
              elevation: 8,
              shadowColor: theme.colors.primary,
              shadowOpacity: 0.3,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 8 }
            }}>
              <PaperText style={{
                color: '#fff',
                fontSize: 48,
                fontWeight: 'bold',
                fontFamily: theme.fonts.heading,
              }}>
                BF
              </PaperText>
            </View>
            
            <PaperText style={{
              fontSize: 36,
              fontWeight: 'bold',
              color: theme.colors.primary,
              textAlign: 'center',
              marginBottom: 8,
              fontFamily: theme.fonts.heading,
            }}>
              BrainFit Society
            </PaperText>
            
            <PaperText style={{
              fontSize: 16,
              color: theme.colors.accent,
              textAlign: 'center',
              marginBottom: 48,
              fontFamily: theme.fonts.medium,
            }}>
              Train Your Mind, Transform Your Life
            </PaperText>
            
            {/* Loading Animation */}
            <View style={{ alignItems: 'center' }}>
              <PaperActivityIndicator 
                size="large" 
                color={theme.colors.primary}
                style={{ marginBottom: 16 }}
              />
              <PaperText style={{
                fontSize: 14,
                color: theme.colors.text,
                textAlign: 'center',
                fontFamily: theme.fonts.regular,
              }}>
                Loading your experience...
              </PaperText>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </PaperProvider>
  );
};

export default SplashAuthCheck;
