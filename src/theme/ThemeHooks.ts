// Theme utility hooks for convenient access to theme values
import { useThemeMode } from '../app/ThemeContext';
import { EnhancedAppTheme } from './GlobalTheme';

// Main theme hook
export const useEnhancedTheme = () => {
  const { enhancedTheme } = useThemeMode();
  return enhancedTheme;
};

// Color utility hooks
export const useThemeColors = () => {
  const theme = useEnhancedTheme();
  return theme.colors;
};

export const useThemeTextColors = () => {
  const theme = useEnhancedTheme();
  return theme.colors.textColors;
};

export const useThemeBrandColors = () => {
  const theme = useEnhancedTheme();
  return theme.colors.brand;
};

export const useThemeSemanticColors = () => {
  const theme = useEnhancedTheme();
  return theme.colors.semantic;
};

export const useThemeWellnessColors = () => {
  const theme = useEnhancedTheme();
  return theme.colors.wellness;
};

export const useThemeEmotionColors = () => {
  const theme = useEnhancedTheme();
  return theme.colors.emotions;
};

// Typography utility hooks
export const useThemeTypography = () => {
  const theme = useEnhancedTheme();
  return theme.typography;
};

export const useThemeTextStyles = () => {
  const theme = useEnhancedTheme();
  return theme.typography.textStyles;
};

// Layout utility hooks
export const useThemeLayout = () => {
  const theme = useEnhancedTheme();
  return theme.layout;
};

export const useThemeSpacing = () => {
  const theme = useEnhancedTheme();
  return theme.layout.spacing;
};

export const useThemeBorderRadius = () => {
  const theme = useEnhancedTheme();
  return theme.layout.borderRadius;
};

export const useThemeShadows = () => {
  const theme = useEnhancedTheme();
  return theme.layout.shadows;
};

// Gradient utility hooks
export const useThemeGradients = () => {
  const theme = useEnhancedTheme();
  return theme.gradients;
};

// Animation utility hooks
export const useThemeAnimation = () => {
  const theme = useEnhancedTheme();
  return theme.animation;
};

// Utility functions for getting specific theme values
export const useThemeValue = () => {
  const theme = useEnhancedTheme();
  
  return {
    // Get color by path (e.g., 'brand.primary', 'semantic.success')
    getColor: (colorPath: string) => {
      const paths = colorPath.split('.');
      let color: any = theme.colors;
      
      for (const path of paths) {
        color = color[path];
        if (!color) break;
      }
      
      return color || theme.colors.primary;
    },

    // Get spacing value
    getSpacing: (spacing: keyof typeof theme.layout.spacing) => {
      return theme.layout.spacing[spacing];
    },

    // Get typography style
    getTextStyle: (style: keyof typeof theme.typography.textStyles) => {
      return theme.typography.textStyles[style];
    },

    // Get gradient colors
    getGradient: (gradient: keyof typeof theme.gradients): [string, string] => {
      const gradientColors = theme.gradients[gradient];
      return [gradientColors[0], gradientColors[1]];
    },

    // Get shadow style
    getShadow: (shadow: keyof typeof theme.layout.shadows) => {
      return theme.layout.shadows[shadow];
    },

    // Get border radius
    getBorderRadius: (radius: keyof typeof theme.layout.borderRadius) => {
      return theme.layout.borderRadius[radius];
    },
  };
};

// Style helper functions
export const createThemedStyles = (styleFunction: (theme: EnhancedAppTheme) => any) => {
  return () => {
    const theme = useEnhancedTheme();
    return styleFunction(theme);
  };
};

// Common style patterns
export const useCommonStyles = () => {
  const theme = useEnhancedTheme();
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const borderRadius = useThemeBorderRadius();
  const shadows = useThemeShadows();

  return {
    // Card styles
    card: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      ...shadows.md,
    },

    // Container styles
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.md,
    },

    // Button styles
    primaryButton: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      padding: spacing.md,
      ...shadows.sm,
    },

    // Text styles
    headingText: {
      ...theme.typography.textStyles.pageTitle,
      marginBottom: spacing.md,
    },

    bodyText: {
      ...theme.typography.textStyles.bodyPrimary,
      marginBottom: spacing.sm,
    },

    // Input styles
    input: {
      borderRadius: borderRadius.md,
      borderWidth: 1,
      borderColor: colors.borders.light,
      padding: spacing.md,
      backgroundColor: colors.surface,
    },

    // Center content
    centerContent: {
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
    },

    // Row layout
    row: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
    },

    // Column layout
    column: {
      flexDirection: 'column' as const,
    },
  };
};

export default {
  useEnhancedTheme,
  useThemeColors,
  useThemeTextColors,
  useThemeBrandColors,
  useThemeSemanticColors,
  useThemeWellnessColors,
  useThemeEmotionColors,
  useThemeTypography,
  useThemeTextStyles,
  useThemeLayout,
  useThemeSpacing,
  useThemeBorderRadius,
  useThemeShadows,
  useThemeGradients,
  useThemeAnimation,
  useThemeValue,
  createThemedStyles,
  useCommonStyles,
};
