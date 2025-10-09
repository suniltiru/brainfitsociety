import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/useAppTheme';

export type SyncStatus = 'syncing' | 'failed' | 'offline' | 'idle';

interface SyncStatusBarProps {
  status: SyncStatus;
  lastSync?: string;
}

const SyncStatusBar: React.FC<SyncStatusBarProps> = ({ status, lastSync }) => {
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();
  
  const statusConfig = {
    syncing: {
      icon: 'cloud-sync',
      color: colors.semantic.info,
      text: 'Syncing...'
    },
    failed: {
      icon: 'cloud-alert',
      color: colors.semantic.error,
      text: 'Sync failed'
    },
    offline: {
      icon: 'cloud-off-outline',
      color: colors.neutral[500],
      text: 'Offline'
    },
    idle: {
      icon: 'cloud-check',
      color: colors.semantic.success,
      text: 'Synced'
    }
  };
  
  // Dynamic styles that can access theme variables
  const styles = StyleSheet.create({
    bar: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.sm,
      borderRadius: 8, // Using fixed value instead of DesignSystem.borderRadius.sm
      margin: spacing.sm,
      minHeight: 44, // Using fixed value instead of DesignSystem.utils.accessibility.minTouchTarget
    },
    text: {
      ...typography.label,
      marginRight: spacing.sm,
    },
    lastSync: {
      ...typography.caption,
      color: colors.neutral[600],
      marginLeft: spacing.sm,
    },
  });
  
  const cfg = statusConfig[status] || statusConfig.idle;
  
  // Helper function to create transparent background (replacing DesignSystem.utils.hexToRgba)
  const getTransparentBackground = (color: string, opacity: number) => {
    return color + Math.round(opacity * 255).toString(16).padStart(2, '0');
  };
  
  return (
    <View
      style={[styles.bar, { backgroundColor: getTransparentBackground(cfg.color, 0.1) }]}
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

export default SyncStatusBar;
