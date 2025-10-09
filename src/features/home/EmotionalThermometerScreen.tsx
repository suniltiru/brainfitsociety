// Modern Mental Thermometer Screen - Complete Wellness Tracking
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { Button, Card, ProgressBar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { API_URL } from '../../utils/api';
import { useAppTheme } from '../../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Function to generate thermometer levels with theme colors
const getThermometerLevels = (colors: any) => [
  {
    level: 1,
    title: 'Excellent',
    subtitle: 'Feeling amazing',
    description: 'You feel fantastic, energetic, and completely in control of your emotions.',
    color: colors.emotions.peaceful,
    icon: 'emoticon-excited',
    gradient: [colors.emotions.peaceful, colors.secondary.light],
    advice: 'Keep up the great work! Consider what\'s contributing to this positive state.',
  },
  {
    level: 2,
    title: 'Great',
    subtitle: 'Feeling good',
    description: 'You feel positive, content, and emotionally balanced with minor fluctuations.',
    color: colors.emotions.happy,
    icon: 'emoticon-happy',
    gradient: [colors.emotions.happy, colors.secondary.main],
    advice: 'Maintain your current routines and continue positive habits.',
  },
  {
    level: 3,
    title: 'Good',
    subtitle: 'Feeling stable',
    description: 'You feel generally okay with some minor stress or emotional challenges.',
    color: colors.emotions.calm,
    icon: 'emoticon',
    gradient: [colors.emotions.calm, colors.primary.light],
    advice: 'Focus on maintaining balance and addressing small stressors.',
  },
  {
    level: 4,
    title: 'Moderate',
    subtitle: 'Some challenges',
    description: 'You\'re managing but feeling some stress, anxiety, or emotional difficulty.',
    color: colors.emotions.excited,
    icon: 'emoticon-neutral',
    gradient: [colors.emotions.excited, colors.accent.light],
    advice: 'Consider relaxation techniques and stress management strategies.',
  },
  {
    level: 5,
    title: 'Difficult',
    subtitle: 'Struggling',
    description: 'You\'re experiencing significant stress, anxiety, or emotional challenges.',
    color: colors.emotions.anxious,
    icon: 'emoticon-sad',
    gradient: [colors.emotions.anxious, colors.semantic.warning],
    advice: 'It\'s important to seek support and practice self-care strategies.',
  },
  {
    level: 6,
    title: 'Crisis',
    subtitle: 'Need immediate support',
    description: 'You\'re in emotional crisis and need immediate help and professional support.',
    color: colors.emotions.stressed,
    icon: 'emoticon-dead',
    gradient: [colors.emotions.stressed, colors.semantic.error],
    advice: 'Please reach out for immediate professional help and support.',
  },
];

const EmotionalThermometerScreen = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const THERMOMETER_LEVELS = getThermometerLevels(colors);
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  
  const [currentLevel, setCurrentLevel] = useState(3);
  const [selectedLevel, setSelectedLevel] = useState(3);
  const [showInfo, setShowInfo] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Animation refs
  const thermometerAnim = useRef(new Animated.Value(0.5)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  useEffect(() => {
    loadThermometerData();
    startAnimations();
  }, []);

  useEffect(() => {
    // Animate thermometer level change
    Animated.timing(thermometerAnim, {
      toValue: selectedLevel / 6,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [selectedLevel]);

  const startAnimations = () => {
    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const loadThermometerData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/user/thermometer`);
      const data = await response.json();
      
      setCurrentLevel(data.currentLevel || 3);
      setSelectedLevel(data.currentLevel || 3);
      setLastUpdated(data.lastUpdated ? new Date(data.lastUpdated) : null);
      setHistoryData(data.history || []);
      setLoading(false);
    } catch (err) {
      setError('Failed to load thermometer data');
      setLoading(false);
    }
  };

  const saveThermometerLevel = async () => {
    setSaving(true);
    try {
      const response = await fetch(`${API_URL}/user/thermometer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          level: selectedLevel,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        setCurrentLevel(selectedLevel);
        setLastUpdated(new Date());
        Alert.alert(
          'Success',
          'Your emotional state has been recorded successfully!',
          [{ text: 'OK' }]
        );
        loadThermometerData(); // Refresh data
      } else {
        throw new Error('Failed to save');
      }
    } catch (err) {
      Alert.alert(
        'Error',
        'Failed to save your emotional state. Please try again.',
        [{ text: 'OK' }]
      );
    }
    setSaving(false);
  };

  const getCurrentLevelData = () => {
    return THERMOMETER_LEVELS.find(level => level.level === selectedLevel) || THERMOMETER_LEVELS[2];
  };

  const renderThermometer = () => {
    const levelData = getCurrentLevelData();
    
    return (
      <View style={styles.thermometerContainer}>
        <LinearGradient
          colors={levelData.gradient as [string, string]}
          style={styles.thermometerGradient}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
        >
          <View style={styles.thermometerContent}>
            <View style={styles.thermometerHeader}>
              <Animated.View style={[styles.iconContainer, { transform: [{ scale: pulseAnim }] }]}>
                <MaterialCommunityIcons
                  name={levelData.icon as any}
                  size={60}
                  color={colors.neutral.white}
                />
              </Animated.View>
              <Text style={styles.levelTitle}>{levelData.title}</Text>
              <Text style={styles.levelSubtitle}>{levelData.subtitle}</Text>
            </View>

            {/* Visual Thermometer */}
            <View style={styles.visualThermometer}>
              <View style={styles.thermometerScale}>
                {[6, 5, 4, 3, 2, 1].map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.scaleLevel,
                      selectedLevel === level && styles.scaleLevelActive
                    ]}
                    onPress={() => setSelectedLevel(level)}
                  >
                    <Text style={[
                      styles.scaleLevelText,
                      selectedLevel === level && styles.scaleLevelTextActive
                    ]}>
                      {level}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <View style={styles.thermometerBulb}>
                <Animated.View
                  style={[
                    styles.thermometerFill,
                    {
                      height: thermometerAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['16.66%', '100%'],
                      }),
                      backgroundColor: levelData.color,
                    }
                  ]}
                />
              </View>
            </View>

            <View style={styles.levelDescription}>
              <Text style={styles.descriptionText}>{levelData.description}</Text>
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  const renderLevelSelector = () => {
    return (
      <View style={styles.levelSelectorContainer}>
        <Text style={styles.selectorTitle}>How are you feeling today?</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.levelSelector}
        >
          {THERMOMETER_LEVELS.map((level) => (
            <TouchableOpacity
              key={level.level}
              style={[
                styles.levelOption,
                selectedLevel === level.level && styles.levelOptionActive,
                { borderColor: level.color }
              ]}
              onPress={() => setSelectedLevel(level.level)}
            >
              <MaterialCommunityIcons
                name={level.icon as any}
                size={32}
                color={selectedLevel === level.level ? colors.neutral.white : level.color}
              />
              <Text style={[
                styles.levelOptionText,
                selectedLevel === level.level && styles.levelOptionTextActive,
                { color: selectedLevel === level.level ? colors.neutral.white : level.color }
              ]}>
                {level.level}
              </Text>
              <Text style={[
                styles.levelOptionTitle,
                selectedLevel === level.level && styles.levelOptionTitleActive
              ]}>
                {level.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderAdviceCard = () => {
    const levelData = getCurrentLevelData();
    
    return (
      <Card style={styles.adviceCard}>
        <Card.Content>
          <View style={styles.adviceHeader}>
            <MaterialCommunityIcons
              name="lightbulb-on"
              size={24}
              color={colors.accent.main}
            />
            <Text style={styles.adviceTitle}>Personalized Advice</Text>
          </View>
          <Text style={styles.adviceText}>{levelData.advice}</Text>
          
          {selectedLevel >= 5 && (
            <View style={styles.emergencyContact}>
              <MaterialCommunityIcons
                name="phone"
                size={20}
                color={colors.semantic.error}
              />
              <Text style={styles.emergencyText}>
                Crisis Support: 988 (24/7 Available)
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={colors.gradients.wellness}
          style={styles.backgroundGradient}
        >
          <View style={styles.loadingContainer}>
            <LottieView
              source={require('../../../assets/animations/success.json')}
              autoPlay
              loop
              style={styles.loadingAnimation}
            />
            <Text style={styles.loadingText}>Loading your wellness data...</Text>
          </View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={colors.gradients.wellness}
        style={styles.backgroundGradient}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Thermometer Display */}
          {renderThermometer()}

          {/* Level Selector */}
          {renderLevelSelector()}

          {/* Advice Card */}
          {renderAdviceCard()}

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              onPress={saveThermometerLevel}
              loading={saving}
              disabled={saving || currentLevel === selectedLevel}
              style={styles.saveButton}
              contentStyle={styles.buttonContent}
              buttonColor={getCurrentLevelData().color}
              textColor={colors.neutral.white}
              icon="content-save"
            >
              {saving ? 'Saving...' : 'Record Current State'}
            </Button>

            <View style={styles.secondaryButtons}>
              <Button
                mode="outlined"
                onPress={() => setShowHistory(true)}
                style={styles.secondaryButton}
                contentStyle={styles.buttonContent}
                textColor={colors.primary.main}
                icon="chart-line"
              >
                View History
              </Button>

              <Button
                mode="outlined"
                onPress={() => setShowInfo(true)}
                style={styles.secondaryButton}
                contentStyle={styles.buttonContent}
                textColor={colors.primary.main}
                icon="information"
              >
                Learn More
              </Button>
            </View>
          </View>

          {lastUpdated && (
            <View style={styles.lastUpdated}>
              <MaterialCommunityIcons
                name="clock-outline"
                size={16}
                color={colors.neutral[400]}
              />
              <Text style={styles.lastUpdatedText}>
                Last updated: {lastUpdated.toLocaleDateString()} at {lastUpdated.toLocaleTimeString()}
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Info Modal */}
        <Modal visible={showInfo} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <MaterialCommunityIcons
                  name="thermometer"
                  size={28}
                  color={colors.primary.main}
                />
                <Text style={styles.modalTitle}>Mental Thermometer</Text>
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={() => setShowInfo(false)}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color={colors.neutral[600]}
                  />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.modalScrollView}>
                <Text style={styles.modalText}>
                  The Mental Thermometer is a simple tool to help you track and understand your emotional wellness over time.
                </Text>
                
                <Text style={styles.modalSectionTitle}>How it works:</Text>
                <Text style={styles.modalText}>
                  • Choose a number from 1-6 that best represents how you're feeling{'\n'}
                  • 1 = Excellent mood and emotional state{'\n'}
                  • 6 = Crisis state requiring immediate support{'\n'}
                  • Track your patterns over time{'\n'}
                  • Receive personalized advice and resources
                </Text>

                <Text style={styles.modalSectionTitle}>Benefits:</Text>
                <Text style={styles.modalText}>
                  • Increased self-awareness{'\n'}
                  • Early identification of patterns{'\n'}
                  • Better emotional regulation{'\n'}
                  • Improved mental health outcomes
                </Text>
              </ScrollView>

              <Button
                mode="contained"
                onPress={() => setShowInfo(false)}
                style={styles.modalButton}
                buttonColor={colors.primary.main}
              >
                Got it
              </Button>
            </View>
          </View>
        </Modal>

        {/* History Modal */}
        <Modal visible={showHistory} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.historyModalCard}>
              <View style={styles.modalHeader}>
                <MaterialCommunityIcons
                  name="chart-line"
                  size={28}
                  color={colors.primary.main}
                />
                <Text style={styles.modalTitle}>Your Wellness History</Text>
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={() => setShowHistory(false)}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color={colors.neutral[600]}
                  />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.historyScrollView}>
                {historyData.length > 0 ? (
                  historyData.map((entry, index) => (
                    <View key={index} style={styles.historyEntry}>
                      <View style={styles.historyEntryHeader}>
                        <MaterialCommunityIcons
                          name={THERMOMETER_LEVELS[entry.level - 1]?.icon as any}
                          size={24}
                          color={THERMOMETER_LEVELS[entry.level - 1]?.color}
                        />
                        <Text style={styles.historyEntryLevel}>
                          Level {entry.level} - {THERMOMETER_LEVELS[entry.level - 1]?.title}
                        </Text>
                      </View>
                      <Text style={styles.historyEntryDate}>
                        {new Date(entry.timestamp).toLocaleDateString()} at{' '}
                        {new Date(entry.timestamp).toLocaleTimeString()}
                      </Text>
                    </View>
                  ))
                ) : (
                  <View style={styles.emptyHistory}>
                    <MaterialCommunityIcons
                      name="chart-line-variant"
                      size={48}
                      color={colors.neutral[400]}
                    />
                    <Text style={styles.emptyHistoryText}>
                      No history data yet. Start tracking your emotional wellness today!
                    </Text>
                  </View>
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </View>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  backgroundGradient: {
    flex: 1,
  },

  // Loading States
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingAnimation: {
    width: 100,
    height: 100,
    marginBottom: spacing.lg,
  },
  loadingText: {
    ...typography.headlineSmall,
    color: colors.neutral.white,
    fontWeight: '500',
    textAlign: 'center',
  },

  // Layout
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    paddingVertical: spacing.lg,
    flexGrow: 1,
  },

  // Thermometer Container
  thermometerContainer: {
    marginBottom: spacing.xl,
    borderRadius: 24,
    overflow: 'hidden',
    ...shadows.lg,
    elevation: 8,
  },
  thermometerGradient: {
    padding: spacing.xl,
  },
  thermometerContent: {
    alignItems: 'center',
  },
  thermometerHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.neutral.white + "33",
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelTitle: {
    ...typography.headlineLarge,
    color: colors.neutral.white,
    fontWeight: '700',
    marginBottom: 4,
  },
  levelSubtitle: {
    ...typography.bodyLarge,
    color: colors.neutral.white,
    opacity: 0.9,
  },

  // Visual Thermometer
  visualThermometer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  thermometerScale: {
    marginRight: spacing.lg,
  },
  scaleLevel: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral.white + "33",
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  scaleLevelActive: {
    backgroundColor: colors.neutral.white,
    borderColor: colors.neutral.white,
  },
  scaleLevelText: {
    ...typography.labelLarge,
    color: colors.neutral.white,
    fontWeight: '600',
  },
  scaleLevelTextActive: {
    color: colors.primary.main,
  },
  thermometerBulb: {
    width: 30,
    height: 200,
    backgroundColor: colors.neutral.white + "33",
    borderRadius: 15,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  thermometerFill: {
    width: '100%',
    borderRadius: 15,
  },

  // Level Description
  levelDescription: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  descriptionText: {
    ...typography.bodyMedium,
    color: colors.neutral.white,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Level Selector
  levelSelectorContainer: {
    backgroundColor: colors.neutral.white,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
    elevation: 4,
  },
  selectorTitle: {
    ...typography.headlineSmall,
    color: colors.neutral[900],
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  levelSelector: {
    paddingHorizontal: spacing.sm,
  },
  levelOption: {
    width: 80,
    height: 100,
    borderRadius: 16,
    backgroundColor: colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.xs,
    borderWidth: 2,
    borderColor: colors.neutral[200],
  },
  levelOptionActive: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
    transform: [{ scale: 1.05 }],
  },
  levelOptionText: {
    ...typography.headlineSmall,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  levelOptionTextActive: {
    color: colors.neutral.white,
  },
  levelOptionTitle: {
    ...typography.labelSmall,
    color: colors.neutral[600],
    marginTop: 2,
    textAlign: 'center',
  },
  levelOptionTitleActive: {
    color: colors.neutral.white,
  },

  // Advice Card
  adviceCard: {
    marginBottom: spacing.lg,
    borderRadius: 16,
    backgroundColor: colors.neutral.white,
    ...shadows.md,
    elevation: 4,
  },
  adviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  adviceTitle: {
    ...typography.headlineSmall,
    color: colors.neutral[900],
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  adviceText: {
    ...typography.bodyMedium,
    color: colors.neutral[700],
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  emergencyContact: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.semantic.errorLight,
    padding: spacing.md,
    borderRadius: 8,
    marginTop: spacing.sm,
  },
  emergencyText: {
    ...typography.bodyMedium,
    color: colors.semantic.error,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },

  // Action Buttons
  actionButtons: {
    marginBottom: spacing.lg,
  },
  saveButton: {
    borderRadius: 12,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  buttonContent: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
  },
  secondaryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 12,
    borderColor: colors.primary.main,
  },

  // Last Updated
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  lastUpdatedText: {
    ...typography.labelMedium,
    color: colors.neutral[400],
    marginLeft: spacing.xs,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.neutral.black + "99",
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  modalCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 20,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    maxWidth: 400,
    width: '100%',
    maxHeight: '80%',
    ...shadows.xl,
    elevation: 16,
  },
  historyModalCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: 20,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    maxWidth: 400,
    width: '100%',
    maxHeight: '90%',
    ...shadows.xl,
    elevation: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    ...typography.headlineSmall,
    color: colors.neutral[900],
    fontWeight: '600',
    flex: 1,
    marginLeft: spacing.sm,
  },
  modalCloseButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalScrollView: {
    maxHeight: 300,
    marginBottom: spacing.lg,
  },
  modalText: {
    ...typography.bodyMedium,
    color: colors.neutral[700],
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  modalSectionTitle: {
    ...typography.bodyLarge,
    color: colors.neutral[900],
    fontWeight: '600',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  modalButton: {
    borderRadius: 12,
  },

  // History Styles
  historyScrollView: {
    maxHeight: 400,
    marginBottom: spacing.lg,
  },
  historyEntry: {
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary.main,
  },
  historyEntryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  historyEntryLevel: {
    ...typography.bodyMedium,
    color: colors.neutral[900],
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  historyEntryDate: {
    ...typography.labelMedium,
    color: colors.neutral[600],
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyHistoryText: {
    ...typography.bodyMedium,
    color: colors.neutral[600],
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 22,
  },
});

export default EmotionalThermometerScreen;
