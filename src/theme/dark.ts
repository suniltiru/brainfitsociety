import { MD3DarkTheme as PaperDarkTheme } from 'react-native-paper';
import { DesignSystem } from './DesignSystem';

export const darkTheme = {
  ...PaperDarkTheme,
  colors: {
    ...PaperDarkTheme.colors,
    // Use correct Adobe XD aligned colors with dark mode adaptations
    primary: DesignSystem.colors.primary.main,        // #43988E - Adobe XD Teal (same in dark)
    secondary: DesignSystem.colors.secondary.main,    // #10B981 - Wellness Green
    tertiary: DesignSystem.colors.accent.main,        // #F59E0B - Accent Orange
    surface: DesignSystem.colors.neutral[800],        // Dark surface
    background: DesignSystem.colors.neutral[900],     // Dark background
    error: DesignSystem.colors.semantic.error,        // Semantic error red
    onPrimary: DesignSystem.colors.neutral.white,     // White text on primary
    onSurface: DesignSystem.colors.neutral[100],      // Light text on dark surface
    onBackground: DesignSystem.colors.neutral[50],    // Light text on dark background
    outline: DesignSystem.colors.neutral[600],        // Border color for dark mode
    outlineVariant: DesignSystem.colors.neutral[700], // Light border for dark mode
  },
  roundness: DesignSystem.borderRadius.md,            // Consistent border radius
};
