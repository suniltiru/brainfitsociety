/**
 * Skeleton Screen Components
 * 
 * Professional skeleton screens for various app sections
 * providing instant feedback during content loading.
 */

import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { SkeletonRect, SkeletonCircle } from './LoadingComponents';
import { useAppTheme } from '../../theme';

const { width } = Dimensions.get('window');

// ===============================
// HOME SCREEN SKELETON
// ===============================

export const HomeScreenSkeleton: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <SkeletonRect width={120} height={24} />
          <SkeletonCircle size={40} />
        </View>
        <SkeletonRect width={200} height={16} style={{ marginTop: 8 }} />
      </View>

      {/* Emotional Thermometer Card */}
      <View style={styles.card}>
        <SkeletonRect width={150} height={20} />
        <View style={styles.thermometerArea}>
          <SkeletonCircle size={120} style={{ alignSelf: 'center' }} />
          <SkeletonRect width={80} height={16} style={{ alignSelf: 'center', marginTop: 12 }} />
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <SkeletonRect width={100} height={18} />
        <View style={styles.quickActions}>
          {[1, 2, 3].map((index) => (
            <View key={index} style={styles.actionCard}>
              <SkeletonCircle size={48} style={{ alignSelf: 'center' }} />
              <SkeletonRect width={60} height={14} style={{ marginTop: 8 }} />
            </View>
          ))}
        </View>
      </View>

      {/* Recent Tests */}
      <View style={styles.section}>
        <SkeletonRect width={120} height={18} />
        {[1, 2, 3].map((index) => (
          <View key={index} style={styles.listItem}>
            <SkeletonCircle size={32} />
            <View style={styles.listContent}>
              <SkeletonRect width={140} height={16} />
              <SkeletonRect width={100} height={12} style={{ marginTop: 4 }} />
            </View>
            <SkeletonRect width={60} height={12} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// ===============================
// PROFILE SCREEN SKELETON
// ===============================

export const ProfileScreenSkeleton: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <SkeletonCircle size={80} style={{ alignSelf: 'center' }} />
        <SkeletonRect width={120} height={20} style={{ alignSelf: 'center', marginTop: 12 }} />
        <SkeletonRect width={160} height={14} style={{ alignSelf: 'center', marginTop: 4 }} />
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {[1, 2, 3].map((index) => (
          <View key={index} style={styles.statItem}>
            <SkeletonRect width={40} height={24} style={{ alignSelf: 'center' }} />
            <SkeletonRect width={60} height={12} style={{ alignSelf: 'center', marginTop: 4 }} />
          </View>
        ))}
      </View>

      {/* Menu Items */}
      <View style={styles.section}>
        {[1, 2, 3, 4, 5].map((index) => (
          <View key={index} style={styles.menuItem}>
            <SkeletonCircle size={24} />
            <SkeletonRect width={120} height={16} style={{ marginLeft: 12 }} />
            <View style={{ flex: 1 }} />
            <SkeletonRect width={12} height={12} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// ===============================
// TEST LIST SKELETON
// ===============================

export const TestListSkeleton: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <SkeletonRect width={140} height={24} />
        <SkeletonRect width={200} height={14} style={{ marginTop: 8 }} />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        {['All', 'Completed', 'In Progress'].map((_, index) => (
          <View key={index} style={styles.filterTab}>
            <SkeletonRect width={60} height={12} />
          </View>
        ))}
      </View>

      {/* Test Items */}
      <View style={styles.section}>
        {[1, 2, 3, 4, 5].map((index) => (
          <View key={index} style={styles.testCard}>
            <View style={styles.testHeader}>
              <SkeletonRect width={120} height={18} />
              <SkeletonRect width={60} height={12} />
            </View>
            <SkeletonRect width="100%" height={12} style={{ marginTop: 8 }} />
            <SkeletonRect width="80%" height={12} style={{ marginTop: 4 }} />
            <View style={styles.testFooter}>
              <SkeletonRect width={80} height={12} />
              <SkeletonRect width={40} height={12} />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// ===============================
// DASHBOARD SKELETON
// ===============================

export const DashboardSkeleton: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with greeting */}
      <View style={styles.header}>
        <SkeletonRect width={180} height={28} />
        <SkeletonRect width={240} height={16} style={{ marginTop: 4 }} />
      </View>

      {/* Progress Overview */}
      <View style={styles.card}>
        <SkeletonRect width={120} height={18} />
        <View style={styles.progressSection}>
          <SkeletonCircle size={100} style={{ alignSelf: 'center' }} />
          <View style={styles.progressStats}>
            {[1, 2, 3].map((index) => (
              <View key={index} style={styles.progressStat}>
                <SkeletonRect width={40} height={20} />
                <SkeletonRect width={60} height={12} style={{ marginTop: 4 }} />
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Quick Insights */}
      <View style={styles.section}>
        <SkeletonRect width={100} height={18} />
        <View style={styles.insightsGrid}>
          {[1, 2, 3, 4].map((index) => (
            <View key={index} style={styles.insightCard}>
              <SkeletonRect width={32} height={32} style={{ alignSelf: 'center' }} />
              <SkeletonRect width={60} height={12} style={{ alignSelf: 'center', marginTop: 8 }} />
              <SkeletonRect width={40} height={16} style={{ alignSelf: 'center', marginTop: 4 }} />
            </View>
          ))}
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <SkeletonRect width={120} height={18} />
        {[1, 2, 3].map((index) => (
          <View key={index} style={styles.activityItem}>
            <SkeletonCircle size={40} />
            <View style={styles.activityContent}>
              <SkeletonRect width={160} height={14} />
              <SkeletonRect width={120} height={12} style={{ marginTop: 4 }} />
            </View>
            <SkeletonRect width={50} height={10} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// ===============================
// STYLES
// ===============================

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  card: {
    backgroundColor: colors.neutral.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  section: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  thermometerArea: {
    paddingVertical: spacing.xl,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.md,
  },
  actionCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    minWidth: 80,
    ...shadows.sm,
  },
  listItem: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.sm,
  },
  listContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  profileHeader: {
    backgroundColor: colors.neutral.white,
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.neutral.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  menuItem: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.sm,
  },
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  filterTab: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginRight: spacing.sm,
    minWidth: 60,
    alignItems: 'center',
    ...shadows.sm,
  },
  testCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.sm,
    ...shadows.sm,
  },
  testHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  testFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  progressSection: {
    marginTop: spacing.lg,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.lg,
  },
  progressStat: {
    alignItems: 'center',
  },
  insightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  insightCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    width: (width - spacing.md * 3) / 2,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  activityItem: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.sm,
  },
  activityContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
});

export default {
  HomeScreenSkeleton,
  ProfileScreenSkeleton,
  TestListSkeleton,
  DashboardSkeleton,
};
