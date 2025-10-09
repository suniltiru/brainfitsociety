import React from 'react';
import { View, ActivityIndicator, StyleSheet, Modal, Text } from 'react-native';
import LottieView from 'lottie-react-native';
import { useAppTheme } from '../../theme';

interface LoaderOverlayProps {
  visible: boolean;
  message?: string;
  useLottie?: boolean;
  lottieSource?: any;
}

const LoaderOverlay: React.FC<LoaderOverlayProps> = ({ visible, message, useLottie, lottieSource }) => {
  const { colors, spacing, typography, borderRadius } = useAppTheme();

  const styles = StyleSheet.create({
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: `rgba(0, 0, 0, 0.6)`,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 999,
    },
    lottie: {
      width: 120,
      height: 120,
    },
    messageBox: {
      marginTop: spacing.md,
      backgroundColor: `rgba(0, 0, 0, 0.7)`,
      padding: spacing.md,
      borderRadius: borderRadius.sm,
    },
    messageText: {
      ...typography.body1,
      color: colors.neutral.white,
      textAlign: 'center',
    },
  });

  if (!visible) return null;
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      accessibilityViewIsModal
      accessible
      accessibilityLabel={message || 'Loading'}
    >
      <View style={styles.overlay} accessible accessibilityRole="alert" accessibilityLabel={message || 'Loading'}>
        {/* Loader animation */}
        {useLottie && lottieSource ? (
          <LottieView source={lottieSource} autoPlay loop style={styles.lottie} />
        ) : (
          <ActivityIndicator size="large" color={colors.neutral.white} accessibilityLabel="Loading" />
        )}
        {message ? (
          <View style={styles.messageBox} accessible accessibilityLabel={message}>
            <Text style={styles.messageText}>{message}</Text>
          </View>
        ) : null}
      </View>
    </Modal>
  );
};

export default LoaderOverlay;
