import React, { useEffect, useState } from 'react';
import { useThemeMode } from '../app/ThemeContext';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { API_URL } from '../utils/api';
import { useDispatch, useSelector } from 'react-redux';
import { setSyncStatus, showSnackbar } from '../store/uiSlice';
import { processSyncQueue } from '../utils/offlineSync';
import { useTranslation } from 'react-i18next';

const SettingsScreen = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { theme, themeType, setThemeType } = useThemeMode();
  const syncStatus = useSelector((state: any) => state.ui.syncStatus);
  const [notifications, setNotifications] = useState(true);
  const [twoFA, setTwoFA] = useState(false);
  const [offlineMode, setOfflineMode] = useState(() => {
    // Persist offlineMode in localStorage/AsyncStorage if needed
    return false;
  });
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

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      color: theme.colors.text,
    },
    card: {
      borderRadius: theme.roundness,
      padding: 18,
      marginBottom: 18,
      backgroundColor: theme.colors.card,
      shadowColor: theme.colors.border,
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
    label: {
      color: theme.colors.text,
      fontSize: 16,
      flex: 1,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('settings', 'Settings')}</Text>
      <View style={{ flexDirection: 'row', marginBottom: 18 }}>
        <Button
          mode={themeType === 'meditation' ? 'contained' : 'outlined'}
          onPress={() => setThemeType('meditation')}
          style={{ marginRight: 8 }}
        >Meditation Theme</Button>
        <Button
          mode={themeType === 'healthcare' ? 'contained' : 'outlined'}
          onPress={() => setThemeType('healthcare')}
        >Healthcare Theme</Button>
      </View>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>{t('notifications', 'Notifications')}</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: theme.colors.border, true: theme.colors.accent }}
            thumbColor={notifications ? theme.colors.primary : theme.colors.border}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>{t('two_factor', '2FA')}</Text>
          <Switch
            value={twoFA}
            onValueChange={setTwoFA}
            trackColor={{ false: theme.colors.border, true: theme.colors.accent }}
            thumbColor={twoFA ? theme.colors.primary : theme.colors.border}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>{t('offline_mode', 'Offline Mode')}</Text>
          <Switch
            value={offlineMode}
            onValueChange={setOfflineMode}
            trackColor={{ false: theme.colors.border, true: theme.colors.accent }}
            thumbColor={offlineMode ? theme.colors.primary : theme.colors.border}
          />
        </View>
      </View>
      <Button
        mode="contained"
        onPress={handleSave}
        style={{ marginBottom: 12, backgroundColor: theme.colors.accent }}
      >{t('save', 'Save')}</Button>
      {error && <Text style={{ color: theme.colors.error, marginBottom: 8 }}>{error}</Text>}
      {success && <Text style={{ color: theme.colors.accent, marginBottom: 8 }}>{success}</Text>}
    </View>
  );
};

export default SettingsScreen;
