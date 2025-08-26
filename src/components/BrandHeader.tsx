// BrandHeader - Reusable header for auth screens
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DesignAssetColors, DesignAssetTypography, DesignAssetLayout } from '../theme/DesignAssetSystem';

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
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    position: 'relative',
    marginBottom: DesignAssetLayout.spacing.sm,
  },
  cloudOutline: {
    fontSize: 56,
    color: DesignAssetColors.teal.secondary,
    marginBottom: -18,
  },
  brandTextContainer: {
    alignItems: 'center',
  },
  brandName: {
    fontSize: 28,
    fontWeight: '700',
    color: DesignAssetColors.text.white,
    letterSpacing: 1,
    textShadowColor: DesignAssetColors.teal.secondary,
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 2,
  },
  brandFit: {
    color: DesignAssetColors.teal.primary,
  },
  brandScript: {
    fontSize: 22,
    fontWeight: '400',
    color: '#FFA500', // Orange script
    fontStyle: 'italic',
    marginTop: -4,
    fontFamily: 'cursive',
  },
  tagline: {
    ...DesignAssetTypography.styles.bodyMedium,
    color: DesignAssetColors.text.white,
    textAlign: 'center',
    marginTop: DesignAssetLayout.spacing.sm,
    opacity: 0.9,
  },
});

export default BrandHeader;
