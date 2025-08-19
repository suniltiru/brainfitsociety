import React, { useEffect, useState } from 'react';
import { View, Text, Switch } from 'react-native';
import { Button } from 'react-native-paper';
import { API_URL } from '../utils/api';

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true);
  const [twoFA, setTwoFA] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/settings`)
      .then(res => res.json())
      .then(data => {
        setNotifications(data.settings.notifications);
        setTwoFA(data.settings.twoFA);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load settings');
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch(`${API_URL}/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: { notifications, twoFA } }),
      });
      if (!res.ok) throw new Error('Save failed');
      setSuccess('Preferences saved!');
    } catch {
      setError('Failed to save preferences');
    }
    setLoading(false);
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Preferences</Text>
      {loading && <Text>Loading...</Text>}
      {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
      {success && <Text style={{ color: 'green', marginBottom: 8 }}>{success}</Text>}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ marginRight: 8 }}>Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} disabled={loading} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ marginRight: 8 }}>2FA</Text>
        <Switch value={twoFA} onValueChange={setTwoFA} disabled={loading} />
      </View>
      <Button mode="contained" onPress={handleSave} disabled={loading}>Save Preferences</Button>
    </View>
  );
};

export default SettingsScreen;
