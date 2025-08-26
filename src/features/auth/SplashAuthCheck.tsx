import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignAssetColors, DesignAssetTypography, DesignAssetLayout } from '../../theme/DesignAssetSystem';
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
  // Remove theme usage, use design asset system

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
      colors={[DesignAssetColors.background.primary, DesignAssetColors.background.secondary]}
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
              backgroundColor: DesignAssetColors.teal.primary,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 32,
              elevation: 8,
              shadowColor: DesignAssetColors.teal.secondary,
              shadowOpacity: 0.3,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 8 }
            }}>
              <PaperText style={{
                color: DesignAssetColors.text.white,
                fontSize: 48,
                fontWeight: 'bold',
                // fontFamily: DesignAssetTypography.fonts.primary,
              }}>
                BF
              </PaperText>
            </View>
            
            <PaperText style={{
              fontSize: 36,
              fontWeight: 'bold',
              color: DesignAssetColors.teal.primary,
              textAlign: 'center',
              marginBottom: 8,
              // fontFamily: DesignAssetTypography.fonts.primary,
            }}>
              BrainFit Society
            </PaperText>
            
            <PaperText style={{
              fontSize: 16,
              color: DesignAssetColors.teal.secondary,
              textAlign: 'center',
              marginBottom: 48,
              // fontFamily: DesignAssetTypography.fonts.medium,
            }}>
              Train Your Mind, Transform Your Life
            </PaperText>
            
            {/* Loading Animation */}
            <View style={{ alignItems: 'center' }}>
              <PaperActivityIndicator 
                size="large" 
                color={DesignAssetColors.teal.primary}
                style={{ marginBottom: 16 }}
              />
              <PaperText style={{
                fontSize: 14,
                color: DesignAssetColors.text.primary,
                textAlign: 'center',
                // fontFamily: DesignAssetTypography.fonts.primary,
              }}>
                Loading your experience...
              </PaperText>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    // End of LinearGradient
  );
};

export default SplashAuthCheck;
