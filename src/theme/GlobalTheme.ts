// Enhanced Global Theme System for BrainFit Society
// Integrates with DesignSystem and provides comprehensive theming

import { DesignSystem, GradientPresets } from './DesignSystem';

// Extended color system with semantic colors
export const GlobalColors = {
  // Primary brand colors
  brand: {
    primary: DesignSystem.colors.primary.main,
    primaryLight: DesignSystem.colors.primary.light,
    primaryDark: DesignSystem.colors.primary.dark,
    secondary: DesignSystem.colors.secondary.main,
    secondaryLight: DesignSystem.colors.secondary.light,
    secondaryDark: DesignSystem.colors.secondary.dark,
  },

  // Semantic colors for UI states
  semantic: {
    success: DesignSystem.colors.semantic.success,
    warning: DesignSystem.colors.semantic.warning,
    error: DesignSystem.colors.semantic.error,
    info: DesignSystem.colors.semantic.info,
  },

  // Wellness-specific colors
  wellness: {
    excellent: DesignSystem.colors.wellness.excellent,
    good: DesignSystem.colors.wellness.good,
    fair: DesignSystem.colors.wellness.fair,
    poor: DesignSystem.colors.wellness.poor,
  },

  // Emotion colors for consistency
  emotions: DesignSystem.colors.emotions,

  // Neutral colors for layout
  neutral: DesignSystem.colors.neutral,

  // Background variations
  backgrounds: {
    primary: DesignSystem.colors.neutral.white,
    secondary: DesignSystem.colors.neutral.gray50,
    tertiary: DesignSystem.colors.neutral.gray100,
    overlay: 'rgba(0, 0, 0, 0.5)',
    modalOverlay: 'rgba(0, 0, 0, 0.3)',
  },

  // Text color variations
  text: {
    primary: DesignSystem.colors.neutral.gray900,
    secondary: DesignSystem.colors.neutral.gray700,
    tertiary: DesignSystem.colors.neutral.gray500,
    disabled: DesignSystem.colors.neutral.gray400,
    inverse: DesignSystem.colors.neutral.white,
    accent: DesignSystem.colors.primary.main,
  },

  // Border colors
  borders: {
    light: DesignSystem.colors.neutral.gray200,
    medium: DesignSystem.colors.neutral.gray300,
    dark: DesignSystem.colors.neutral.gray400,
    accent: DesignSystem.colors.primary.main,
  },
};

// Enhanced Typography System
export const GlobalTypography = {
  // Font families
  fonts: {
    regular: 'System',
    medium: 'System',
    light: 'System',
    bold: 'System',
    heading: 'System',
  },

  // Typography scales
  ...DesignSystem.typography,

  // Special text styles
  textStyles: {
    // Headers
    pageTitle: {
      ...DesignSystem.typography.h1,
      color: GlobalColors.text.primary,
      fontWeight: '700' as const,
    },
    sectionTitle: {
      ...DesignSystem.typography.h3,
      color: GlobalColors.text.primary,
      fontWeight: '600' as const,
    },
    cardTitle: {
      ...DesignSystem.typography.h5,
      color: GlobalColors.text.primary,
      fontWeight: '600' as const,
    },

    // Body text
    bodyPrimary: {
      ...DesignSystem.typography.body1,
      color: GlobalColors.text.primary,
    },
    bodySecondary: {
      ...DesignSystem.typography.body2,
      color: GlobalColors.text.secondary,
    },

    // Special styles
    caption: {
      ...DesignSystem.typography.caption,
      color: GlobalColors.text.tertiary,
    },
    link: {
      ...DesignSystem.typography.body1,
      color: GlobalColors.brand.primary,
      textDecorationLine: 'underline' as const,
    },
    buttonText: {
      ...DesignSystem.typography.button,
      color: GlobalColors.text.inverse,
    },
  },
};

// Spacing and Layout System
export const GlobalLayout = {
  spacing: DesignSystem.spacing,
  borderRadius: DesignSystem.borderRadius,
  shadows: DesignSystem.shadows,

  // Screen padding
  screenPadding: {
    horizontal: DesignSystem.spacing.md,
    vertical: DesignSystem.spacing.lg,
  },

  // Component spacing
  componentSpacing: {
    xs: DesignSystem.spacing.xs,
    sm: DesignSystem.spacing.sm,
    md: DesignSystem.spacing.md,
    lg: DesignSystem.spacing.lg,
    xl: DesignSystem.spacing.xl,
  },

  // Container widths
  containers: {
    mobile: '100%',
    tablet: 768,
    desktop: 1024,
  },
};

// Enhanced Theme Definitions
export const EnhancedMeditationTheme = {
  dark: false,
  colors: {
    // React Native Paper compatibility
    primary: GlobalColors.brand.primary,
    accent: GlobalColors.brand.secondary,
    background: GlobalColors.backgrounds.primary,
    surface: GlobalColors.backgrounds.secondary,
    text: GlobalColors.text.primary,
    error: GlobalColors.semantic.error,
    success: GlobalColors.semantic.success,
    warning: GlobalColors.semantic.warning,
    info: GlobalColors.semantic.info,
    disabled: GlobalColors.text.disabled,
    placeholder: GlobalColors.text.tertiary,
    backdrop: GlobalColors.backgrounds.overlay,
    onSurface: GlobalColors.text.primary,
    notification: GlobalColors.brand.primary,

    // Extended colors (spread to avoid conflicts)
    brand: GlobalColors.brand,
    semantic: GlobalColors.semantic,
    wellness: GlobalColors.wellness,
    emotions: GlobalColors.emotions,
    neutral: GlobalColors.neutral,
    backgrounds: GlobalColors.backgrounds,
    textColors: GlobalColors.text,
    borders: GlobalColors.borders,
  },
  fonts: GlobalTypography.fonts,
  typography: GlobalTypography,
  layout: GlobalLayout,
  roundness: DesignSystem.borderRadius.md,
  
  // Gradient presets
  gradients: GradientPresets,
  
  // Animation durations
  animation: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
};

export const EnhancedHealthcareTheme = {
  ...EnhancedMeditationTheme,
  colors: {
    ...EnhancedMeditationTheme.colors,
    primary: '#3AB4A6', // Teal primary
    accent: '#F7B801', // Gold accent
    // Override specific colors for healthcare theme
    brand: {
      primary: '#3AB4A6',
      primaryLight: '#4DD0C7',
      primaryDark: '#2A8D82',
      secondary: '#F7B801',
      secondaryLight: '#FFC107',
      secondaryDark: '#F57C00',
    },
  },
};

// Theme types
export type EnhancedAppTheme = typeof EnhancedMeditationTheme;

// Theme registry
export const enhancedThemes = {
  meditation: EnhancedMeditationTheme,
  healthcare: EnhancedHealthcareTheme,
};

// Theme utilities
export const getThemeColor = (theme: EnhancedAppTheme, colorPath: string) => {
  const paths = colorPath.split('.');
  let color: any = theme.colors;
  
  for (const path of paths) {
    color = color[path];
    if (!color) break;
  }
  
  return color || theme.colors.primary;
};

export const getThemeSpacing = (theme: EnhancedAppTheme, spacing: keyof typeof DesignSystem.spacing) => {
  return theme.layout.spacing[spacing];
};

export const getThemeTypography = (theme: EnhancedAppTheme, style: keyof typeof GlobalTypography.textStyles) => {
  return theme.typography.textStyles[style];
};

export default {
  GlobalColors,
  GlobalTypography,
  GlobalLayout,
  enhancedThemes,
  getThemeColor,
  getThemeSpacing,
  getThemeTypography,
};
