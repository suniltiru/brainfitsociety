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
import { DesignSystem } from '../theme/DesignSystem';
import { FadeIn, ScaleIn, SlideIn, AnimatedProgress } from '../components/common/AnimationComponents';
import type { RootStackParamList } from '../types';

const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { state: authState } = useAuth();
  
  // Progress animation for loading
  const [progress, setProgress] = React.useState(0);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    // Navigation timeout
    const timer = setTimeout(() => {
      if (authState.isAuthenticated) {
        navigation.replace('Home');
      } else {
        navigation.replace('Login');
      }
    }, 2500);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [authState.isAuthenticated, navigation]);

  return (
    <View style={styles.container}>
        <LinearGradient
          colors={DesignSystem.colors.gradients.primary}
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
        <ScaleIn delay={300}>
          <View style={styles.content}>
            {/* Logo/Icon */}
            <FadeIn delay={500}>
              <View style={styles.logoContainer}>
                <View style={styles.logo}>
                  <Text style={styles.logoIcon}>🧠</Text>
                </View>
              </View>
            </FadeIn>

            {/* Brand Name */}
            <SlideIn direction="up" delay={800}>
              <Text style={styles.brandName}>BrainFit Society</Text>
            </SlideIn>

            <SlideIn direction="up" delay={1000}>
              <Text style={styles.tagline}>Your Wellness Journey Starts Here</Text>
            </SlideIn>

            {/* Loading Indicator */}
            <FadeIn delay={1200}>
              <View style={styles.loadingContainer}>
                <AnimatedProgress
                  progress={progress}
                  width={width * 0.6}
                  height={4}
                  backgroundColor={DesignSystem.utils.hexToRgba(DesignSystem.colors.primary.light, 0.3)}
                  progressColor={DesignSystem.colors.neutral.white}
                />
              </View>
            </FadeIn>
          </View>
        </ScaleIn>

        {/* Bottom Branding */}
        <SlideIn direction="up" delay={1400}>
          <View style={styles.footer}>
            <Text style={styles.version}>Version 2.0</Text>
            <Text style={styles.copyright}>© 2025 BrainFit Society</Text>
          </View>
        </SlideIn>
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
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.primary.light, 0.08),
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
    paddingHorizontal: DesignSystem.spacing.xl,
  },
  logoContainer: {
    marginBottom: DesignSystem.spacing.xl,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: DesignSystem.colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    ...DesignSystem.shadows.xl,
    shadowColor: DesignSystem.colors.primary.dark,
  },
  logoIcon: {
    fontSize: 48,
    color: DesignSystem.colors.neutral.white,
    fontWeight: 'bold',
  },
  brandName: {
    ...DesignSystem.typography.h1,
    fontSize: 32,
    color: DesignSystem.colors.neutral.white,
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.sm,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  tagline: {
    ...DesignSystem.typography.body1,
    color: DesignSystem.colors.neutral.white,
    textAlign: 'center',
    opacity: 0.85,
    marginBottom: DesignSystem.spacing.xxxl,
    fontWeight: '500',
  },
  loadingContainer: {
    width: width * 0.6,
    alignItems: 'center',
  },
  loadingBar: {
    width: '100%',
    height: 4,
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.primary.light, 0.6),
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingProgress: {
    height: '100%',
    width: '70%',
    backgroundColor: DesignSystem.colors.neutral.white,
    borderRadius: 2,
  },
  footer: {
    position: 'absolute',
    bottom: DesignSystem.spacing.xxxl,
    alignItems: 'center',
  },
  version: {
    ...DesignSystem.typography.caption,
    color: DesignSystem.colors.primary.light,
    opacity: 0.8,
    marginBottom: DesignSystem.spacing.xs,
  },
  copyright: {
    ...DesignSystem.typography.caption,
    color: DesignSystem.colors.primary.light,
    opacity: 0.6,
  },
});

export default SplashScreen;
