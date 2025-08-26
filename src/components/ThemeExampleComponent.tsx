// Example component showing how to use the new global theming system
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  useEnhancedTheme, 
  useThemeColors, 
  useThemeSpacing, 
  useThemeTextStyles,
  useThemeGradients,
  useThemeValue,
  useCommonStyles 
} from '../theme/ThemeHooks';

export const ThemeExampleComponent: React.FC = () => {
  // Different ways to access theme values
  const theme = useEnhancedTheme();
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();
  const gradients = useThemeGradients();
  const commonStyles = useCommonStyles();
  
  // Advanced theme utilities
  const { getColor, getGradient, getSpacing, getTextStyle } = useThemeValue();

  const styles = StyleSheet.create({
    container: {
      ...commonStyles.container,
    },
    headerCard: {
      ...commonStyles.card,
      marginBottom: spacing.lg,
      overflow: 'hidden',
    },
    headerGradient: {
      padding: spacing.xl,
      alignItems: 'center',
    },
    headerTitle: {
      ...textStyles.pageTitle,
      color: colors.textColors.inverse,
      marginBottom: spacing.sm,
    },
    headerSubtitle: {
      ...textStyles.bodyPrimary,
      color: colors.textColors.inverse,
      opacity: 0.9,
    },
    colorPalette: {
      ...commonStyles.card,
      marginBottom: spacing.lg,
    },
    colorRow: {
      ...commonStyles.row,
      marginBottom: spacing.sm,
    },
    colorSwatch: {
      width: 40,
      height: 40,
      borderRadius: 8,
      marginRight: spacing.md,
    },
    colorLabel: {
      ...textStyles.bodyPrimary,
      flex: 1,
    },
    buttonContainer: {
      ...commonStyles.row,
      justifyContent: 'space-around',
      marginTop: spacing.lg,
    },
    gradientButton: {
      borderRadius: spacing.md,
      padding: spacing.md,
      minWidth: 120,
      alignItems: 'center',
    },
    buttonText: {
      ...textStyles.buttonText,
      fontWeight: '600',
    },
  });

  const ColorSwatch: React.FC<{ color: string; label: string }> = ({ color, label }) => (
    <View style={styles.colorRow}>
      <View style={[styles.colorSwatch, { backgroundColor: color }]} />
      <Text style={styles.colorLabel}>{label}</Text>
      <Text style={[styles.colorLabel, { fontFamily: 'monospace', fontSize: 12 }]}>
        {color}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <Card style={styles.headerCard}>
        <LinearGradient
          colors={getGradient('primary')}
          style={styles.headerGradient}
        >
          <Text style={styles.headerTitle}>Global Theme System</Text>
          <Text style={styles.headerSubtitle}>
            Demonstrating the enhanced theming capabilities
          </Text>
        </LinearGradient>
      </Card>

      {/* Color Palette */}
      <Card style={styles.colorPalette}>
        <Text style={textStyles.sectionTitle}>Brand Colors</Text>
        <ColorSwatch color={colors.brand.primary} label="Primary" />
        <ColorSwatch color={colors.brand.secondary} label="Secondary" />
        
        <Text style={[textStyles.sectionTitle, { marginTop: spacing.lg }]}>Semantic Colors</Text>
        <ColorSwatch color={colors.semantic.success} label="Success" />
        <ColorSwatch color={colors.semantic.warning} label="Warning" />
        <ColorSwatch color={colors.semantic.error} label="Error" />
        <ColorSwatch color={colors.semantic.info} label="Info" />

        <Text style={[textStyles.sectionTitle, { marginTop: spacing.lg }]}>Wellness Colors</Text>
        <ColorSwatch color={colors.wellness.excellent} label="Excellent (80-100%)" />
        <ColorSwatch color={colors.wellness.good} label="Good (60-79%)" />
        <ColorSwatch color={colors.wellness.fair} label="Fair (40-59%)" />
        <ColorSwatch color={colors.wellness.poor} label="Poor (0-39%)" />

        {/* Gradient Buttons */}
        <View style={styles.buttonContainer}>
          <LinearGradient
            colors={getGradient('primary')}
            style={styles.gradientButton}
          >
            <Text style={styles.buttonText}>Primary</Text>
          </LinearGradient>

          <LinearGradient
            colors={getGradient('wellness')}
            style={styles.gradientButton}
          >
            <Text style={styles.buttonText}>Wellness</Text>
          </LinearGradient>

          <LinearGradient
            colors={getGradient('emotional')}
            style={styles.gradientButton}
          >
            <Text style={styles.buttonText}>Emotional</Text>
          </LinearGradient>
        </View>

        {/* Spacing Examples */}
        <View style={{ marginTop: spacing.xl }}>
          <Text style={textStyles.sectionTitle}>Spacing System</Text>
          <Text style={textStyles.bodySecondary}>
            XS: {getSpacing('xs')}px • SM: {getSpacing('sm')}px • 
            MD: {getSpacing('md')}px • LG: {getSpacing('lg')}px • 
            XL: {getSpacing('xl')}px
          </Text>
        </View>

        {/* Typography Examples */}
        <View style={{ marginTop: spacing.lg }}>
          <Text style={textStyles.sectionTitle}>Typography System</Text>
          <Text style={getTextStyle('pageTitle')}>Page Title</Text>
          <Text style={getTextStyle('sectionTitle')}>Section Title</Text>
          <Text style={getTextStyle('bodyPrimary')}>Body Primary Text</Text>
          <Text style={getTextStyle('bodySecondary')}>Body Secondary Text</Text>
          <Text style={getTextStyle('caption')}>Caption Text</Text>
        </View>
      </Card>
    </View>
  );
};

export default ThemeExampleComponent;
