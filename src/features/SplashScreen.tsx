import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  Animated 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { useAuth } from '../contexts/AuthContext';
import { DesignAssetColors, DesignAssetTypography, DesignAssetLayout } from '../theme/DesignAssetSystem';
import type { RootStackParamList } from '../types';

const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { state: authState } = useAuth();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigation timeout
    const timer = setTimeout(() => {
      if (authState.isAuthenticated) {
        navigation.replace('Home');
      } else {
        navigation.replace('Login');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [authState.isAuthenticated, navigation, fadeAnim, scaleAnim, slideAnim]);

  return (
    <View style={styles.container}>
        <LinearGradient
          colors={DesignAssetColors.teal.gradient}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
        {/* Background Pattern */}
        <View style={styles.backgroundPattern}>
            <View style={[styles.circle, styles.circle1]} />
            <View style={[styles.circle, styles.circle2]} />
            <View style={[styles.circle, styles.circle3]} />
        </View>

        {/* Main Content */}
        <Animated.View 
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [
                { scale: scaleAnim },
                { translateY: slideAnim }
              ],
            },
          ]}
        >
          {/* Logo/Icon */}
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoIcon}>🧠</Text>
            </View>
          </View>

          {/* Brand Name */}
          <Text style={styles.brandName}>BrainFit Society</Text>
          <Text style={styles.tagline}>Your Wellness Journey Starts Here</Text>

          {/* Loading Indicator */}
          <Animated.View style={styles.loadingContainer}>
            <View style={styles.loadingBar}>
              <Animated.View 
                style={[
                  styles.loadingProgress,
                  {
                    opacity: fadeAnim,
                  },
                ]} 
              />
            </View>
          </Animated.View>
        </Animated.View>

        {/* Bottom Branding */}
        <Animated.View 
          style={[
            styles.footer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.version}>Version 2.0</Text>
          <Text style={styles.copyright}>© 2025 BrainFit Society</Text>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // Use teal-to-dark gradient for background
  },
  backgroundPattern: {
    position: 'absolute',
    width: width * 2,
    height: height * 2,
    top: -height / 2,
    left: -width / 2,
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: DesignAssetColors.teal.light,
    opacity: 0.08,
  },
  circle1: {
    width: 300,
    height: 300,
    top: height * 0.2,
    left: width * 0.1,
  },
  circle2: {
    width: 200,
    height: 200,
    top: height * 0.6,
    right: width * 0.1,
  },
  circle3: {
    width: 150,
    height: 150,
    top: height * 0.8,
    left: width * 0.3,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: DesignAssetLayout.spacing.xl,
  },
  logoContainer: {
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: DesignAssetColors.teal.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: DesignAssetColors.teal.dark,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  logoIcon: {
    fontSize: 48,
    color: DesignAssetColors.text.white,
    fontWeight: 'bold',
  },
  brandName: {
    ...DesignAssetTypography.styles.headerLarge,
    color: DesignAssetColors.text.white,
    textAlign: 'center',
    marginBottom: DesignAssetLayout.spacing.sm,
    fontWeight: '800',
    letterSpacing: 1.2,
    // Use fontFamily if available: Typography.brand or heading
  },
  tagline: {
    ...DesignAssetTypography.styles.bodyLarge,
    color: DesignAssetColors.text.white,
    textAlign: 'center',
    opacity: 0.85,
    marginBottom: DesignAssetLayout.spacing.xxl,
    fontWeight: '500',
    // Use accent color for tagline if desired: DesignAssetColors.teal.light
  },
  loadingContainer: {
    width: width * 0.6,
    alignItems: 'center',
  },
  loadingBar: {
    width: '100%',
    height: 4,
    backgroundColor: DesignAssetColors.teal.light + '60',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingProgress: {
    height: '100%',
    width: '70%',
    backgroundColor: DesignAssetColors.background.white,
    borderRadius: 2,
  },
  footer: {
    position: 'absolute',
    bottom: DesignAssetLayout.spacing.xxl,
    alignItems: 'center',
  },
  version: {
    ...DesignAssetTypography.styles.caption,
    color: DesignAssetColors.teal.light,
    opacity: 0.8,
    marginBottom: DesignAssetLayout.spacing.xs,
  },
  copyright: {
    ...DesignAssetTypography.styles.caption,
    color: DesignAssetColors.teal.light,
    opacity: 0.6,
  },
});

export default SplashScreen;
