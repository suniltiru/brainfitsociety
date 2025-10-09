// QR Scanner Screen - Placeholder
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView,
  TouchableOpacity 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';

const QRScannerScreen = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary.main, colors.primary.dark]}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>QR Scanner</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.placeholderContainer}>
          <Text style={styles.placeholderIcon}>📱</Text>
          <Text style={styles.placeholderTitle}>QR Scanner</Text>
          <Text style={styles.placeholderText}>
            QR Scanner feature is not currently available.
            This feature may be added in a future update.
          </Text>
          
          <TouchableOpacity 
            style={styles.backToProfileButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backToProfileButtonText}>Back to Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.white,
  },
  header: {
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: spacing.sm,
    marginRight: spacing.md,
  },
  backButtonText: {
    ...typography.bodyLarge,
    color: colors.neutral.white,
    fontSize: 16,
  },
  headerTitle: {
    ...typography.headlineMedium,
    color: colors.neutral.white,
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  placeholderContainer: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.neutral.white,
    borderRadius: 12,
    shadowColor: colors.neutral[200],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  placeholderIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  placeholderTitle: {
    ...typography.headlineSmall,
    color: colors.neutral[900],
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  placeholderText: {
    ...typography.bodyLarge,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  backToProfileButton: {
    backgroundColor: colors.primary.main,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 8,
    alignItems: 'center',
  },
  backToProfileButtonText: {
    ...typography.labelLarge,
    color: colors.neutral.white,
  },
});

export default QRScannerScreen;
