import React, { useEffect, useRef } from 'react';
import { Snackbar } from 'react-native-paper';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type SnackbarType = 'success' | 'error' | 'info';

interface AppSnackbarProps {
  visible: boolean;
  message: string;
  onDismiss: () => void;
  type?: SnackbarType;
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
}

const getSnackbarStyle = (type: SnackbarType = 'info') => {
  switch (type) {
    case 'success':
      return styles.success;
    case 'error':
      return styles.error;
    default:
      return styles.info;
  }
};

const iconMap = {
  success: 'check-circle',
  error: 'alert-circle',
  info: 'information',
};

const AppSnackbar: React.FC<AppSnackbarProps> = ({
  visible,
  message,
  onDismiss,
  type = 'info',
  actionLabel = 'Close',
  onAction,
  duration = 3000,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, duration, onDismiss, fadeAnim]);

  return (
    <Animated.View style={{ opacity: fadeAnim }} pointerEvents={visible ? 'auto' : 'none'}>
      <Snackbar
        visible={visible}
        onDismiss={onDismiss}
        duration={duration}
        style={getSnackbarStyle(type)}
        action={{ label: actionLabel, onPress: onAction || onDismiss }}
        accessibilityRole="alert"
        accessibilityLabel={type + ' snackbar: ' + message}
      >
        <View style={styles.row}>
          <MaterialCommunityIcons
            name={iconMap[type] as any}
            size={20}
            color="#fff"
            style={{ marginRight: 8 }}
            accessibilityLabel={type + ' icon'}
          />
          <Text accessibilityLabel={message} style={styles.message}>{message}</Text>
        </View>
      </Snackbar>
    </Animated.View>
  );
};


const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  message: {
    color: '#fff',
    fontSize: 16,
    flexShrink: 1,
  },
  success: {
    backgroundColor: '#43a047',
  },
  error: {
    backgroundColor: '#e53935',
  },
  info: {
    backgroundColor: '#1976d2',
  },
});

export default AppSnackbar;
