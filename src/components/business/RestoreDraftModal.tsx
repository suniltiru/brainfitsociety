import React, { useRef, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { useAppTheme } from '../../theme/useAppTheme';

interface RestoreDraftModalProps {
  visible: boolean;
  onContinue: () => void;
  onDiscard: () => void;
  draftSummary?: string;
}

const RestoreDraftModal: React.FC<RestoreDraftModalProps> = ({ visible, onContinue, onDiscard, draftSummary }) => {
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    box: {
      backgroundColor: colors.neutral.white,
      padding: spacing.lg,
      borderRadius: 12,
      minWidth: 280,
      alignItems: 'center',
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    title: {
      ...typography.h5,
      marginBottom: spacing.sm,
      color: colors.primary.main,
      textAlign: 'center',
    },
    summary: {
      ...typography.body1,
      color: colors.neutral[700],
      marginBottom: spacing.md,
      textAlign: 'center',
      lineHeight: 22,
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: spacing.sm,
      gap: spacing.md,
    },
    button: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.lg,
      borderRadius: 8,
      minWidth: 100,
      alignItems: 'center',
    },
    continue: {
      backgroundColor: colors.primary.main,
    },
    discard: {
      backgroundColor: colors.semantic.error,
    },
    buttonText: {
      ...typography.button,
      color: colors.neutral.white,
    },
    pressed: {
      opacity: 0.7,
    },
  });

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, fadeAnim]);

  return (
    <Modal visible={visible} transparent animationType="none" accessibilityViewIsModal>
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]} accessible accessibilityRole="alert" accessibilityLabel="Restore draft dialog">
        <View style={styles.box} accessible accessibilityLabel="Restore draft options">
          <Text style={styles.title} accessibilityRole="header" accessibilityLabel="Restore Incomplete Test">Restore Incomplete Test?</Text>
          <Text style={styles.summary} accessibilityRole="text" accessibilityLabel={draftSummary ? `Draft summary: ${draftSummary}` : 'You have an unfinished test. Would you like to continue or discard it?'}>
            {draftSummary ? `Draft summary: ${draftSummary}` : 'You have an unfinished test. Would you like to continue or discard it?'}
          </Text>
          <View style={styles.buttonRow}>
            <Pressable
              style={({ pressed }) => [styles.button, styles.continue, pressed && styles.pressed]}
              onPress={onContinue}
              accessibilityRole="button"
              accessibilityLabel="Continue test"
            >
              <Text style={styles.buttonText} accessibilityLabel="Continue">Continue</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.button, styles.discard, pressed && styles.pressed]}
              onPress={onDiscard}
              accessibilityRole="button"
              accessibilityLabel="Discard test"
            >
              <Text style={styles.buttonText} accessibilityLabel="Discard">Discard</Text>
            </Pressable>
          </View>
        </View>
      </Animated.View>
    </Modal>
  );
};

export default RestoreDraftModal;
