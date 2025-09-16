import React, { useEffect, useState } from 'react';
import { useThemeMode } from '../../hooks/useTheme';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { API_URL } from '../../utils/api';
import { useDispatch, useSelector } from 'react-redux';
import { setSyncStatus, showSnackbar } from '../../store/uiSlice';
import { processSyncQueue } from '../../utils/offlineSync';
import { useTranslation } from 'react-i18next';
import MainLayout from '../../components/layout/MainLayout';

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
    button: {
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
      marginTop: 8,
      elevation: 2,
    },
    switch: {
      marginBottom: 12,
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
  });

  return (
    <MainLayout 
      headerTitle="Settings"
      showBottomNavigation={false}
      showBackButton={true}
      showProfileInfo={false}
    >
      <View style={styles.container}>
      <Text style={styles.title}>{t('settings', 'Settings')}</Text>
      <View style={{ flexDirection: 'row', marginBottom: 18 }}>
        <Button
          mode={themeType === 'meditation' ? 'contained' : 'outlined'}
          onPress={() => setThemeType('meditation')}
          style={{ marginRight: 8, ...styles.button }}
        >Meditation Theme</Button>
        <Button
          mode={themeType === 'healthcare' ? 'contained' : 'outlined'}
          onPress={() => setThemeType('healthcare')}
          style={styles.button}
        >Healthcare Theme</Button>
      </View>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>{t('notifications', 'Notifications')}</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            style={styles.switch}
            accessibilityLabel="Toggle notifications"
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>{t('twoFA', 'Two-Factor Auth')}</Text>
          <Switch
            value={twoFA}
            onValueChange={setTwoFA}
            style={styles.switch}
            accessibilityLabel="Toggle two-factor authentication"
          />
        </View>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}
      <Button
        mode="contained"
        onPress={handleSave}
        style={styles.button}
        accessibilityLabel="Save settings"
        loading={loading}
      >
        {t('save', 'Save')}
      </Button>
      </View>
    </MainLayout>
  );
}

export default SettingsScreen;
