// WelcomeScreen - Clean DRY Styled Implementation
import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DesignSystem } from '../../theme/DesignSystem';
import { useStyles } from '../../hooks/useStyles';
import { CommonStyles } from '../../theme/StyleUtilities';
import type { RootStackParamList } from '../../types';

const WelcomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const styles = useStyles({
    container: 'screenContainer',
    backgroundGradient: 'screenWithGradient',
    content: 'screenContent',
    alternativeLayout: {
      marginTop: DesignSystem.spacing.xl,
      alignItems: 'center',
    },
    userWelcome: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: DesignSystem.spacing.lg,
    },
    altWelcomeTitle: {
      ...DesignSystem.typography.h2,
      marginRight: DesignSystem.spacing.md,
    },
    userAvatar: {
      ...CommonStyles.avatars.medium,
    },
    avatarIcon: {
      fontSize: 24,
    },
    questionCard: {
      ...CommonStyles.cards.centered,
    },
    questionText: {
      ...DesignSystem.typography.body1,
      textAlign: 'center',
      color: DesignSystem.colors.neutral[900],
    },
    actionButtons: {
      marginTop: DesignSystem.spacing.lg,
      alignItems: 'center',
    },
    testButton: {
      ...CommonStyles.buttons.primary,
      backgroundColor: DesignSystem.colors.secondary.main,
    },
    testButtonText: {
      ...CommonStyles.text.buttonText,
      color: DesignSystem.colors.neutral.white,
    },
    libraryInfo: {
      marginBottom: DesignSystem.spacing.md,
    },
    libraryText: {
      ...CommonStyles.text.caption,
    },
    actionButton: {
      ...CommonStyles.buttons.secondary,
      backgroundColor: DesignSystem.colors.secondary[600],
    },
    actionButtonText: {
      ...CommonStyles.text.buttonText,
      color: DesignSystem.colors.neutral.white,
      fontWeight: '600',
    },
  });

  // When user presses TEST, go to TestStep1EmotionsScreen
  const handleTestPress = () => {
    navigation.replace('TestStep1Emotions');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignSystem.colors.gradients.secondary}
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

export default WelcomeScreen;
