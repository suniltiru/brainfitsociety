// Enhanced Design System - Based on 67 Design Assets
import { MD3LightTheme } from 'react-native-paper';

// Color Palette extracted from designs
export const Colors = {
  // Primary Brand Colors
  primary: {
    main: '#6B46C1',      // Purple primary
    light: '#8B5CF6',     // Lighter purple
    dark: '#553C9A',      // Darker purple
    50: '#F5F3FF',        // Very light purple background
    100: '#EDE9FE',       // Light purple background
    200: '#DDD6FE',       // Medium light purple
    500: '#6B46C1',       // Main purple
    600: '#553C9A',       // Dark purple
    700: '#4C1D95',       // Very dark purple
  },

  // Secondary Colors
  secondary: {
    main: '#10B981',      // Green for wellness/success
    light: '#34D399',     // Light green
    dark: '#059669',      // Dark green
    50: '#ECFDF5',        // Very light green
    100: '#D1FAE5',       // Light green background
    500: '#10B981',       // Main green
    600: '#059669',       // Dark green
  },

  // Tertiary Colors
  tertiary: {
    main: '#F59E0B',      // Orange/amber for warnings
    light: '#FCD34D',     // Light orange
    dark: '#D97706',      // Dark orange
    50: '#FFFBEB',        // Very light orange
    100: '#FEF3C7',       // Light orange background
    500: '#F59E0B',       // Main orange
  },

  // Neutral Colors
  neutral: {
    white: '#FFFFFF',
    50: '#F8FAFC',        // Very light gray background
    100: '#F1F5F9',       // Light gray background
    200: '#E2E8F0',       // Light gray borders
    300: '#CBD5E1',       // Medium light gray
    400: '#94A3B8',       // Medium gray
    500: '#64748B',       // Default gray text
    600: '#475569',       // Dark gray text
    700: '#334155',       // Very dark gray
    800: '#1E293B',       // Almost black
    900: '#0F172A',       // Pure black text
  },

  // Semantic Colors
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },

  // Gradient Definitions (from designs)
  gradients: {
    primary: ['#6B46C1', '#8B5CF6'],
    secondary: ['#10B981', '#34D399'],
    tertiary: ['#F59E0B', '#FCD34D'],
    wellness: ['#10B981', '#059669'],
    sunset: ['#F59E0B', '#EF4444'],
    ocean: ['#3B82F6', '#6B46C1'],
  },
};

// Typography Scale (extracted from designs)
export const Typography = {
  // Headings
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
    letterSpacing: -0.25,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: 0,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  h6: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
    letterSpacing: 0,
  },

  // Body Text
  body1: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  body2: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },

  // Labels and Captions
  label: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.4,
  },
  overline: {
    fontSize: 10,
    fontWeight: '600' as const,
    lineHeight: 16,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },

  // Button Text
  button: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
    textTransform: 'none' as const,
  },
};

// Spacing Scale (8pt grid system from designs)
export const Spacing = {
  xs: 4,    // 4px
  sm: 8,    // 8px
  md: 16,   // 16px
  lg: 24,   // 24px
  xl: 32,   // 32px
  xxl: 48,  // 48px
  xxxl: 64, // 64px
};

// Border Radius (from design components)
export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

// Shadows (elevation system)
export const Shadows = {
  none: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  xl: {
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Component Variants (from design patterns)
export const Components = {
  // Button variants
  buttons: {
    primary: {
      backgroundColor: Colors.primary.main,
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      ...Shadows.sm,
    },
    secondary: {
      backgroundColor: Colors.secondary.main,
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      ...Shadows.sm,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: Colors.primary.main,
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
    },
  },

  // Card variants
  cards: {
    default: {
      backgroundColor: Colors.neutral.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      ...Shadows.md,
    },
    elevated: {
      backgroundColor: Colors.neutral.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      ...Shadows.lg,
    },
    flat: {
      backgroundColor: Colors.neutral.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      borderWidth: 1,
      borderColor: Colors.neutral[200],
    },
  },

  // Input variants
  inputs: {
    default: {
      borderRadius: BorderRadius.md,
      borderWidth: 1,
      borderColor: Colors.neutral[300],
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      backgroundColor: Colors.neutral.white,
    },
    focused: {
      borderColor: Colors.primary.main,
      ...Shadows.sm,
    },
    error: {
      borderColor: Colors.semantic.error,
    },
  },
};

// Enhanced Theme for React Native Paper
export const EnhancedTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.primary.main,
    secondary: Colors.secondary.main,
    tertiary: Colors.tertiary.main,
    surface: Colors.neutral.white,
    surfaceVariant: Colors.neutral[50],
    background: Colors.neutral[50],
    error: Colors.semantic.error,
    errorContainer: Colors.semantic.error + '15',
    onPrimary: Colors.neutral.white,
    onSecondary: Colors.neutral.white,
    onSurface: Colors.neutral[800],
    onSurfaceVariant: Colors.neutral[600],
    onBackground: Colors.neutral[900],
    outline: Colors.neutral[300],
    outlineVariant: Colors.neutral[200],
    inverseSurface: Colors.neutral[800],
    inverseOnSurface: Colors.neutral[100],
    inversePrimary: Colors.primary.light,
    shadow: Colors.neutral[900],
    scrim: Colors.neutral[900] + '80',
    backdrop: Colors.neutral[900] + '50',
  },
  roundness: BorderRadius.md,
};

// Design Tokens Export
export const DesignTokens = {
  colors: Colors,
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
  components: Components,
};

export default EnhancedTheme;
