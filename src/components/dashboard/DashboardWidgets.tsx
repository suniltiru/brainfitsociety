// Enhanced Dashboard Components - Modular, Reusable Widgets
import React, { ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import {
  Card,
  Surface,
  IconButton,
  ProgressBar,
  Chip,
  Avatar,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import {
  useEnhancedTheme,
  useThemeColors,
  useThemeSpacing,
  useThemeTextStyles,
} from '../../theme/ThemeHooks';
import { GradientPresets } from '../../theme/DesignSystem';

const { width } = Dimensions.get('window');

// Base Dashboard Widget Component
interface DashboardWidgetProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  action?: {
    icon: string;
    onPress: () => void;
    label?: string;
  };
  gradient?: string[];
  style?: any;
  testID?: string;
}

export const DashboardWidget: React.FC<DashboardWidgetProps> = ({
  children,
  title,
  subtitle,
  action,
  gradient,
  style,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
      borderRadius: spacing.md,
      overflow: 'hidden',
      elevation: 3,
      backgroundColor: colors.surface,
    },
    gradientContainer: {
      borderRadius: spacing.md,
    },
    header: {
      padding: spacing.lg,
      paddingBottom: title && !subtitle ? spacing.lg : spacing.md,
    },
    headerContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    titleContainer: {
      flex: 1,
    },
    title: {
      ...textStyles.sectionTitle,
      color: gradient ? '#FFFFFF' : colors.text,
      marginBottom: subtitle ? spacing.xs : 0,
    },
    subtitle: {
      ...textStyles.bodyPrimary,
      color: gradient ? '#FFFFFF' : colors.text,
      opacity: 0.8,
    },
    content: {
      padding: spacing.lg,
      paddingTop: title ? 0 : spacing.lg,
    },
    actionButton: {
      marginLeft: spacing.sm,
    },
  });

  const content = (
    <View style={styles.container} testID={testID}>
      {(title || subtitle || action) && (
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.titleContainer}>
              {title && <Text style={styles.title}>{title}</Text>}
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
            {action && (
              <IconButton
                icon={action.icon}
                iconColor={gradient ? '#FFFFFF' : colors.primary}
                size={24}
                style={styles.actionButton}
                onPress={action.onPress}
                testID={`${testID}-action`}
              />
            )}
          </View>
        </View>
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );

  if (gradient) {
    return (
      <LinearGradient
        colors={[gradient[0], gradient[1]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradientContainer, style]}
      >
        {content}
      </LinearGradient>
    );
  }

  return <Card style={[styles.container, style]}>{content}</Card>;
};

// Welcome Header Widget
interface WelcomeHeaderProps {
  user: {
    firstName: string;
    lastName: string;
    avatar?: string;
    level: string;
    streak: number;
  };
  onProfilePress: () => void;
  testID?: string;
}

export const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({
  user,
  onProfilePress,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    userInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    avatar: {
      marginRight: spacing.md,
    },
    textContainer: {
      flex: 1,
    },
    greeting: {
      ...textStyles.pageTitle,
      color: '#FFFFFF',
      marginBottom: spacing.xs / 2,
    },
    subtitle: {
      ...textStyles.bodyPrimary,
      color: '#FFFFFF',
      opacity: 0.9,
    },
    streakBadge: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: spacing.xl,
      alignItems: 'center',
    },
    streakText: {
      ...textStyles.caption,
      color: '#FFFFFF',
      fontWeight: 'bold',
    },
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <DashboardWidget
      gradient={GradientPresets.primary}
      testID={testID}
    >
      <View style={styles.container}>
        <View style={styles.userInfo}>
          <TouchableOpacity onPress={onProfilePress} style={styles.avatar}>
            <Avatar.Text
              size={60}
              label={`${user.firstName[0]}${user.lastName[0]}`}
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
              labelStyle={{ color: '#FFFFFF' }}
            />
          </TouchableOpacity>
          <View style={styles.textContainer}>
            <Text style={styles.greeting}>
              {getGreeting()}, {user.firstName}!
            </Text>
            <Text style={styles.subtitle}>
              {user.level} • Ready for your wellness journey?
            </Text>
          </View>
        </View>
        <View style={styles.streakBadge}>
          <Text style={styles.streakText}>
            {user.streak} day streak 🔥
          </Text>
        </View>
      </View>
    </DashboardWidget>
  );
};

// Wellness Score Widget
interface WellnessScoreProps {
  score: number;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  details: {
    testsCompleted: number;
    avgMood: number;
    pointsToNext: number;
  };
  onViewDetails: () => void;
  testID?: string;
}

export const WellnessScore: React.FC<WellnessScoreProps> = ({
  score,
  trend,
  trendValue,
  details,
  onViewDetails,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const getScoreColor = (value: number) => {
    if (value >= 80) return colors.semantic.success;
    if (value >= 60) return colors.semantic.warning;
    return colors.semantic.error;
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return 'trending-up';
      case 'down': return 'trending-down';
      default: return 'trending-neutral';
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return colors.semantic.success;
      case 'down': return colors.semantic.error;
      default: return colors.text;
    }
  };

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    scoreContainer: {
      alignItems: 'center',
      marginRight: spacing.xl,
    },
    scoreCircle: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.sm,
      elevation: 2,
    },
    score: {
      ...textStyles.pageTitle,
      fontWeight: 'bold',
      fontSize: 24,
    },
    scoreLabel: {
      ...textStyles.caption,
      color: colors.text,
      opacity: 0.7,
    },
    detailsContainer: {
      flex: 1,
    },
    trendContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    trendText: {
      ...textStyles.caption,
      marginLeft: spacing.xs,
      fontWeight: 'bold',
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    detailLabel: {
      ...textStyles.bodyPrimary,
      color: colors.text,
      opacity: 0.7,
    },
    detailValue: {
      ...textStyles.bodyPrimary,
      fontWeight: 'bold',
      color: colors.text,
    },
  });

  return (
    <DashboardWidget
      title="Your Wellness Score"
      action={{
        icon: 'chevron-right',
        onPress: onViewDetails,
      }}
      testID={testID}
    >
      <View style={styles.container}>
        <View style={styles.scoreContainer}>
          <Surface style={styles.scoreCircle} elevation={2}>
            <Text style={[styles.score, { color: getScoreColor(score) }]}>
              {score}
            </Text>
          </Surface>
          <Text style={styles.scoreLabel}>Score</Text>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.trendContainer}>
            <IconButton
              icon={getTrendIcon()}
              iconColor={getTrendColor()}
              size={20}
            />
            <Text style={[styles.trendText, { color: getTrendColor() }]}>
              {trend === 'up' ? '+' : trend === 'down' ? '-' : ''}
              {trendValue}% this week
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Tests Completed</Text>
            <Text style={styles.detailValue}>{details.testsCompleted}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Avg. Mood</Text>
            <Text style={styles.detailValue}>{details.avgMood}/10</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Points to Next Level</Text>
            <Text style={styles.detailValue}>{details.pointsToNext}</Text>
          </View>
        </View>
      </View>
    </DashboardWidget>
  );
};

// Quick Actions Grid Widget
interface QuickAction {
  id: string;
  label: string;
  icon: string;
  gradient: string[];
  onPress: () => void;
}

interface QuickActionsProps {
  actions: QuickAction[];
  testID?: string;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  actions,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    actionTile: {
      width: '48%',
      marginBottom: spacing.md,
      borderRadius: spacing.md,
      overflow: 'hidden',
      elevation: 2,
    },
    actionGradient: {
      padding: spacing.lg,
      alignItems: 'center',
      minHeight: 100,
      justifyContent: 'center',
    },
    actionIcon: {
      marginBottom: spacing.sm,
    },
    actionLabel: {
      ...textStyles.bodyPrimary,
      color: '#FFFFFF',
      fontWeight: 'bold',
      textAlign: 'center',
    },
  });

  return (
    <DashboardWidget title="Quick Actions" testID={testID}>
      <View style={styles.grid}>
        {actions.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={styles.actionTile}
            onPress={action.onPress}
            testID={`${testID}-${action.id}`}
          >
            <LinearGradient
              colors={[action.gradient[0], action.gradient[1]]}
              style={styles.actionGradient}
            >
              <IconButton
                icon={action.icon}
                iconColor="#FFFFFF"
                size={32}
                style={styles.actionIcon}
              />
              <Text style={styles.actionLabel}>{action.label}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </DashboardWidget>
  );
};

// Weekly Progress Widget
interface WeeklyProgressProps {
  currentProgress: number;
  weeklyGoal: number;
  weekData: number[];
  testID?: string;
}

export const WeeklyProgress: React.FC<WeeklyProgressProps> = ({
  currentProgress,
  weeklyGoal,
  weekData,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const maxHeight = 60;

  const styles = StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    progressStats: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    progressNumber: {
      ...textStyles.sectionTitle,
      fontWeight: 'bold',
      color: colors.primary,
      marginRight: spacing.xs,
    },
    progressGoal: {
      ...textStyles.bodyPrimary,
      color: colors.text,
      opacity: 0.7,
    },
    chart: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      height: maxHeight + 40,
      marginTop: spacing.md,
    },
    dayContainer: {
      alignItems: 'center',
      flex: 1,
    },
    dayBar: {
      width: 25,
      backgroundColor: colors.surface,
      borderRadius: spacing.xs,
      marginBottom: spacing.sm,
    },
    dayBarActive: {
      backgroundColor: colors.primary,
    },
    dayLabel: {
      ...textStyles.caption,
      color: colors.text,
      opacity: 0.7,
    },
  });

  return (
    <DashboardWidget title="Weekly Progress" testID={testID}>
      <View style={styles.header}>
        <View style={styles.progressStats}>
          <Text style={styles.progressNumber}>{currentProgress}</Text>
          <Text style={styles.progressGoal}>/ {weeklyGoal} goal</Text>
        </View>
      </View>

      <View style={styles.chart}>
        {days.map((day, index) => {
          const value = weekData[index] || 0;
          const height = Math.max((value / weeklyGoal) * maxHeight, 10);
          const isCompleted = value > 0;

          return (
            <View key={day} style={styles.dayContainer}>
              <View
                style={[
                  styles.dayBar,
                  { height },
                  isCompleted && styles.dayBarActive,
                ]}
              />
              <Text style={styles.dayLabel}>{day}</Text>
            </View>
          );
        })}
      </View>
    </DashboardWidget>
  );
};

// Recent Activity Widget
interface ActivityItem {
  id: string;
  type: 'test' | 'mood' | 'achievement';
  title: string;
  subtitle: string;
  timestamp: string;
  icon: string;
  color: string;
}

interface RecentActivityProps {
  activities: ActivityItem[];
  onViewAll: () => void;
  testID?: string;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({
  activities,
  onViewAll,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    emptyState: {
      alignItems: 'center',
      padding: spacing.xl,
    },
    emptyIcon: {
      marginBottom: spacing.md,
    },
    emptyText: {
      ...textStyles.bodyPrimary,
      color: colors.text,
      opacity: 0.6,
      textAlign: 'center',
      marginBottom: spacing.md,
    },
    activityItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.surface,
    },
    activityItemLast: {
      borderBottomWidth: 0,
    },
    activityIcon: {
      marginRight: spacing.md,
      marginTop: spacing.xs,
    },
    activityContent: {
      flex: 1,
    },
    activityTitle: {
      ...textStyles.bodyPrimary,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: spacing.xs / 2,
    },
    activitySubtitle: {
      ...textStyles.caption,
      color: colors.text,
      opacity: 0.7,
      marginBottom: spacing.xs / 2,
    },
    activityTime: {
      ...textStyles.caption,
      color: colors.text,
      opacity: 0.5,
    },
  });

  return (
    <DashboardWidget
      title="Recent Activity"
      action={{
        icon: 'chevron-right',
        onPress: onViewAll,
      }}
      testID={testID}
    >
      {activities.length > 0 ? (
        activities.map((activity, index) => (
          <View
            key={activity.id}
            style={[
              styles.activityItem,
              index === activities.length - 1 && styles.activityItemLast,
            ]}
          >
            <IconButton
              icon={activity.icon}
              iconColor={activity.color}
              size={24}
              style={styles.activityIcon}
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <Text style={styles.activitySubtitle}>{activity.subtitle}</Text>
              <Text style={styles.activityTime}>{activity.timestamp}</Text>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <LottieView
            source={require('../../../assets/success-lottie.json')}
            autoPlay
            loop
            style={[styles.emptyIcon, { width: 60, height: 60 }]}
          />
          <Text style={styles.emptyText}>
            No recent activity yet. Start your first assessment to track your
            progress!
          </Text>
        </View>
      )}
    </DashboardWidget>
  );
};

export default {
  DashboardWidget,
  WelcomeHeader,
  WellnessScore,
  QuickActions,
  WeeklyProgress,
  RecentActivity,
};
