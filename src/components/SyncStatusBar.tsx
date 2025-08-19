import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export type SyncStatus = 'syncing' | 'failed' | 'offline' | 'idle';

interface SyncStatusBarProps {
  status: SyncStatus;
  lastSync?: string;
}

const statusConfig = {
  syncing: {
    icon: 'cloud-sync',
    color: '#1976d2',
    text: 'Syncing...'
  },
  failed: {
    icon: 'cloud-alert',
    color: '#e53935',
    text: 'Sync failed'
  },
  offline: {
    icon: 'cloud-off-outline',
    color: '#757575',
    text: 'Offline'
  },
  idle: {
    icon: 'cloud-check',
    color: '#43a047',
    text: 'Synced'
  }
};

const SyncStatusBar: React.FC<SyncStatusBarProps> = ({ status, lastSync }) => {
  const cfg = statusConfig[status] || statusConfig.idle;
  return (
    <View
      style={[styles.bar, { backgroundColor: cfg.color + '22' }]}
  accessible
  accessibilityRole="alert"
  accessibilityLabel={`Sync status: ${cfg.text}${lastSync ? ', Last sync: ' + lastSync : ''}`}
    >
      <MaterialCommunityIcons name={cfg.icon as any} size={20} color={cfg.color} style={{ marginRight: 8 }} />
      <Text style={[styles.text, { color: cfg.color }]} accessibilityRole="text" accessibilityLabel={cfg.text}>{cfg.text}</Text>
      {lastSync ? (
        <Text style={styles.lastSync} accessibilityRole="text" accessibilityLabel={`Last sync: ${lastSync}`}>Last sync: {lastSync}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    margin: 8,
    minHeight: 32,
  },
  text: {
    fontSize: 15,
    fontWeight: 'bold',
    marginRight: 8,
  },
  lastSync: {
    fontSize: 13,
    color: '#555',
    marginLeft: 8,
  },
});

export default SyncStatusBar;
