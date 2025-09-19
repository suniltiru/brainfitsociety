// WelcomeScreen - Robust Clean DRY Implementation Based on Adobe XD Design
// Handles both fresh user and existing customer states
import React, { useMemo } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DesignSystem } from '../../theme/DesignSystem';
import type { RootStackParamList } from '../../types';
import type { RootState } from '../../store/store';
import AppHeader from '../../components/layout/AppHeader';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const WelcomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  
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
    navigation.replace('TestStep1Emotions');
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

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignSystem.colors.gradients.primary}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Modern App Header - Pass userType for thermometer */}
        <AppHeader showProfileInfo={true} showThermometer={userType === 'existing'} />
        
        <ScrollView 
          style={styles.content} 
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Content Card */}
          <View style={styles.mainCard}>
            {/* Central Question Section */}
            <View style={styles.questionSection}>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons 
                  name={content.icon as any} 
                  size={48} 
                  color={DesignSystem.colors.primary[500]} 
                />
              </View>
              
              <Text style={styles.questionText}>
                {content.title}
              </Text>
              
              {content.subtitle && (
                <Text style={styles.questionSubtitle}>
                  {content.subtitle}
                </Text>
              )}
            </View>

            {/* Action Buttons Grid */}
            <View style={styles.actionsGrid}>
              {/* Primary Test Button */}
              <TouchableOpacity 
                style={[styles.actionButton, styles.primaryButton]}
                onPress={handleTestPress}
                activeOpacity={0.8}
              >
                <View style={styles.buttonContent}>
                  <MaterialCommunityIcons 
                    name={content.primaryButton.icon as any} 
                    size={24} 
                    color={DesignSystem.colors.neutral.white} 
                  />
                  <Text style={styles.primaryButtonText}>{content.primaryButton.text}</Text>
                </View>
              </TouchableOpacity>

              {/* Library Info - Only show for existing users */}
              {content.libraryInfo && (
                <View style={styles.libraryInfo}>
                  <MaterialCommunityIcons 
                    name={content.libraryInfo.icon as any} 
                    size={16} 
                    color={DesignSystem.colors.neutral[600]} 
                  />
                  <Text style={styles.libraryText}>
                    {content.libraryInfo.text}
                  </Text>
                </View>
              )}

              {/* Secondary Action Buttons */}
              <View style={styles.secondaryButtons}>
                <TouchableOpacity 
                  style={[styles.actionButton, styles.secondaryButton]}
                  onPress={handleInspirationPress}
                  activeOpacity={0.8}
                >
                  <View style={styles.buttonContent}>
                    <MaterialCommunityIcons 
                      name="lightbulb-on" 
                      size={20} 
                      color={DesignSystem.colors.primary[600]} 
                    />
                    <Text style={styles.secondaryButtonText}>INSPIRATION</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.actionButton, styles.secondaryButton]}
                  onPress={handleInformationPress}
                  activeOpacity={0.8}
                >
                  <View style={styles.buttonContent}>
                    <MaterialCommunityIcons 
                      name="information" 
                      size={20} 
                      color={DesignSystem.colors.primary[600]} 
                    />
                    <Text style={styles.secondaryButtonText}>INFORMATION</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.actionButton, styles.secondaryButton]}
                  onPress={handleActivationPress}
                  activeOpacity={0.8}
                >
                  <View style={styles.buttonContent}>
                    <MaterialCommunityIcons 
                      name="rocket-launch" 
                      size={20} 
                      color={DesignSystem.colors.primary[600]} 
                    />
                    <Text style={styles.secondaryButtonText}>ACTIVATION</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Bottom Decorative Element */}
          <View style={styles.decorativeFooter}>
            <View style={styles.decorativeDots}>
              {[0, 1, 2].map((_, index) => (
                <View key={index} style={styles.decorativeDot} />
              ))}
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

// Modern, clean StyleSheet following Adobe XD design specifications
const styles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: DesignSystem.colors.neutral.white,
  },
  backgroundGradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: DesignSystem.spacing.lg,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: DesignSystem.spacing.xl,
  },

  // Main Card Styles
  mainCard: {
    backgroundColor: DesignSystem.colors.neutral.white,
    borderRadius: DesignSystem.borderRadius.xl,
    padding: DesignSystem.spacing.xl,
    marginTop: DesignSystem.spacing.lg,
    ...DesignSystem.shadows.lg,
    alignItems: 'center',
  },

  // Question Section Styles
  questionSection: {
    alignItems: 'center',
    marginBottom: DesignSystem.spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: DesignSystem.colors.primary[50],
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: DesignSystem.spacing.lg,
    ...DesignSystem.shadows.sm,
  },
  questionText: {
    ...DesignSystem.typography.headlineSmall,
    textAlign: 'center',
    color: DesignSystem.colors.neutral[800],
    lineHeight: 32,
    letterSpacing: 0.5,
  },
  questionTextAccent: {
    color: DesignSystem.colors.primary[600],
    fontWeight: '700',
  },
  questionSubtitle: {
    ...DesignSystem.typography.bodyMedium,
    textAlign: 'center',
    color: DesignSystem.colors.neutral[600],
    marginTop: DesignSystem.spacing.sm,
    lineHeight: 22,
  },

  // Actions Grid Styles
  actionsGrid: {
    width: '100%',
    alignItems: 'center',
  },

  // Button Base Styles
  actionButton: {
    width: '100%',
    maxWidth: 280,
    paddingVertical: DesignSystem.spacing.md,
    paddingHorizontal: DesignSystem.spacing.lg,
    borderRadius: DesignSystem.borderRadius.lg,
    marginBottom: DesignSystem.spacing.md,
    ...DesignSystem.shadows.sm,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: DesignSystem.spacing.sm,
  },

  // Primary Button Styles (TEST)
  primaryButton: {
    backgroundColor: DesignSystem.colors.primary[500],
    paddingVertical: DesignSystem.spacing.lg,
    marginBottom: DesignSystem.spacing.lg,
    ...DesignSystem.shadows.md,
  },
  primaryButtonText: {
    ...DesignSystem.typography.labelLarge,
    color: DesignSystem.colors.neutral.white,
    fontWeight: '700',
    letterSpacing: 1,
  },

  // Library Info Styles
  libraryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DesignSystem.spacing.xs,
    marginBottom: DesignSystem.spacing.lg,
    paddingHorizontal: DesignSystem.spacing.md,
    paddingVertical: DesignSystem.spacing.sm,
    backgroundColor: DesignSystem.colors.neutral[50],
    borderRadius: DesignSystem.borderRadius.md,
  },
  libraryText: {
    ...DesignSystem.typography.bodySmall,
    color: DesignSystem.colors.neutral[600],
    fontStyle: 'italic',
  },

  // Secondary Button Styles
  secondaryButtons: {
    width: '100%',
    gap: DesignSystem.spacing.sm,
  },
  secondaryButton: {
    backgroundColor: DesignSystem.colors.neutral.white,
    borderWidth: 1.5,
    borderColor: DesignSystem.colors.primary[200],
    paddingVertical: DesignSystem.spacing.md,
  },
  secondaryButtonText: {
    ...DesignSystem.typography.labelMedium,
    color: DesignSystem.colors.primary[700],
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  // Decorative Footer Styles
  decorativeFooter: {
    marginTop: DesignSystem.spacing.xl,
    alignItems: 'center',
  },
  decorativeDots: {
    flexDirection: 'row',
    gap: DesignSystem.spacing.sm,
  },
  decorativeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral.white, 0.4),
  },
});

export default WelcomeScreen;
