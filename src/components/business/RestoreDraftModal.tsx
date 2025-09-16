import React, { useRef, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, Pressable, Animated } from 'react-native';

interface RestoreDraftModalProps {
  visible: boolean;
  onContinue: () => void;
  onDiscard: () => void;
  draftSummary?: string;
}

const RestoreDraftModal: React.FC<RestoreDraftModalProps> = ({ visible, onContinue, onDiscard, draftSummary }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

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

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    minWidth: 280,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1976d2',
  },
  summary: {
    fontSize: 15,
    color: '#333',
    marginBottom: 18,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginHorizontal: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  continue: {
    backgroundColor: '#1976d2',
  },
  discard: {
    backgroundColor: '#e53935',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pressed: {
    opacity: 0.7,
    backgroundColor: '#1565c0',
  },
});

export default RestoreDraftModal;
