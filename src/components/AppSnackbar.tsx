import React from 'react';
import { Snackbar } from 'react-native-paper';

const AppSnackbar = ({ visible, message, onDismiss }: { visible: boolean; message: string; onDismiss: () => void }) => (
  <Snackbar
    visible={visible}
    onDismiss={onDismiss}
    duration={3000}
    action={{ label: 'Close', onPress: onDismiss }}
  >
    {message}
  </Snackbar>
);

export default AppSnackbar;
