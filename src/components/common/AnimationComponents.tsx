/**
 * Animation Components and Utilities
 * 
 * Professional animations for enhanced user experience
 * including transitions, micro-interactions, and feedback.
 */

import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Animated,
  Easing,
  ViewStyle,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { useAppTheme } from '../../theme';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// ===============================
// FADE IN ANIMATION
// ===============================

interface FadeInProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  style?: ViewStyle;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  duration = 600,
  delay = 0,
  style,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [duration, delay]);

  return (
    <Animated.View style={[style, { opacity: fadeAnim }]}>
      {children}
    </Animated.View>
  );
};

// ===============================
// SLIDE IN ANIMATION
// ===============================

interface SlideInProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
  delay?: number;
  distance?: number;
  style?: ViewStyle;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = 'up',
  duration = 500,
  delay = 0,
  distance = 50,
  style,
}) => {
  const slideAnim = useRef(new Animated.Value(distance)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration,
          easing: Easing.out(Easing.back(1.1)),
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: duration * 0.8,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [duration, delay, distance]);

  const getTransform = () => {
    switch (direction) {
      case 'up':
        return [{ translateY: slideAnim }];
      case 'down':
        return [{ translateY: slideAnim.interpolate({
          inputRange: [0, distance],
          outputRange: [0, -distance],
        }) }];
      case 'left':
        return [{ translateX: slideAnim.interpolate({
          inputRange: [0, distance],
          outputRange: [0, -distance],
        }) }];
      case 'right':
        return [{ translateX: slideAnim }];
      default:
        return [{ translateY: slideAnim }];
    }
  };

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: fadeAnim,
          transform: getTransform(),
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

// ===============================
// SCALE IN ANIMATION
// ===============================

interface ScaleInProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  initialScale?: number;
  style?: ViewStyle;
}

export const ScaleIn: React.FC<ScaleInProps> = ({
  children,
  duration = 400,
  delay = 0,
  initialScale = 0.8,
  style,
}) => {
  const scaleAnim = useRef(new Animated.Value(initialScale)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: duration * 0.6,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [duration, delay, initialScale]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

// ===============================
// STAGGERED CHILDREN ANIMATION
// ===============================

interface StaggeredFadeInProps {
  children: React.ReactElement[];
  duration?: number;
  staggerDelay?: number;
  initialDelay?: number;
  style?: ViewStyle;
}

export const StaggeredFadeIn: React.FC<StaggeredFadeInProps> = ({
  children,
  duration = 400,
  staggerDelay = 100,
  initialDelay = 0,
  style,
}) => {
  return (
    <View style={style}>
      {children.map((child, index) => (
        <FadeIn
          key={index}
          duration={duration}
          delay={initialDelay + index * staggerDelay}
        >
          {child}
        </FadeIn>
      ))}
    </View>
  );
};

// ===============================
// BOUNCE ANIMATION
// ===============================

interface BounceProps {
  children: React.ReactNode;
  shouldBounce?: boolean;
  duration?: number;
  style?: ViewStyle;
}

export const Bounce: React.FC<BounceProps> = ({
  children,
  shouldBounce = false,
  duration = 300,
  style,
}) => {
  const bounceAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (shouldBounce) {
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1.1,
          duration: duration / 2,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: duration / 2,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [shouldBounce, duration]);

  return (
    <Animated.View
      style={[
        style,
        {
          transform: [{ scale: bounceAnim }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

// ===============================
// SHAKE ANIMATION
// ===============================

interface ShakeProps {
  children: React.ReactNode;
  shouldShake?: boolean;
  intensity?: number;
  style?: ViewStyle;
}

export const Shake: React.FC<ShakeProps> = ({
  children,
  shouldShake = false,
  intensity = 10,
  style,
}) => {
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (shouldShake) {
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: intensity,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -intensity,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: intensity,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [shouldShake, intensity]);

  return (
    <Animated.View
      style={[
        style,
        {
          transform: [{ translateX: shakeAnim }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

// ===============================
// PROGRESS ANIMATION
// ===============================

interface AnimatedProgressProps {
  progress: number;
  width?: number;
  height?: number;
  backgroundColor?: string;
  progressColor?: string;
  duration?: number;
  style?: ViewStyle;
}

export const AnimatedProgress: React.FC<AnimatedProgressProps> = ({
  progress,
  width = 200,
  height = 8,
  backgroundColor,
  progressColor,
  duration = 500,
  style,
}) => {
  const { colors } = useAppTheme();
  const defaultBackgroundColor = backgroundColor || colors.neutral[200];
  const defaultProgressColor = progressColor || colors.primary.main;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    }).start();
  }, [progress, duration]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  return (
    <View
      style={[
        {
          width,
          height,
          backgroundColor: defaultBackgroundColor,
          borderRadius: height / 2,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <Animated.View
        style={{
          width: progressWidth,
          height: '100%',
          backgroundColor: defaultProgressColor,
          borderRadius: height / 2,
        }}
      />
    </View>
  );
};

// ===============================
// LAYOUT ANIMATIONS
// ===============================

export const LayoutAnimations = {
  easeInOut: {
    duration: 300,
    create: {
      type: LayoutAnimation.Types.easeInEaseOut,
      property: LayoutAnimation.Properties.opacity,
    },
    update: {
      type: LayoutAnimation.Types.easeInEaseOut,
    },
  },
  spring: {
    duration: 400,
    create: {
      type: LayoutAnimation.Types.spring,
      property: LayoutAnimation.Properties.scaleXY,
      springDamping: 0.7,
    },
    update: {
      type: LayoutAnimation.Types.spring,
      springDamping: 0.7,
    },
  },
  linear: {
    duration: 200,
    create: {
      type: LayoutAnimation.Types.linear,
      property: LayoutAnimation.Properties.opacity,
    },
    update: {
      type: LayoutAnimation.Types.linear,
    },
  },
};

// ===============================
// ANIMATION HOOKS
// ===============================

export const useAnimation = (
  initialValue: number = 0,
  config?: Partial<Animated.TimingAnimationConfig>
) => {
  const animatedValue = useRef(new Animated.Value(initialValue)).current;

  const animateTo = (
    toValue: number,
    customConfig?: Partial<Animated.TimingAnimationConfig>
  ) => {
    const finalConfig = {
      duration: 300,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
      ...config,
      ...customConfig,
    };

    return Animated.timing(animatedValue, {
      toValue,
      ...finalConfig,
    }).start();
  };

  return { animatedValue, animateTo };
};

export const useSpringAnimation = (
  initialValue: number = 0,
  config?: Partial<Animated.SpringAnimationConfig>
) => {
  const animatedValue = useRef(new Animated.Value(initialValue)).current;

  const animateTo = (
    toValue: number,
    customConfig?: Partial<Animated.SpringAnimationConfig>
  ) => {
    const finalConfig = {
      tension: 100,
      friction: 8,
      useNativeDriver: true,
      ...config,
      ...customConfig,
    };

    return Animated.spring(animatedValue, {
      toValue,
      ...finalConfig,
    }).start();
  };

  return { animatedValue, animateTo };
};

// ===============================
// BREATH ANIMATION
// ===============================

export const useBreathingAnimation = (
  duration: number = 2000,
  minScale: number = 0.95,
  maxScale: number = 1.05
) => {
  const breathAnim = useRef(new Animated.Value(minScale)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(breathAnim, {
          toValue: maxScale,
          duration: duration / 2,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(breathAnim, {
          toValue: minScale,
          duration: duration / 2,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [duration, minScale, maxScale]);

  return breathAnim;
};

export default {
  FadeIn,
  SlideIn,
  ScaleIn,
  StaggeredFadeIn,
  Bounce,
  Shake,
  AnimatedProgress,
  LayoutAnimations,
  useAnimation,
  useSpringAnimation,
  useBreathingAnimation,
};
