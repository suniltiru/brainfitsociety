// HomeScreen - Modern Clean UI aligned with Test Screens
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../services/ServiceSwitcher';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button } from 'react-native-paper';

import { useAppTheme } from '../../theme/useAppTheme';
import { MinimalHeader } from '../../components/layout';
import type { RootStackParamList } from '../../types';

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const [showInfoModal, setShowInfoModal] = useState(false);
  const { logout, state } = useAuth();
  
  // Use dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, theme } = useAppTheme();

  // Use real user data from auth state
  const user = state.user || { firstName: 'User', avatar: '👤' };

  // Dynamic styles that respond to theme changes
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flex: 1,
      paddingHorizontal: spacing.lg,
    },
    contentContainer: {
      flexGrow: 1,
      paddingTop: insets.top + 80, // Add padding to account for overlay header
      paddingBottom: spacing.xl,
    },
    welcomeCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: 24,
      padding: spacing.xl,
      marginTop: spacing.lg,
      marginBottom: spacing.lg,
      shadowColor: theme.colors.text,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 20,
      elevation: 12,
      alignItems: 'center',
    },
    welcomeHeader: {
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    welcomeTitle: {
      ...typography.h2,
      color: theme.colors.text,
      fontWeight: '700',
      marginBottom: spacing.xs,
      textAlign: 'center',
    },
    welcomeSubtitle: {
      ...typography.body1,
      color: isDark ? colors.neutral[300] : colors.neutral[600],
      textAlign: 'center',
    },
    illustrationContainer: {
      alignItems: 'center',
      marginVertical: spacing.lg,
    },
    brainIllustration: {
      position: 'relative',
      alignItems: 'center',
    },
    iconContainer: {
      width: 80,
      height: 80,
      backgroundColor: colors.primary.light + '20',
      borderRadius: 40,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.md,
      shadowColor: colors.primary.main,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    sparklesContainer: {
      position: 'absolute',
      top: -10,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: spacing.xl,
    },
    messageContainer: {
      alignItems: 'center',
      marginBottom: spacing.xl,
    },
    welcomeMessage: {
      ...typography.body1,
      textAlign: 'center',
      color: isDark ? colors.neutral[200] : colors.neutral[700],
      lineHeight: 24,
      marginBottom: spacing.lg,
    },
    regards: {
      ...typography.body1,
      textAlign: 'center',
      color: isDark ? colors.neutral[300] : colors.neutral[600],
      fontStyle: 'italic',
    },
    signature: {
      fontWeight: '600',
      color: colors.primary.main,
      fontStyle: 'normal',
    },
    primaryAction: {
      width: '100%',
    },
    primaryActionGradient: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xl,
      borderRadius: 16,
      gap: spacing.sm,
      shadowColor: colors.primary.main,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 8,
    },
    primaryActionText: {
      ...typography.h6,
      color: colors.neutral.white,
      fontWeight: '700',
      letterSpacing: 1,
    },
    quickActions: {
      marginBottom: spacing.xl,
    },
    sectionTitle: {
      ...typography.h5,
      color: theme.colors.text,
      fontWeight: '600',
      marginBottom: spacing.md,
    },
    actionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
      justifyContent: 'space-between',
    },
    actionCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: 16,
      padding: spacing.lg,
      alignItems: 'center',
      width: '47%',
      minHeight: 120,
      shadowColor: theme.colors.text,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
      borderWidth: 1,
      borderColor: isDark ? colors.neutral[700] : colors.neutral[100],
    },
    actionIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: isDark ? colors.neutral[700] : colors.neutral[50],
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    actionTitle: {
      ...typography.body1,
      color: theme.colors.text,
      fontWeight: '600',
      marginBottom: spacing.xs,
      textAlign: 'center',
    },
    actionSubtitle: {
      ...typography.caption,
      color: isDark ? colors.neutral[300] : colors.neutral[600],
      textAlign: 'center',
      lineHeight: 16,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
    },
    modalContent: {
      backgroundColor: theme.colors.surface,
      borderRadius: 16,
      padding: spacing.lg,
      width: '100%',
      maxWidth: 400,
      elevation: 8,
      shadowColor: theme.colors.text,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
    },
    modalTitle: {
      ...typography.h4,
      color: theme.colors.text,
      fontWeight: '600',
    },
    closeButton: {
      padding: spacing.xs,
      borderRadius: 20,
    },
    helpContent: {
      marginBottom: spacing.lg,
    },
    helpItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: spacing.md,
    },
    helpIcon: {
      marginRight: spacing.md,
      marginTop: 2,
    },
    helpText: {
      ...typography.body2,
      color: isDark ? colors.neutral[200] : colors.neutral[700],
      flex: 1,
      lineHeight: 20,
    },
    helpTextBold: {
      fontWeight: '600',
      color: theme.colors.text,
    },
    modalButton: {
      borderRadius: 12,
    },
  });


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.content} 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Card - Modern Design */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeHeader}>
            <Text style={styles.welcomeTitle}>Welcome Back!</Text>
            <Text style={styles.welcomeSubtitle}>Ready to continue your wellness journey?</Text>
          </View>
          
          {/* Brain Illustration - Modernized */}
          <View style={styles.illustrationContainer}>
            <View style={styles.brainIllustration}>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons 
                  name="brain" 
                  size={48} 
                  color={colors.primary.main} 
                />
              </View>
              <View style={styles.sparklesContainer}>
                <MaterialCommunityIcons name="star" size={16} color={colors.accent.main} />
                <MaterialCommunityIcons name="star" size={12} color={colors.secondary.main} />
                <MaterialCommunityIcons name="star" size={14} color={colors.accent.light} />
              </View>
            </View>
          </View>

          <View style={styles.messageContainer}>
            <Text style={styles.welcomeMessage}>
              We're using this app and happy to see you're willing to get mentally fit.
            </Text>
            
            <Text style={styles.regards}>
              Kind regards,{'\n'}
              <Text style={styles.signature}>Peter-Jan</Text>
            </Text>
          </View>

          {/* Primary Action */}
          <TouchableOpacity 
            style={styles.primaryAction}
            onPress={() => navigation.navigate('EmotionsTestExplanation')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.primary.main, colors.primary.dark]}
              style={styles.primaryActionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <MaterialCommunityIcons 
                name="play-circle" 
                size={24} 
                color={colors.neutral.white} 
              />
              <Text style={styles.primaryActionText}>START TEST</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <View style={styles.actionIconContainer}>
                <MaterialCommunityIcons 
                  name="chart-line" 
                  size={24} 
                  color={colors.secondary.main} 
                />
              </View>
              <Text style={styles.actionTitle}>Progress</Text>
              <Text style={styles.actionSubtitle}>View your journey</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <View style={styles.actionIconContainer}>
                <MaterialCommunityIcons 
                  name="heart-pulse" 
                  size={24} 
                  color={colors.semantic.error} 
                />
              </View>
              <Text style={styles.actionTitle}>Wellness</Text>
              <Text style={styles.actionSubtitle}>Check your mood</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <View style={styles.actionIconContainer}>
                <MaterialCommunityIcons 
                  name="book-open-variant" 
                  size={24} 
                  color={colors.accent.main} 
                />
              </View>
              <Text style={styles.actionTitle}>Resources</Text>
              <Text style={styles.actionSubtitle}>Learn & grow</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <View style={styles.actionIconContainer}>
                <MaterialCommunityIcons 
                  name="account-group" 
                  size={24} 
                  color={colors.semantic.success} 
                />
              </View>
              <Text style={styles.actionTitle}>Community</Text>
              <Text style={styles.actionSubtitle}>Connect with others</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Info Modal */}
      <Modal
        visible={showInfoModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowInfoModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Home Guide</Text>
              <TouchableOpacity
                onPress={() => setShowInfoModal(false)}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={colors.neutral[600]}
                />
              </TouchableOpacity>
            </View>
            
            <View style={styles.helpContent}>
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="play-circle"
                  size={24}
                  color={colors.primary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Start your test</Text> to begin your wellness assessment
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="chart-line"
                  size={24}
                  color={colors.secondary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Track progress</Text> and see your improvement over time
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="account-group"
                  size={24}
                  color={colors.semantic.success}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Connect with community</Text> for support and motivation
                </Text>
              </View>
            </View>
            
            <Button
              mode="contained"
              onPress={() => setShowInfoModal(false)}
              style={styles.modalButton}
              buttonColor={colors.primary.main}
              textColor={colors.neutral.white}
            >
              Got it!
            </Button>
          </View>
        </View>
      </Modal>

      {/* Overlay Header */}
      <MinimalHeader 
        showTitle={false}
        showLogo={false}
        variant='overlay'
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
