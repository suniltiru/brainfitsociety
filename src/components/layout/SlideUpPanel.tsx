import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  Animated, 
  PanResponder, 
  Dimensions,
  TouchableOpacity,
  Text as RNText
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, Portal, Modal } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

import { useAppTheme } from '../../theme/useAppTheme';

const { height: screenHeight } = Dimensions.get('window');

interface SlideUpPanelProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  height?: number;
  isDark?: boolean;
}

const SlideUpPanel: React.FC<SlideUpPanelProps> = ({
  visible,
  onClose,
  title,
  children,
  height = screenHeight * 0.6,
  isDark = false,
}) => {
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const slideAnim = useRef(new Animated.Value(height)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, slideAnim, opacityAnim, height]);

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gestureState) => {
      return Math.abs(gestureState.dy) > Math.abs(gestureState.dx) && gestureState.dy > 5;
    },
    onPanResponderMove: (_, gestureState) => {
      if (gestureState.dy > 0) {
        slideAnim.setValue(gestureState.dy);
      }
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dy > height * 0.3 || gestureState.vy > 0.5) {
        onClose();
      } else {
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      }
    },
  });

  const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    panel: {
      backgroundColor: isDark ? colors.neutral[900] : colors.neutral.white,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingBottom: insets.bottom,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
    },
    handle: {
      width: 40,
      height: 4,
      backgroundColor: isDark ? colors.neutral[600] : colors.neutral[300],
      borderRadius: 2,
      alignSelf: 'center',
      marginVertical: spacing.sm,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? colors.neutral[700] : colors.neutral[200],
    },
    title: {
      fontSize: 18,
      fontWeight: '600',
      color: isDark ? colors.neutral.white : colors.neutral[900],
    },
    closeButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: isDark ? colors.neutral[800] : colors.neutral[100],
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      padding: spacing.lg,
    },
  });

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  if (!visible) return null;

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onClose} contentContainerStyle={{ flex: 1 }}>
        <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
          <TouchableOpacity 
            style={{ flex: 1 }} 
            activeOpacity={1} 
            onPress={onClose} 
          />
          <Animated.View 
            style={[
              styles.panel, 
              { 
                height, 
                transform: [{ translateY: slideAnim }] 
              }
            ]}
            {...panResponder.panHandlers}
          >
            <View style={styles.handle} />
            
            {title && (
              <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <MaterialCommunityIcons
                    name="close"
                    size={18}
                    color={isDark ? colors.neutral[400] : colors.neutral[600]}
                  />
                </TouchableOpacity>
              </View>
            )}
            
            <View style={styles.content}>
              {children}
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
    </Portal>
  );
};

export default SlideUpPanel;