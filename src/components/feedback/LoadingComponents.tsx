/**
 * Professional Loading Components
 * 
 * Enterprise-grade loading indicators with animations,
 * skeleton screens, and accessibility features.
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Animated,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme';

const { width } = Dimensions.get('window');

// ===============================
// LOADING INDICATOR COMPONENT
// ===============================

interface LoadingIndicatorProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
  message?: string;
  fullScreen?: boolean;
  overlay?: boolean;
  style?: ViewStyle;
}

export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  size = 'medium',
  color,
  message,
  fullScreen = false,
  overlay = false,
  style,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const defaultColor = color || colors.primary.main;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const sizeMap = {
    small: 20,
    medium: 32,
    large: 48,
  };

  const containerStyle = [
    fullScreen && styles.fullScreen,
    overlay && styles.overlay,
    styles.container,
    style,
  ];

  const messageStyle = [
    styles.message,
    { color, fontSize: size === 'large' ? 16 : 14 },
  ];

  return (
    <Animated.View style={[containerStyle, { opacity: fadeAnim }]}>
      <ActivityIndicator size={sizeMap[size]} color={color} />
      {message && <Text style={messageStyle}>{message}</Text>}
    </Animated.View>
  );
};

// ===============================
// SKELETON SCREEN COMPONENTS
// ===============================

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const SkeletonRect: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 4,
  style,
}) => {
  const { colors, spacing, typography, borderRadius: themeBorderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, themeBorderRadius, shadows);
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.neutral[200], colors.neutral[300]],
  });

  return (
    <Animated.View
      style={[
        {
          width: typeof width === 'string' ? width : width,
          height,
          borderRadius,
          backgroundColor,
        } as any,
        style,
      ]}
    />
  );
};

export const SkeletonCircle: React.FC<{ size: number; style?: ViewStyle }> = ({
  size,
  style,
}) => {
  return (
    <SkeletonRect
      width={size}
      height={size}
      borderRadius={size / 2}
      style={style}
    />
  );
};

// ===============================
// LOADING OVERLAY
// ===============================

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
  onPress?: () => void;
  cancelable?: boolean;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  visible,
  message = 'Loading...',
  onPress,
  cancelable = false,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: visible ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
      <View style={styles.overlayContent}>
        <ActivityIndicator size="large" color={colors.primary.main} />
        <Text style={styles.overlayMessage}>{message}</Text>
        {cancelable && onPress && (
          <Text style={styles.cancelText} onPress={onPress}>
            Cancel
          </Text>
        )}
      </View>
    </Animated.View>
  );
};

// ===============================
// PULSE LOADING ANIMATION
// ===============================

interface PulseLoaderProps {
  size?: number;
  color?: string;
  count?: number;
  style?: ViewStyle;
}

export const PulseLoader: React.FC<PulseLoaderProps> = ({
  size = 8,
  color,
  count = 3,
  style,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const defaultColor = color || colors.primary.main;
  const animatedValues = useRef(
    Array.from({ length: count }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const animations = animatedValues.map((animatedValue, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 200),
          Animated.timing(animatedValue, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      )
    );

    Animated.stagger(200, animations).start();

    return () => {
      animations.forEach(animation => animation.stop());
    };
  }, []);

  return (
    <View style={[styles.pulseContainer, style]}>
      {animatedValues.map((animatedValue, index) => (
        <Animated.View
          key={index}
          style={[
            styles.pulseDot,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: defaultColor,
              opacity: animatedValue,
              transform: [
                {
                  scale: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1.2],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
};

// ===============================
// ENHANCED LOADING SCREEN
// ===============================

interface EnhancedLoadingScreenProps {
  message?: string;
  subtitle?: string;
  showProgress?: boolean;
  progress?: number;
  logo?: React.ReactNode;
}

export const EnhancedLoadingScreen: React.FC<EnhancedLoadingScreenProps> = ({
  message = 'Loading BrainFit Society...',
  subtitle,
  showProgress = false,
  progress = 0,
  logo,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (showProgress) {
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [progress]);

  return (
    <View style={styles.enhancedLoadingContainer}>
      <LinearGradient
        colors={colors.gradients.primary}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <Animated.View style={[styles.enhancedContent, { opacity: fadeAnim }]}>
          {logo || (
            <View style={styles.defaultLogo}>
              <Text style={styles.logoEmoji}>🧠</Text>
            </View>
          )}

          <PulseLoader style={{ marginTop: spacing.xl }} />

          <Text style={styles.enhancedMessage}>{message}</Text>
          {subtitle && <Text style={styles.enhancedSubtitle}>{subtitle}</Text>}

          {showProgress && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    {
                      width: progressAnim.interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0%', '100%'],
                      }),
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>{Math.round(progress)}%</Text>
            </View>
          )}
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

// ===============================
// STYLES
// ===============================

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  fullScreen: {
    flex: 1,
    backgroundColor: colors.neutral.white,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  message: {
    marginTop: spacing.sm,
    textAlign: 'center',
    ...typography.body1,
  },
  overlayContent: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    minWidth: 200,
    ...shadows.lg,
  },
  overlayMessage: {
    marginTop: spacing.md,
    ...typography.body1,
    color: colors.neutral[700],
    textAlign: 'center',
  },
  cancelText: {
    marginTop: spacing.md,
    ...typography.body2,
    color: colors.primary.main,
    fontWeight: '600',
  },
  pulseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  pulseDot: {
    marginHorizontal: 2,
  },
  enhancedLoadingContainer: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  enhancedContent: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  defaultLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary.main,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.lg,
  },
  logoEmoji: {
    fontSize: 36,
    color: colors.neutral.white,
  },
  enhancedMessage: {
    marginTop: spacing.xl,
    ...typography.h3,
    color: colors.neutral.white,
    textAlign: 'center',
    fontWeight: '600',
  },
  enhancedSubtitle: {
    marginTop: spacing.sm,
    ...typography.body1,
    color: colors.neutral.white,
    opacity: 0.8,
    textAlign: 'center',
  },
  progressContainer: {
    marginTop: spacing.xl,
    width: width * 0.6,
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: colors.neutral.white,
    borderRadius: 3,
    overflow: 'hidden',
    opacity: 0.3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.neutral.white,
    borderRadius: 3,
  },
  progressText: {
    marginTop: spacing.sm,
    ...typography.caption,
    color: colors.neutral.white,
    opacity: 0.8,
  },
});

export default {
  LoadingIndicator,
  SkeletonRect,
  SkeletonCircle,
  LoadingOverlay,
  PulseLoader,
  EnhancedLoadingScreen,
};
