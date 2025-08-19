import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Button } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { setSubscriptionStatus } from '../store/userSlice';
import type { RootState } from '../store/store';

const SubscriptionScreen = () => {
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
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Subscription Status: {status}</Text>
      {loading && <Text>Loading...</Text>}
      {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
      {status === 'Active' ? (
        <Button mode="outlined" onPress={handleCancel} disabled={loading}>Cancel Subscription</Button>
      ) : (
        <Button mode="contained" onPress={handleReactivate} disabled={loading}>Reactivate Subscription</Button>
      )}
    </View>
  );
};

export default SubscriptionScreen;
