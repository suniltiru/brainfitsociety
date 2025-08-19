import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { API_URL } from '../utils/api';

const ChangePasswordScreen = () => {
  const [current, setCurrent] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [loading, setLoading] = useState(false);
  const handleChange = async () => {
    if (newPassword !== confirm) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/user/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ current, newPassword }),
      });
      if (!res.ok) {
        setError('Wrong current password or error');
        setSuccess('');
      } else {
        setSuccess('Password changed successfully');
        setError('');
      }
    } catch {
      setError('Network error');
      setSuccess('');
    }
    setLoading(false);
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Change Password</Text>
      <TextInput label="Current Password" value={current} onChangeText={setCurrent} secureTextEntry style={{ marginBottom: 8 }} />
      <TextInput label="New Password" value={newPassword} onChangeText={setNewPassword} secureTextEntry style={{ marginBottom: 8 }} />
      <TextInput label="Confirm New Password" value={confirm} onChangeText={setConfirm} secureTextEntry style={{ marginBottom: 8 }} />
      {error ? <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text> : null}
      {success ? <Text style={{ color: 'green', marginBottom: 8 }}>{success}</Text> : null}
  <Button mode="contained" onPress={handleChange} disabled={loading}>Change Password</Button>
    </View>
  );
};

export default ChangePasswordScreen;
