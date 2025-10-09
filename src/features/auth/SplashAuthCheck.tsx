import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme/useAppTheme';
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
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();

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

  // Remove paperTheme, use direct colors from DesignAssetColors

  return (
    <LinearGradient
      colors={colors.gradients.primary}
      style={{ flex: 1 }}
    >
        <SafeAreaView style={{ flex: 1 }}>
          <View style={{ 
            flex: 1, 
            justifyContent: 'center', 
            alignItems: 'center',
            paddingHorizontal: spacing.lg,
          }}>
            {/* App Logo/Icon */}
            <View style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: colors.primary.main,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: spacing.xl,
              ...shadows.lg,
              shadowColor: colors.secondary.main,
            }}>
              <PaperText style={{
                color: colors.neutral.white,
                fontSize: 48,
                fontWeight: 'bold',
                fontFamily: typography.h1.fontFamily,
              }}>
                BF
              </PaperText>
            </View>
            
            <PaperText style={{
              ...typography.h1,
              color: colors.primary.main,
              textAlign: 'center',
              marginBottom: spacing.xs,
            }}>
              BrainFit Society
            </PaperText>
            
            <PaperText style={{
              ...typography.body1,
              color: colors.secondary.main,
              textAlign: 'center',
              marginBottom: spacing.xl,
            }}>
              Train Your Mind, Transform Your Life
            </PaperText>
            
            {/* Loading Animation */}
            <View style={{ alignItems: 'center' }}>
              <PaperActivityIndicator 
                size="large" 
                color={colors.primary.main}
                style={{ marginBottom: spacing.md }}
              />
              <PaperText style={{
                ...typography.caption,
                color: colors.neutral[700],
                textAlign: 'center',
              }}>
                Loading your experience...
              </PaperText>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
  );
};

export default SplashAuthCheck;
