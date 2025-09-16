import React from 'react';
import { View, ActivityIndicator, StyleSheet, Modal, Text } from 'react-native';
import LottieView from 'lottie-react-native';
import { DesignSystem } from '../../theme/DesignSystem';

interface LoaderOverlayProps {
  visible: boolean;
  message?: string;
  useLottie?: boolean;
  lottieSource?: any;
}

const LoaderOverlay: React.FC<LoaderOverlayProps> = ({ visible, message, useLottie, lottieSource }) => {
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
          <ActivityIndicator size="large" color={DesignSystem.colors.neutral.white} accessibilityLabel="Loading" />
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

const styles = StyleSheet.create({
  overlay: {
    ...DesignSystem.utils.layout.absoluteFill,
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.black, 0.6),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  lottie: {
    width: 120,
    height: 120,
  },
  messageBox: {
    marginTop: DesignSystem.spacing.md,
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.black, 0.7),
    padding: DesignSystem.spacing.md,
    borderRadius: DesignSystem.borderRadius.sm,
  },
  messageText: {
    ...DesignSystem.typography.body1,
    color: DesignSystem.colors.neutral.white,
    textAlign: 'center',
  },
});

export default LoaderOverlay;
