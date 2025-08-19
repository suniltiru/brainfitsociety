import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { API_URL } from '../utils/api';
import { useThemeMode } from '../app/ThemeContext';

const ChangePasswordScreen = () => {
  const { mode } = useThemeMode();
  const themeColors = mode === 'dark'
    ? { bg: '#181a20', text: '#fff', accent: '#1976d2', error: '#e53935', success: '#43a047', card: '#23262f' }
    : { bg: '#f5f5f5', text: '#222', accent: '#1976d2', error: '#e53935', success: '#43a047', card: '#fff' };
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
    success: {
      color: themeColors.success,
      marginBottom: 8,
    },
    input: {
      marginBottom: 8,
      backgroundColor: themeColors.card,
    },
    button: {
      backgroundColor: themeColors.accent,
      borderRadius: 8,
      marginTop: 8,
    },
  });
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
    <View style={styles.container} accessible accessibilityLabel="Change Password screen">
      <Text style={styles.title} accessibilityRole="header">Change Password</Text>
      <TextInput
        label="Current Password"
        value={current}
        onChangeText={setCurrent}
        secureTextEntry
        style={styles.input}
        accessibilityLabel="Current Password"
      />
      <TextInput
        label="New Password"
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
        style={styles.input}
        accessibilityLabel="New Password"
      />
      <TextInput
        label="Confirm New Password"
        value={confirm}
        onChangeText={setConfirm}
        secureTextEntry
        style={styles.input}
        accessibilityLabel="Confirm New Password"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}
      <Button
        mode="contained"
        onPress={handleChange}
        disabled={loading}
        style={styles.button}
        accessibilityLabel="Change Password"
        accessibilityRole="button"
      >
        Change Password
      </Button>
    </View>
  );
};

export default ChangePasswordScreen;
