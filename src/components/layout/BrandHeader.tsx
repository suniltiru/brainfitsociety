// BrandHeader - Reusable header for auth screens
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../../theme/useAppTheme';
import ModernAppLogo from './ModernAppLogo';

const BrandHeader: React.FC = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  
  return (
    <View style={styles.header}>
      {/* Modern logo with brain/wellness icon */}
      <View style={styles.logoContainer}>
        <ModernAppLogo size={64} variant="default" showGradient={true} />
        <View style={styles.brandTextContainer}>
          <Text style={styles.brandName}>BRAIN <Text style={styles.brandFit}>FIT</Text></Text>
          <Text style={styles.brandScript}>Society</Text>
        </View>
      </View>
      {/* Tagline (optional) */}
      <Text style={styles.tagline}>Ben jij oprecht geïnteresseerd in jezelf? Wij wel!</Text>
    </View>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    position: 'relative',
    marginBottom: spacing.lg,
  },
  brandTextContainer: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  brandName: {
    // Using new unified typography system - enterprise headline style
    ...typography.headlineMedium,
    color: colors.neutral.white,
    letterSpacing: 1,
    textShadowColor: colors.secondary.main,
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 2,
  },
  brandFit: {
    color: colors.primary.main,
  },
  brandScript: {
    // Using new unified typography system - title style with custom font
    ...typography.titleLarge,
    color: colors.accent.main,
    fontStyle: 'italic',
    marginTop: -4,
    fontFamily: 'cursive', // Override for brand personality
  },
  tagline: {
    // Already using unified system - bodyMedium is equivalent to body1
    ...typography.bodyMedium,
    color: colors.neutral.white,
    textAlign: 'center',
    marginTop: spacing.sm,
    opacity: 0.9,
  },
});

export default BrandHeader;
