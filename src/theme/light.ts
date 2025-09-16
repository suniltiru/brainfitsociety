import { MD3LightTheme as PaperLightTheme } from 'react-native-paper';
import { DesignSystem } from './DesignSystem';

export const lightTheme = {
  ...PaperLightTheme,
  colors: {
    ...PaperLightTheme.colors,
    // Use correct Adobe XD aligned colors from DesignSystem
    primary: DesignSystem.colors.primary.main,        // #43988E - Adobe XD Teal
    secondary: DesignSystem.colors.secondary.main,    // #10B981 - Wellness Green
    tertiary: DesignSystem.colors.accent.main,        // #F59E0B - Accent Orange
    surface: DesignSystem.colors.neutral.white,       // Clean white surface
    background: DesignSystem.colors.neutral[50],      // Light gray background
    error: DesignSystem.colors.semantic.error,        // Semantic error red
    onPrimary: DesignSystem.colors.neutral.white,     // White text on primary
    onSurface: DesignSystem.colors.neutral[800],      // Dark text on surface
    onBackground: DesignSystem.colors.neutral[900],   // Darkest text on background
    outline: DesignSystem.colors.neutral[300],        // Border color
    outlineVariant: DesignSystem.colors.neutral[200], // Light border
  },
  roundness: DesignSystem.borderRadius.md,            // Consistent border radius
};
