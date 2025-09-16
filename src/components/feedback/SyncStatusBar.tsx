import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DesignSystem } from '../../theme/DesignSystem';

export type SyncStatus = 'syncing' | 'failed' | 'offline' | 'idle';

interface SyncStatusBarProps {
  status: SyncStatus;
  lastSync?: string;
}

const statusConfig = {
  syncing: {
    icon: 'cloud-sync',
    color: DesignSystem.colors.semantic.info,
    text: 'Syncing...'
  },
  failed: {
    icon: 'cloud-alert',
    color: DesignSystem.colors.semantic.error,
    text: 'Sync failed'
  },
  offline: {
    icon: 'cloud-off-outline',
    color: DesignSystem.colors.neutral[500],
    text: 'Offline'
  },
  idle: {
    icon: 'cloud-check',
    color: DesignSystem.colors.semantic.success,
    text: 'Synced'
  }
};

const SyncStatusBar: React.FC<SyncStatusBarProps> = ({ status, lastSync }) => {
  const cfg = statusConfig[status] || statusConfig.idle;
  return (
    <View
      style={[styles.bar, { backgroundColor: DesignSystem.utils.hexToRgba(cfg.color, 0.1) }]}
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
    padding: DesignSystem.spacing.sm,
    borderRadius: DesignSystem.borderRadius.sm,
    margin: DesignSystem.spacing.sm,
    minHeight: DesignSystem.utils.accessibility.minTouchTarget,
  },
  text: {
    ...DesignSystem.typography.label,
    marginRight: DesignSystem.spacing.sm,
  },
  lastSync: {
    ...DesignSystem.typography.caption,
    color: DesignSystem.colors.neutral[600],
    marginLeft: DesignSystem.spacing.sm,
  },
});

export default SyncStatusBar;
