import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { API_URL } from '../../utils/api';
import { useThemeMode } from '../../app/ThemeContext';
import GradientBackground from '../../app/GradientBackground';

const ChangePasswordScreen = () => {
  const { theme } = useThemeMode();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: 24,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
    },
    error: {
      color: theme.colors.error,
      marginBottom: 8,
      fontFamily: theme.fonts.regular,
    },
    success: {
      color: theme.colors.accent,
      marginBottom: 8,
      fontFamily: theme.fonts.regular,
    },
    input: {
      marginBottom: 8,
      backgroundColor: theme.colors.card,
      borderRadius: theme.roundness,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
    },
    button: {
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
      marginTop: 8,
      elevation: 2,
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
    <GradientBackground style={styles.container}>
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
    </GradientBackground>
  );
};

export default ChangePasswordScreen;
