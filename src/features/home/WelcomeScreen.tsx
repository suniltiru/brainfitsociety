// WelcomeScreen - Modern Clean UI aligned with Test Screens
import React, { useMemo } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button } from 'react-native-paper';
import { useAppTheme } from '../../theme';
import { MinimalHeader } from '../../components/layout';
import type { RootStackParamList } from '../../types';
import type { RootState } from '../../store/store';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const WelcomeScreen = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const [showInfoModal, setShowInfoModal] = React.useState(false);
  
  // Get user data to determine fresh vs existing user state
  const userState = useSelector((state: RootState) => state.user);
  
  // Determine user type based on user data and test history
  const userType = useMemo(() => {
    if (!userState.name || !userState.email) return 'fresh';
    
    // Fresh user: no previous tests or very recent account
    // Existing customer: has completed tests or has meaningful metadata
    const isExisting = userState.metadata.totalTests > 0 || 
                      userState.metadata.lastLogin !== userState.metadata.createdAt ||
                      userState.profileCompletion > 20;
    return isExisting ? 'existing' : 'fresh';
  }, [userState]);

  // Dynamic content based on user type
  const content = useMemo(() => {
    if (userType === 'fresh') {
      return {
        icon: 'brain',
        title: 'Ben jij\noprecht geïnteresseerd\nin jezelf?\nWij wel!',
        subtitle: 'Start je eerste test om jezelf beter te leren kennen',
        primaryButton: {
          text: 'START JE EERSTE TEST',
          icon: 'play-circle',
        },
        libraryInfo: null,
      };
    } else {
      return {
        icon: 'chart-line',
        title: 'Welkom terug!',
        subtitle: 'Ga verder waar je gebleven bent',
        primaryButton: {
          text: 'VOLGENDE TEST',
          icon: 'clipboard-check',
        },
        libraryInfo: {
          text: 'Library for test 10-05-2025',
          icon: 'calendar-clock',
        },
      };
    }
  }, [userType]);

  // Navigation handlers
  const handleTestPress = () => {
    navigation.replace('EmotionsTestExplanation');
  };

  const handleInspirationPress = () => {
    // TODO: Navigate to inspiration section
    console.log('📱 Navigate to Inspiration');
  };

  const handleInformationPress = () => {
    // TODO: Navigate to information section
    console.log('📱 Navigate to Information');
  };

  const handleActivationPress = () => {
    // TODO: Navigate to activation section
    console.log('📱 Navigate to Activation');
  };

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <SafeAreaView style={styles.container}>
      <MinimalHeader 
        title="Welcome"
        showTitle={true}
        showLogo={false}
      />
      <ScrollView 
        style={styles.content} 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Welcome Card */}
        <View style={styles.welcomeCard}>
          {/* Icon and Title Section */}
          <View style={styles.titleSection}>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons 
                name={content.icon as any} 
                size={48} 
                color={colors.primary.main} 
              />
            </View>
            
            <Text style={styles.welcomeTitle}>
              {content.title}
            </Text>
            
            {content.subtitle && (
              <Text style={styles.welcomeSubtitle}>
                {content.subtitle}
              </Text>
            )}
          </View>

          {/* Primary Action */}
          <TouchableOpacity 
            style={styles.primaryAction}
            onPress={handleTestPress}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.primary.main, colors.primary.dark]}
              style={styles.primaryActionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <MaterialCommunityIcons 
                name={content.primaryButton.icon as any} 
                size={24} 
                color={colors.neutral.white} 
              />
              <Text style={styles.primaryActionText}>{content.primaryButton.text}</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Library Info - Only show for existing users */}
          {content.libraryInfo && (
            <View style={styles.libraryInfo}>
              <MaterialCommunityIcons 
                name={content.libraryInfo.icon as any} 
                size={16} 
                color={colors.neutral[500]} 
              />
              <Text style={styles.libraryText}>
                {content.libraryInfo.text}
              </Text>
            </View>
          )}
        </View>

        {/* Secondary Actions Grid */}
        <View style={styles.secondaryGrid}>
          <TouchableOpacity 
            style={styles.secondaryCard}
            onPress={handleInspirationPress}
            activeOpacity={0.8}
          >
            <View style={styles.secondaryIconContainer}>
              <MaterialCommunityIcons 
                name="lightbulb-on" 
                size={28} 
                color={colors.secondary.main} 
              />
            </View>
            <Text style={styles.secondaryTitle}>Inspiration</Text>
            <Text style={styles.secondarySubtitle}>Discover new perspectives</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryCard}
            onPress={handleInformationPress}
            activeOpacity={0.8}
          >
            <View style={styles.secondaryIconContainer}>
              <MaterialCommunityIcons 
                name="book-open-variant" 
                size={28} 
                color={colors.accent.main} 
              />
            </View>
            <Text style={styles.secondaryTitle}>Information</Text>
            <Text style={styles.secondarySubtitle}>Learn and grow</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryCard}
            onPress={handleActivationPress}
            activeOpacity={0.8}
          >
            <View style={styles.secondaryIconContainer}>
              <MaterialCommunityIcons 
                name="rocket-launch" 
                size={28} 
                color={colors.semantic.success} 
              />
            </View>
            <Text style={styles.secondaryTitle}>Activation</Text>
            <Text style={styles.secondarySubtitle}>Take action now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Help Modal */}
      <Modal
        visible={showInfoModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowInfoModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Welcome Guide</Text>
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
                  <Text style={styles.helpTextBold}>Start your test</Text> to discover insights about yourself
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="lightbulb-on"
                  size={24}
                  color={colors.secondary.main}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Get inspired</Text> with personalized content and tips
                </Text>
              </View>
              
              <View style={styles.helpItem}>
                <MaterialCommunityIcons
                  name="rocket-launch"
                  size={24}
                  color={colors.semantic.success}
                  style={styles.helpIcon}
                />
                <Text style={styles.helpText}>
                  <Text style={styles.helpTextBold}>Take action</Text> and implement positive changes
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
              Get Started!
            </Button>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// Modern, clean StyleSheet aligned with test screens
const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },

  // Content
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },

  // Welcome Card
  welcomeCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 12,
    alignItems: 'center',
  },

  // Title Section
  titleSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: colors.primary.light + '20',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    shadowColor: colors.primary.main,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeTitle: {
    ...typography.h2,
    textAlign: 'center',
    color: colors.neutral[900],
    lineHeight: 36,
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  welcomeSubtitle: {
    ...typography.body1,
    textAlign: 'center',
    color: colors.neutral[600],
    lineHeight: 24,
  },

  // Primary Action
  primaryAction: {
    width: '100%',
    marginBottom: spacing.lg,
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

  // Library Info
  libraryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  libraryText: {
    ...typography.caption,
    color: colors.neutral[600],
    fontStyle: 'italic',
  },

  // Secondary Grid
  secondaryGrid: {
    gap: spacing.md,
  },
  secondaryCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    alignItems: 'center',
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.neutral[100],
  },
  secondaryIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  secondaryTitle: {
    ...typography.h6,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  secondarySubtitle: {
    ...typography.body2,
    color: colors.neutral[600],
    textAlign: 'center',
    lineHeight: 20,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  modalContent: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    padding: spacing.lg,
    width: '100%',
    maxWidth: 400,
    elevation: 8,
    shadowColor: colors.neutral[900],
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
    color: colors.neutral[900],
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
    color: colors.neutral[700],
    flex: 1,
    lineHeight: 20,
  },
  helpTextBold: {
    fontWeight: '600',
    color: colors.neutral[900],
  },
  modalButton: {
    borderRadius: 12,
  },
});

export default WelcomeScreen;
