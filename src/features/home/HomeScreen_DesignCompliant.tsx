// HomeScreen - Design Asset Compliant (design-13, design-14)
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
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { 
  DesignAssetColors, 
  DesignAssetTypography, 
  DesignAssetLayout,
  DesignAssetComponents 
} from '../../theme/DesignAssetSystem';
import type { RootStackParamList } from '../../types';

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showMenu, setShowMenu] = useState(false);

  // Mock user data
  const user = {
    firstName: 'Peter-Jan',
    avatar: '👤' // In real app, this would be an image
  };

  const menuItems = [
    { id: 'profile', title: 'My profile', onPress: () => navigation.navigate('Profile') },
    { id: 'tests', title: 'My tests', onPress: () => navigation.navigate('MyTests') },
    { id: 'thermometer', title: 'My mental thermometer', onPress: () => console.log('Thermometer') },
    { id: 'subscriptions', title: 'Invoices & subscriptions', onPress: () => navigation.navigate('MyAccount') },
    { id: 'settings', title: 'Settings', onPress: () => navigation.navigate('Settings') },
    { id: 'logout', title: 'Log out', onPress: () => console.log('Logout') },
  ];

  const SideMenu = () => (
    <Modal
      visible={showMenu}
      transparent
      animationType="slide"
      onRequestClose={() => setShowMenu(false)}
    >
      <TouchableOpacity 
        style={styles.menuOverlay}
        onPress={() => setShowMenu(false)}
      >
        <View style={styles.menuContainer}>
          <View style={styles.menuContent}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={() => {
                  setShowMenu(false);
                  item.onPress();
                }}
              >
                <Text style={styles.menuItemText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignAssetColors.teal.gradient}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => setShowMenu(true)}
          >
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>Welcome {user.firstName}</Text>
          </View>
          
          <TouchableOpacity style={styles.profileButton}>
            <View style={styles.profileIcon}>
              <Text style={styles.profileIconText}>👤</Text>
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Welcome Card */}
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

          {/* Alternative Layout for design-14 */}
          <View style={styles.alternativeLayout}>
            <View style={styles.userWelcome}>
              <Text style={styles.altWelcomeTitle}>Welcome!</Text>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarIcon}>👤</Text>
              </View>
            </View>

            <View style={styles.questionCard}>
              <Text style={styles.questionText}>
                Ben jij{'\n'}
                oprecht geinteresseerd{'\n'}
                in jezelf?{'\n'}
                Wij wel!
              </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.testButton}
                onPress={() => navigation.navigate('TestStep1Emotions')}
              >
                <Text style={styles.testButtonText}>TEST</Text>
              </TouchableOpacity>

              <View style={styles.libraryInfo}>
                <Text style={styles.libraryText}>Library for test 10-05-2025</Text>
              </View>

              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>INSPIRATION</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>INFORMATION</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>ACTIVATION</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.homeButton}>
            <Text style={styles.homeIcon}>🏠</Text>
          </TouchableOpacity>
        </View>

        <SideMenu />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingTop: DesignAssetLayout.spacing.md,
    height: 80,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 24,
    color: DesignAssetColors.text.white,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  welcomeText: {
    ...DesignAssetTypography.styles.bodyLarge,
    color: DesignAssetColors.text.white,
    fontWeight: '500',
  },
  profileButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DesignAssetColors.background.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIconText: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: DesignAssetLayout.spacing.md,
  },
  welcomeCard: {
    ...DesignAssetComponents.contentCard,
    alignItems: 'center',
    paddingVertical: DesignAssetLayout.spacing.xl,
    marginBottom: DesignAssetLayout.spacing.lg,
  },
  welcomeTitle: {
    ...DesignAssetTypography.styles.headerMedium,
    marginBottom: DesignAssetLayout.spacing.lg,
  },
  brainContainer: {
    alignItems: 'center',
    marginVertical: DesignAssetLayout.spacing.xl,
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
    marginLeft: DesignAssetLayout.spacing.sm,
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
    ...DesignAssetTypography.styles.bodyMedium,
    textAlign: 'center',
    marginBottom: DesignAssetLayout.spacing.lg,
    lineHeight: 22,
  },
  regards: {
    ...DesignAssetTypography.styles.bodyMedium,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  startTestButton: {
    ...DesignAssetComponents.primaryButton,
    backgroundColor: DesignAssetColors.buttons.primary.background,
    minWidth: 150,
  },
  startTestText: {
    ...DesignAssetTypography.styles.buttonText,
    color: DesignAssetColors.buttons.primary.text,
  },
  // Alternative layout styles (design-14)
  alternativeLayout: {
    ...DesignAssetComponents.contentCard,
    backgroundColor: DesignAssetColors.teal.primary,
    padding: 0,
    overflow: 'hidden',
  },
  userWelcome: {
    backgroundColor: DesignAssetColors.teal.primary,
    padding: DesignAssetLayout.spacing.lg,
    alignItems: 'center',
  },
  altWelcomeTitle: {
    ...DesignAssetTypography.styles.headerMedium,
    color: DesignAssetColors.text.white,
    marginBottom: DesignAssetLayout.spacing.md,
  },
  userAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: DesignAssetColors.background.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarIcon: {
    fontSize: 40,
    color: DesignAssetColors.buttons.primary.background,
  },
  questionCard: {
    backgroundColor: DesignAssetColors.background.white,
    padding: DesignAssetLayout.spacing.lg,
    alignItems: 'center',
  },
  questionText: {
    ...DesignAssetTypography.styles.bodyLarge,
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 24,
  },
  actionButtons: {
    backgroundColor: DesignAssetColors.teal.dark,
    padding: DesignAssetLayout.spacing.lg,
    gap: DesignAssetLayout.spacing.sm,
  },
  testButton: {
    backgroundColor: DesignAssetColors.teal.primary,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    paddingVertical: DesignAssetLayout.spacing.lg,
    alignItems: 'center',
  },
  testButtonText: {
    ...DesignAssetTypography.styles.buttonText,
    color: DesignAssetColors.text.white,
  },
  libraryInfo: {
    alignItems: 'center',
    paddingVertical: DesignAssetLayout.spacing.sm,
  },
  libraryText: {
    ...DesignAssetTypography.styles.bodySmall,
    color: DesignAssetColors.text.white,
    opacity: 0.8,
  },
  actionButton: {
    backgroundColor: DesignAssetColors.teal.secondary,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    paddingVertical: DesignAssetLayout.spacing.md,
    alignItems: 'center',
  },
  actionButtonText: {
    ...DesignAssetTypography.styles.buttonText,
    color: DesignAssetColors.text.white,
    fontSize: 14,
  },
  bottomNav: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: DesignAssetLayout.spacing.lg,
  },
  homeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: DesignAssetColors.background.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...DesignAssetLayout.shadows.button,
  },
  homeIcon: {
    fontSize: 24,
  },
  // Menu styles
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  menuContent: {
    backgroundColor: DesignAssetColors.background.white,
    marginTop: 100,
    marginLeft: 20,
    marginRight: 80,
    borderRadius: DesignAssetLayout.borderRadius.large,
    paddingVertical: DesignAssetLayout.spacing.lg,
    ...DesignAssetLayout.shadows.card,
  },
  menuItem: {
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: DesignAssetColors.background.gray,
  },
  menuItemText: {
    ...DesignAssetTypography.styles.bodyMedium,
    color: DesignAssetColors.text.primary,
  },
});

export default HomeScreen;
