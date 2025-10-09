import React, { useRef, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  Animated, 
  PanResponder,
  Dimensions,
  GestureResponderEvent,
  PanResponderGestureState 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '../../theme/useAppTheme';

const { width: screenWidth } = Dimensions.get('window');

interface SwipeNavigationProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  swipeThreshold?: number;
  velocityThreshold?: number;
  enabled?: boolean;
  style?: any;
}

const SwipeNavigation: React.FC<SwipeNavigationProps> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  swipeThreshold = 50,
  velocityThreshold = 0.3,
  enabled = true,
  style,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const insets = useSafeAreaInsets();
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (
      evt: GestureResponderEvent, 
      gestureState: PanResponderGestureState
    ) => {
      if (!enabled) return false;
      
      const { dx, dy } = gestureState;
      const isHorizontal = Math.abs(dx) > Math.abs(dy);
      const isVertical = Math.abs(dy) > Math.abs(dx);
      
      // Allow swipe if gesture is significant enough
      return (isHorizontal && Math.abs(dx) > 10) || (isVertical && Math.abs(dy) > 10);
    },

    onPanResponderGrant: () => {
      const currentX = (translateX as any)._value || 0;
      const currentY = (translateY as any)._value || 0;
      translateX.setOffset(currentX);
      translateY.setOffset(currentY);
      translateX.setValue(0);
      translateY.setValue(0);
    },

    onPanResponderMove: (evt, gestureState) => {
      // Reduce movement amplitude to prevent excessive visual feedback
      const dampingFactor = 0.3; // Reduced from 0.5
      const maxMovement = 30; // Maximum visual displacement
      
      const clampedDx = Math.max(-maxMovement, Math.min(maxMovement, gestureState.dx * dampingFactor));
      const clampedDy = Math.max(-maxMovement, Math.min(maxMovement, gestureState.dy * dampingFactor));
      
      translateX.setValue(clampedDx);
      translateY.setValue(clampedDy);
    },

    onPanResponderRelease: (_, gestureState) => {
      if (!enabled) return;
      
      const { dx, dy, vx, vy } = gestureState;
      
      translateX.flattenOffset();
      translateY.flattenOffset();
      
      // Reset position with spring animation
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
      ]).start();
      
      // Determine swipe direction and trigger callbacks
      const isHorizontalSwipe = Math.abs(dx) > Math.abs(dy);
      const isVerticalSwipe = Math.abs(dy) > Math.abs(dx);
      
      if (isHorizontalSwipe) {
        if (Math.abs(dx) > swipeThreshold || Math.abs(vx) > velocityThreshold) {
          if (dx > 0 && onSwipeRight) {
            onSwipeRight();
          } else if (dx < 0 && onSwipeLeft) {
            onSwipeLeft();
          }
        }
      } else if (isVerticalSwipe) {
        if (Math.abs(dy) > swipeThreshold || Math.abs(vy) > velocityThreshold) {
          if (dy > 0 && onSwipeDown) {
            onSwipeDown();
          } else if (dy < 0 && onSwipeUp) {
            onSwipeUp();
          }
        }
      }
    },
  });

  const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
    container: {
      flex: 1,
    },
  });

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        {
          transform: [
            { translateX },
            { translateY },
          ],
        },
      ]}
      {...panResponder.panHandlers}
    >
      {children}
    </Animated.View>
  );
};

export default SwipeNavigation;