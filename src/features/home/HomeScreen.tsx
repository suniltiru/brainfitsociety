// HomeScreen - Design Asset Compliant (design-13)
// import React, { useState } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { 
  DesignSystem,
} from '../../theme/DesignSystem';
import type { RootStackParamList } from '../../types';
import AppHeader from '../../components/layout/AppHeader';

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showMenu, setShowMenu] = useState(false);
  const { logout, state } = useAuth();

  // Use real user data from auth state
  const user = state.user || { firstName: 'User', avatar: '👤' };


  // SideMenu removed; menu logic now handled by AppHeader

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#14B8A6', '#0D9488']}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Header */}
  <AppHeader />

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Welcome Card (design-13) */}
          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>Welcome!</Text>
            
            {/* Brain Illustration */}
            <View style={styles.brainContainer}>
              <View style={styles.brainIllustration}>
                {/* This would be an SVG or complex illustration in real app */}
                <View style={styles.brainLeft}>
                  <Text style={styles.brainEmoji}>🧠</Text>
                </View>
                <View style={styles.brainRight}>
                  <Text style={styles.brainEmoji}>🧠</Text>
                </View>
                {/* Hands around the brain */}
                <View style={styles.handsContainer}>
                  <Text style={styles.handEmoji}>🤲</Text>
                </View>
              </View>
              
              {/* Sparkles */}
              <View style={styles.sparklesContainer}>
                <Text style={styles.sparkle}>✨</Text>
                <Text style={styles.sparkle}>✨</Text>
                <Text style={styles.sparkle}>✨</Text>
              </View>
            </View>

            <Text style={styles.welcomeMessage}>
              We are using this app{'\n'}
              and happy to see{'\n'}
              you are willing to get fit.
            </Text>
            
            <Text style={styles.regards}>
              Kind regards,{'\n'}
              Peter-Jan
            </Text>

            {/* Start Test Button */}
            <TouchableOpacity 
              style={styles.startTestButton}
              onPress={() => navigation.navigate('TestStep1Emotions')}
            >
              <Text style={styles.startTestText}>START TEST</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.homeButton}>
            <Text style={styles.homeIcon}>🏠</Text>
          </TouchableOpacity>
        </View>

  {/* SideMenu removed; handled by AppHeader */}
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: DesignSystem.spacing.md,
  },
  welcomeCard: {
    ...DesignSystem.components.card,
    alignItems: 'center',
    paddingVertical: DesignSystem.spacing.xl,
    marginBottom: DesignSystem.spacing.lg,
  },
  welcomeTitle: {
    ...DesignSystem.typography.h4,
    marginBottom: DesignSystem.spacing.lg,
  },
  brainContainer: {
    alignItems: 'center',
    marginVertical: DesignSystem.spacing.xl,
    position: 'relative',
  },
  brainIllustration: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  brainLeft: {
    transform: [{ rotate: '10deg' }],
  },
  brainRight: {
    transform: [{ rotate: '-10deg' }],
    marginLeft: DesignSystem.spacing.sm,
  },
  brainEmoji: {
    fontSize: 40,
  },
  handsContainer: {
    position: 'absolute',
    bottom: -10,
  },
  handEmoji: {
    fontSize: 30,
  },
  sparklesContainer: {
    position: 'absolute',
    top: -20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  sparkle: {
    fontSize: 20,
    color: '#FFD700',
  },
  welcomeMessage: {
    ...DesignSystem.typography.body1,
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.lg,
    lineHeight: 22,
  },
  regards: {
    ...DesignSystem.typography.body1,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: DesignSystem.spacing.xl,
  },
  startTestButton: {
    ...DesignSystem.components.button,
    backgroundColor: DesignSystem.colors.primary.main,
    minWidth: 150,
  },
  startTestText: {
    ...DesignSystem.typography.button,
    color: DesignSystem.colors.neutral.white,
  },
  bottomNav: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: DesignSystem.spacing.lg,
  },
  homeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: DesignSystem.colors.neutral.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...DesignSystem.shadows.md,
  },
  homeIcon: {
    fontSize: 24,
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  menuContent: {
    backgroundColor: DesignSystem.colors.neutral.white,
    marginTop: 100,
    marginLeft: 20,
    marginRight: 80,
    borderRadius: DesignSystem.borderRadius.lg,
    paddingVertical: DesignSystem.spacing.lg,
    ...DesignSystem.shadows.lg,
  },
  menuItem: {
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: DesignSystem.colors.neutral[200],
  },
  menuItemText: {
    ...DesignSystem.typography.body1,
    color: DesignSystem.colors.neutral[900],
  },
  rightHeaderGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  thermometerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  thermometerIcon: {
    fontSize: 24,
    color: DesignSystem.colors.neutral.white,
  },
});

export default HomeScreen;
