import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { setSubscriptionStatus } from '../store/userSlice';
import type { RootState } from '../store/store';
import { useThemeMode } from '../app/ThemeContext';

const SubscriptionScreen = () => {
  const { mode } = useThemeMode();
  const themeColors = mode === 'dark'
    ? { bg: '#181a20', text: '#fff', accent: '#1976d2', error: '#e53935', card: '#23262f' }
    : { bg: '#f5f5f5', text: '#222', accent: '#1976d2', error: '#e53935', card: '#fff' };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: themeColors.bg,
      padding: 24,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      color: themeColors.text,
    },
    error: {
      color: themeColors.error,
      marginBottom: 8,
    },
    button: {
      marginTop: 12,
      backgroundColor: themeColors.accent,
      borderRadius: 8,
    },
    card: {
      backgroundColor: themeColors.card,
      borderRadius: 12,
      padding: 16,
      marginTop: 16,
    },
  });
  const dispatch = useDispatch();
  const status = useSelector((state: RootState) => state.user.subscriptionStatus);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleCancel = async () => {
    setLoading(true);
    setError('');
    try {
      // TODO: Cancel subscription via backend
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch(setSubscriptionStatus('Inactive'));
    } catch {
      setError('Failed to cancel subscription');
    }
    setLoading(false);
  };

  const handleReactivate = async () => {
    setLoading(true);
    setError('');
    try {
      // TODO: Reactivate subscription via backend
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch(setSubscriptionStatus('Active'));
    } catch {
      setError('Failed to reactivate subscription');
    }
    setLoading(false);
  };

  return (
    <View style={styles.container} accessible accessibilityLabel="Subscription screen">
      <Text style={styles.title} accessibilityRole="header">Subscription Status: {status}</Text>
      {loading && <Text style={{ color: themeColors.text }}>Loading...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.card}>
        {status === 'Active' ? (
          <Button
            mode="outlined"
            onPress={handleCancel}
            disabled={loading}
            style={styles.button}
            accessibilityLabel="Cancel Subscription"
            accessibilityRole="button"
          >
            Cancel Subscription
          </Button>
        ) : (
          <Button
            mode="contained"
            onPress={handleReactivate}
            disabled={loading}
            style={styles.button}
            accessibilityLabel="Reactivate Subscription"
            accessibilityRole="button"
          >
            Reactivate Subscription
          </Button>
        )}
      </View>
    </View>
  );
};

export default SubscriptionScreen;
