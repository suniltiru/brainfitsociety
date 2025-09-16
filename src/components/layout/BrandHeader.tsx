// BrandHeader - Reusable header for auth screens
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DesignSystem } from '../../theme/DesignSystem';

const BrandHeader: React.FC = () => {
  return (
    <View style={styles.header}>
      {/* Logo with cloud outline and brand text */}
      <View style={styles.logoContainer}>
        {/* Cloud outline SVG (simple path for now) */}
        <Text style={styles.cloudOutline}>☁</Text>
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

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: DesignSystem.spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    position: 'relative',
    marginBottom: DesignSystem.spacing.sm,
  },
  cloudOutline: {
    fontSize: 56,
    color: DesignSystem.colors.secondary.main,
    marginBottom: -18,
  },
  brandTextContainer: {
    alignItems: 'center',
  },
  brandName: {
    // Using new unified typography system - enterprise headline style
    ...DesignSystem.typography.headlineMedium,
    color: DesignSystem.colors.neutral.white,
    letterSpacing: 1,
    textShadowColor: DesignSystem.colors.secondary.main,
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 2,
  },
  brandFit: {
    color: DesignSystem.colors.primary.main,
  },
  brandScript: {
    // Using new unified typography system - title style with custom font
    ...DesignSystem.typography.titleLarge,
    color: DesignSystem.colors.accent.main,
    fontStyle: 'italic',
    marginTop: -4,
    fontFamily: 'cursive', // Override for brand personality
  },
  tagline: {
    // Already using unified system - bodyMedium is equivalent to body1
    ...DesignSystem.typography.bodyMedium,
    color: DesignSystem.colors.neutral.white,
    textAlign: 'center',
    marginTop: DesignSystem.spacing.sm,
    opacity: 0.9,
  },
});

export default BrandHeader;
