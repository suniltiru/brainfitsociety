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
  const { mode, setMode } = useThemeMode();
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

  const themeColors = mode === 'dark'
    ? { bg: '#181a20', text: '#fff', card: '#23262f', accent: '#1976d2', error: '#e53935', success: '#43a047' }
    : { bg: '#f5f5f5', text: '#222', card: '#fff', accent: '#1976d2', error: '#e53935', success: '#43a047' };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
    },
    card: {
      borderRadius: 12,
      padding: 18,
      marginBottom: 18,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
      justifyContent: 'space-between',
    },
    label: {
      fontSize: 16,
      fontWeight: '500',
    },
    info: {
      fontSize: 13,
      marginBottom: 8,
    },
  });

  return (
    <View style={[styles.container, { backgroundColor: themeColors.bg }]}> 
      <Text style={[styles.title, { color: themeColors.text }]}>{t('settings', 'Preferences')}</Text>
      {loading && <Text style={{ color: themeColors.text }}>{t('loading')}</Text>}
      {error && <Text style={{ color: themeColors.error, marginBottom: 8 }}>{t('error')}: {error}</Text>}
      {success && <Text style={{ color: themeColors.success, marginBottom: 8 }}>{success}</Text>}
      <View style={[styles.card, { backgroundColor: themeColors.card }]}> 
        <View style={styles.row}>
          <Text style={[styles.label, { color: themeColors.text }]}>{t('language', 'Language')}</Text>
          <View style={{ flexDirection: 'row' }}>
            <Button
              mode={i18n.language === 'en' ? 'contained' : 'outlined'}
              onPress={() => i18n.changeLanguage('en')}
              style={{ marginRight: 8, backgroundColor: i18n.language === 'en' ? themeColors.accent : undefined }}
            >{t('english', 'English')}</Button>
            <Button
              mode={i18n.language === 'nl' ? 'contained' : 'outlined'}
              onPress={() => i18n.changeLanguage('nl')}
              style={{ backgroundColor: i18n.language === 'nl' ? themeColors.accent : undefined }}
            >{t('dutch', 'Dutch')}</Button>
          </View>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: themeColors.text }]}>{t('notifications', 'Notifications')}</Text>
          <Switch value={notifications} onValueChange={setNotifications} disabled={loading} />
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: themeColors.text }]}>{t('2FA', '2FA')}</Text>
          <Switch value={twoFA} onValueChange={setTwoFA} disabled={loading} />
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: themeColors.text }]}>{t('dark_mode', 'Dark Mode')}</Text>
          <Switch value={mode === 'dark'} onValueChange={v => setMode(v ? 'dark' : 'light')} />
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: themeColors.text }]}>{t('offline_mode', 'Offline Mode')}</Text>
          <Switch value={offlineMode} onValueChange={setOfflineMode} />
        </View>
        <Text style={[styles.info, { color: themeColors.text }]}>{t('offline_mode_info', 'When enabled, the app will not attempt to sync data to the cloud until you disable offline mode.')}</Text>
      </View>
      <Button mode="contained" onPress={handleSave} disabled={loading} style={{ backgroundColor: themeColors.accent, marginTop: 18 }}>{t('save_preferences', 'Save Preferences')}</Button>
      <Button
        mode="outlined"
        style={{ marginTop: 16, borderColor: themeColors.accent }}
        onPress={async () => {
          dispatch(setSyncStatus({ status: 'syncing' }));
          try {
            await processSyncQueue(async (action) => {
              // TODO: implement backend sync logic here
            });
            dispatch(setSyncStatus({ status: 'idle', lastSync: new Date().toLocaleTimeString() }));
            dispatch(showSnackbar({ message: t('manual_sync_complete', 'Manual sync complete'), type: 'success' }));
          } catch {
            dispatch(setSyncStatus({ status: 'failed' }));
            dispatch(showSnackbar({ message: t('manual_sync_failed', 'Manual sync failed'), type: 'error' }));
          }
        }}
        disabled={syncStatus === 'syncing' || offlineMode}
      >{t('manual_sync', 'Manual Sync')}</Button>
      <Text style={{ marginTop: 8, color: themeColors.text }}>{t('current_sync_status', 'Current sync status')}: {syncStatus}</Text>
    </View>
  );
};

export default SettingsScreen;
