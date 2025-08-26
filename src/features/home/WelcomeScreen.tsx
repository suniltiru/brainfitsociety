// WelcomeScreen - Design Asset Compliant (design-14)
import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  DesignAssetColors,
  DesignAssetTypography,
  DesignAssetLayout,
  DesignAssetComponents,
} from '../../theme/DesignAssetSystem';
import type { RootStackParamList } from '../../types';

const WelcomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // When user presses TEST, go to TestStep1EmotionsScreen
  const handleTestPress = () => {
    navigation.replace('TestStep1Emotions');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignAssetColors.teal.gradient}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.alternativeLayout}>
            <View style={styles.userWelcome}>
              <Text style={styles.altWelcomeTitle}>Welcome!</Text>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarIcon}>👤</Text>
              </View>
            </View>

            <View style={styles.questionCard}>
              <Text style={styles.questionText}>
                Ben jij{"\n"}
                oprecht geinteresseerd{"\n"}
                in jezelf?{"\n"}
                Wij wel!
              </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.testButton}
                onPress={handleTestPress}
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
    paddingHorizontal: DesignAssetLayout.spacing.md,
  },
  alternativeLayout: {
    marginTop: DesignAssetLayout.spacing.xl,
    alignItems: 'center',
  },
  userWelcome: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DesignAssetLayout.spacing.lg,
  },
  altWelcomeTitle: {
    ...DesignAssetTypography.styles.headerMedium,
    marginRight: DesignAssetLayout.spacing.md,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: DesignAssetColors.background.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarIcon: {
    fontSize: 24,
  },
  questionCard: {
    ...DesignAssetComponents.contentCard,
    alignItems: 'center',
    marginBottom: DesignAssetLayout.spacing.lg,
    padding: DesignAssetLayout.spacing.lg,
  },
  questionText: {
    ...DesignAssetTypography.styles.bodyLarge,
    textAlign: 'center',
    color: DesignAssetColors.text.primary,
  },
  actionButtons: {
    marginTop: DesignAssetLayout.spacing.lg,
    alignItems: 'center',
  },
  testButton: {
    backgroundColor: DesignAssetColors.teal.primary,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    paddingHorizontal: DesignAssetLayout.spacing.xl,
    paddingVertical: DesignAssetLayout.spacing.md,
    marginBottom: DesignAssetLayout.spacing.md,
  },
  testButtonText: {
    color: DesignAssetColors.text.white,
    fontWeight: '700',
    fontSize: 16,
  },
  libraryInfo: {
    marginBottom: DesignAssetLayout.spacing.md,
  },
  libraryText: {
    color: DesignAssetColors.text.secondary,
    fontSize: 14,
  },
  actionButton: {
    backgroundColor: DesignAssetColors.teal.secondary,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.md,
    marginBottom: DesignAssetLayout.spacing.sm,
  },
  actionButtonText: {
    color: DesignAssetColors.text.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

export default WelcomeScreen;
