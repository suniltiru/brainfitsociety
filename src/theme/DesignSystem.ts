/**
 * Unified Design System - Single Source of Truth for All   // Secondary Brand Colors (Teal/Green from XD)
  secondary: {
    main: '#10B981',      // Main teal/green
    light: '#34D399',     // Light green
    dark: '#059669',      // Dark green
    50: '#ECFDF5',        // Lightest green
    100: '#D1FAE5',       // Very light green
    200: '#A7F3D0',       // Light green
    300: '#6EE7B7',       // Medium light green
    400: '#34D399',       // Medium green
    500: '#10B981',       // Main green
    600: '#059669',       // Dark green
    700: '#047857',       // Very dark green
    800: '#065F46',       // Darkest green
    900: '#064E3B',       // Ultra dark green
  } as ColorPalette,

  // Tertiary Brand Colors (Additional accent)
  tertiary: {
    main: '#3B82F6',      // Blue tertiary
    light: '#60A5FA',     // Light blue
    dark: '#2563EB',      // Dark blue
    50: '#EFF6FF',        // Lightest blue
    100: '#DBEAFE',       // Very light blue
    200: '#BFDBFE',       // Light blue
    300: '#93C5FD',       // Medium light blue
    400: '#60A5FA',       // Medium blue
    500: '#3B82F6',       // Main blue
    600: '#2563EB',       // Dark blue
    700: '#1D4ED8',       // Very dark blue
    800: '#1E40AF',       // Darkest blue
    900: '#1E3A8A',       // Ultra dark blue
  } as ColorPalette, Based on 67 Design Assets and Adobe XD Specifications
 * 
 * Usage Examples:
 * - Colors: DesignSystem.colors.primary.main
 * - Typography: DesignSystem.typography.h1
 * - Spacing: DesignSystem.spacing.lg
 * - Components: DesignSystem.components.button.primary
 * - Utilities: DesignSystem.utils.hexToRgba('#000', 0.5)
 * 
 * @fileoverview Complete design system with utilities and component variants
 */

import { MD3LightTheme } from 'react-native-paper';
import { TextStyle, ViewStyle, Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Type definitions for better TypeScript support
export interface ColorPalette {
  main: string;
  light: string;
  dark: string;
  [key: string]: string;
}

export interface TypographyStyle extends Omit<TextStyle, 'fontWeight'> {
  fontSize: number;
  fontWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
  lineHeight: number;
  letterSpacing: number;
}

export interface ShadowStyle {
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
  shadowColor?: string;
}

// Core Color Palette - Based on Adobe XD and Design Assets
// Core Color Palette - Based on Adobe XD and Design Assets
export const Colors = {
  // Primary Brand Colors - Corrected Teal from Adobe XD (#43988E)
  primary: {
    main: '#43988E',      // Your specified teal color
    light: '#2DD4BF',     // Light teal variant
    dark: '#0D9488',      // Dark teal variant
    50: '#F0FDFA',        // Lightest background
    100: '#CCFBF1',       // Very light background
    200: '#99F6E4',       // Light background
    300: '#5EEAD4',       // Medium light
    400: '#2DD4BF',       // Medium
    500: '#43988E',       // Main (your color)
    600: '#0D9488',       // Dark
    700: '#0F766E',       // Very dark
    800: '#115E59',       // Darkest
    900: '#134E4A',       // Ultra dark
  } as ColorPalette,

  // Secondary Colors (Wellness Green from XD)
  secondary: {
    main: '#10B981',      // Wellness green
    light: '#34D399',     // Light green
    dark: '#059669',      // Dark green
    50: '#ECFDF5',        // Lightest green
    100: '#D1FAE5',       // Very light green
    200: '#A7F3D0',       // Light green
    300: '#6EE7B7',       // Medium light green
    400: '#34D399',       // Medium green
    500: '#10B981',       // Main green
    600: '#059669',       // Dark green
    700: '#047857',       // Very dark green
    800: '#065F46',       // Darkest green
    900: '#064E3B',       // Ultra dark green
  } as ColorPalette,

  // Accent Colors (Orange/Amber from XD)
  accent: {
    main: '#F59E0B',      // Amber accent
    light: '#FCD34D',     // Light amber
    dark: '#D97706',      // Dark amber
    50: '#FFFBEB',        // Lightest amber
    100: '#FEF3C7',       // Very light amber
    200: '#FDE68A',       // Light amber
    300: '#FCD34D',       // Medium light amber
    400: '#FBBF24',       // Medium amber
    500: '#F59E0B',       // Main amber
    600: '#D97706',       // Dark amber
    700: '#B45309',       // Very dark amber
    800: '#92400E',       // Darkest amber
    900: '#78350F',       // Ultra dark amber
  } as ColorPalette,

  // Neutral Grays (Consistent with XD)
  neutral: {
    white: '#FFFFFF',
    black: '#000000',
    50: '#F8FAFC',        // Lightest gray
    100: '#F1F5F9',       // Very light gray
    200: '#E2E8F0',       // Light gray borders
    300: '#CBD5E1',       // Medium light gray
    400: '#94A3B8',       // Medium gray
    500: '#64748B',       // Default text gray
    600: '#475569',       // Dark text gray
    700: '#334155',       // Very dark gray
    800: '#1E293B',       // Almost black
    900: '#0F172A',       // Pure black text
  },

  // Semantic Colors (Status and Feedback)
  semantic: {
    success: '#10B981',   // Green success
    warning: '#F59E0B',   // Amber warning
    error: '#EF4444',     // Red error
    info: '#3B82F6',      // Blue info
    // Additional semantic variants
    successLight: '#D1FAE5',
    warningLight: '#FEF3C7',
    errorLight: '#FEE2E2',
    infoLight: '#DBEAFE',
  },

  // Emotion-based Colors (for wellness features)
  emotions: {
    happy: '#10B981',     // Green
    excited: '#F59E0B',   // Orange
    calm: '#3B82F6',      // Blue
    anxious: '#EF4444',   // Red
    sad: '#6B7280',       // Gray
    confident: '#8B5CF6', // Purple
    stressed: '#DC2626',  // Dark red
    peaceful: '#059669',  // Dark green
  },

  // Gradient Definitions - Updated with correct teal colors
  gradients: {
    primary: ['#43988E', '#2DD4BF'] as [string, string], // Teal gradient
    secondary: ['#10B981', '#34D399'] as [string, string],
    accent: ['#F59E0B', '#FCD34D'] as [string, string],
    wellness: ['#43988E', '#0D9488'] as [string, string], // Teal wellness
    sunset: ['#F59E0B', '#EF4444'] as [string, string],
    ocean: ['#3B82F6', '#43988E'] as [string, string], // Blue to teal
    success: ['#10B981', '#34D399'] as [string, string],
    error: ['#EF4444', '#DC2626'] as [string, string],
  },
};

// Professional Font System - System fonts for performance, Inter as enhancement
import { Platform } from 'react-native';

// Font Configuration - Enterprise Performance Strategy
const FontFamilies = {
  // Primary font system - optimized for each platform
  primary: Platform.select({
    ios: 'SF Pro Text',     // iOS system font (better than Inter for performance)
    android: 'Roboto',      // Android system font
    default: 'System'       // Web fallback
  }),
  
  // Heading fonts - slightly different for better hierarchy
  heading: Platform.select({
    ios: 'SF Pro Display',  // iOS display font for headings
    android: 'Roboto',      // Android system font
    default: 'System'       // Web fallback
  }),
  
  // Monospace for code/data
  mono: Platform.select({
    ios: 'SF Mono',
    android: 'Roboto Mono',
    default: 'monospace'
  })
} as const;

// Typography Scale - Enterprise-Level Design System
export const Typography = {
  // Display Typography - Hero sections, landing pages
  displayLarge: {
    fontFamily: FontFamilies.heading,
    fontSize: 72,
    fontWeight: '700' as const,
    lineHeight: 80,
    letterSpacing: -0.5,
  } as TypographyStyle,
  displayMedium: {
    fontFamily: FontFamilies.heading,
    fontSize: 60,
    fontWeight: '700' as const,
    lineHeight: 68,
    letterSpacing: -0.25,
  } as TypographyStyle,
  displaySmall: {
    fontFamily: FontFamilies.heading,
    fontSize: 48,
    fontWeight: '600' as const,
    lineHeight: 56,
    letterSpacing: 0,
  } as TypographyStyle,

  // Headline Typography - Page and section titles
  headlineLarge: {
    fontFamily: FontFamilies.heading,
    fontSize: 36,
    fontWeight: '600' as const,
    lineHeight: 44,
    letterSpacing: 0,
  } as TypographyStyle,
  headlineMedium: {
    fontFamily: FontFamilies.heading,
    fontSize: 30,
    fontWeight: '600' as const,
    lineHeight: 38,
    letterSpacing: 0,
  } as TypographyStyle,
  headlineSmall: {
    fontFamily: FontFamilies.heading,
    fontSize: 24,
    fontWeight: '500' as const,
    lineHeight: 32,
    letterSpacing: 0,
  } as TypographyStyle,

  // Traditional Heading Scale - h1 to h6 (maintained for compatibility)
  h1: {
    fontFamily: FontFamilies.heading,
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
  } as TypographyStyle,
  h2: {
    fontFamily: FontFamilies.heading,
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
    letterSpacing: -0.25,
  } as TypographyStyle,
  h3: {
    fontFamily: FontFamilies.heading,
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: 0,
  } as TypographyStyle,
  h4: {
    fontFamily: FontFamilies.heading,
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0,
  } as TypographyStyle,
  h5: {
    fontFamily: FontFamilies.heading,
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0,
  } as TypographyStyle,
  h6: {
    fontFamily: FontFamilies.heading,
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
    letterSpacing: 0,
  } as TypographyStyle,

  // Title Typography - Component and section titles
  titleLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: 20,
    fontWeight: '500' as const,
    lineHeight: 28,
    letterSpacing: 0,
  } as TypographyStyle,
  titleMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: 18,
    fontWeight: '500' as const,
    lineHeight: 24,
    letterSpacing: 0,
  } as TypographyStyle,
  titleSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 22,
    letterSpacing: 0,
  } as TypographyStyle,

  // Body Typography - Content text
  bodyLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: 18,
    fontWeight: '400' as const,
    lineHeight: 28,
    letterSpacing: 0,
  } as TypographyStyle,
  bodyMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  } as TypographyStyle,
  bodySmall: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  } as TypographyStyle,
  
  // Legacy body styles (maintained for compatibility)
  body1: {
    fontFamily: FontFamilies.primary,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  } as TypographyStyle,
  body2: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  } as TypographyStyle,
  body3: {
    fontFamily: FontFamilies.primary,
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 18,
    letterSpacing: 0.25,
  } as TypographyStyle,

  // Label Typography - Form labels and UI elements
  labelLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 22,
    letterSpacing: 0.15,
  } as TypographyStyle,
  labelMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  } as TypographyStyle,
  labelSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 18,
    letterSpacing: 0.5,
  } as TypographyStyle,
  
  // Legacy label (maintained for compatibility)
  label: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  } as TypographyStyle,

  // Caption Typography - Helper text, metadata
  captionLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
  } as TypographyStyle,
  captionMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.4,
  } as TypographyStyle,
  
  // Legacy caption (maintained for compatibility)
  caption: {
    fontFamily: FontFamilies.primary,
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.4,
  } as TypographyStyle,

  // Button Typography - Interactive elements
  buttonLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
  } as TypographyStyle,
  buttonMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
  } as TypographyStyle,
  buttonSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 18,
    letterSpacing: 0.25,
  } as TypographyStyle,
  
  // Legacy button (maintained for compatibility)
  button: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
  } as TypographyStyle,

  // Special Purpose Typography
  overline: {
    fontFamily: FontFamilies.primary,
    fontSize: 10,
    fontWeight: '600' as const,
    lineHeight: 16,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  } as TypographyStyle,
  link: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0,
    textDecorationLine: 'underline' as const,
  } as TypographyStyle,
  
  // Input Typography - Form fields
  input: {
    fontFamily: FontFamilies.primary,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 22,
    letterSpacing: 0,
  } as TypographyStyle,
  inputLabel: {
    fontFamily: FontFamilies.primary,
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  } as TypographyStyle,
  inputHelper: {
    fontFamily: FontFamilies.primary,
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.4,
  } as TypographyStyle,
  
  // Code Typography - Monospace text
  code: {
    fontFamily: FontFamilies.mono,
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  } as TypographyStyle,
};

// Responsive Spacing Scale (8pt grid system with responsive breakpoints)
export const Spacing = {
  // Base spacing units
  xs: 4,     // 4px
  sm: 8,     // 8px
  md: 16,    // 16px
  lg: 24,    // 24px
  xl: 32,    // 32px
  xxl: 48,   // 48px
  xxxl: 64,  // 64px
  
  // Component-specific spacing
  component: {
    // Button spacing
    buttonPaddingHorizontal: 24,
    buttonPaddingVertical: 12,
    
    // Card spacing
    cardPadding: 20,
    cardMargin: 16,
    
    // Input spacing
    inputPaddingHorizontal: 16,
    inputPaddingVertical: 12,
    
    // Screen spacing
    screenPaddingHorizontal: 20,
    screenPaddingVertical: 16,
    
    // Section spacing
    sectionGap: 32,
    itemGap: 16,
  },
  
  // Responsive spacing utilities
  responsive: {
    small: screenWidth < 375 ? 12 : 16,
    medium: screenWidth < 375 ? 16 : 20,
    large: screenWidth < 375 ? 20 : 24,
  },
};

// Border Radius System (consistent with XD designs)
export const BorderRadius = {
  none: 0,
  xs: 4,     // Small elements
  sm: 8,     // Chips, small buttons
  md: 12,    // Cards, inputs
  lg: 16,    // Large cards
  xl: 20,    // Modal corners
  xxl: 24,   // Extra large elements
  full: 9999, // Circular elements
  
  // Component-specific radius
  button: 12,
  card: 16,
  input: 8,
  modal: 20,
  chip: 20,
  avatar: 9999,
};

// Enhanced Shadow System (elevation-based with color variations)
export const Shadows = {
  none: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    shadowColor: Colors.neutral[900],
  } as ShadowStyle,
  
  xs: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    shadowColor: Colors.neutral[900],
  } as ShadowStyle,
  
  sm: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    shadowColor: Colors.neutral[900],
  } as ShadowStyle,
  
  md: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    shadowColor: Colors.neutral[900],
  } as ShadowStyle,
  
  lg: {
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    shadowColor: Colors.neutral[900],
  } as ShadowStyle,
  
  xl: {
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
    shadowColor: Colors.neutral[900],
  } as ShadowStyle,
  
  // Colored shadows for specific use cases
  primary: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    shadowColor: Colors.primary.main,
  } as ShadowStyle,
  
  success: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    shadowColor: Colors.semantic.success,
  } as ShadowStyle,
};

// Comprehensive Component Styles (based on XD specifications)
export const Components = {
  // Button Variants
  button: {
    // Primary button (main CTA)
    primary: {
      backgroundColor: Colors.primary.main,
      borderRadius: BorderRadius.button,
      paddingVertical: Spacing.component.buttonPaddingVertical,
      paddingHorizontal: Spacing.component.buttonPaddingHorizontal,
      minHeight: 48,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      ...Shadows.sm,
    } as ViewStyle,
    
    // Secondary button (secondary actions)
    secondary: {
      backgroundColor: Colors.secondary.main,
      borderRadius: BorderRadius.button,
      paddingVertical: Spacing.component.buttonPaddingVertical,
      paddingHorizontal: Spacing.component.buttonPaddingHorizontal,
      minHeight: 48,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      ...Shadows.sm,
    } as ViewStyle,
    
    // Accent button (special actions)
    accent: {
      backgroundColor: Colors.accent.main,
      borderRadius: BorderRadius.button,
      paddingVertical: Spacing.component.buttonPaddingVertical,
      paddingHorizontal: Spacing.component.buttonPaddingHorizontal,
      minHeight: 48,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      ...Shadows.sm,
    } as ViewStyle,
    
    // Outline button (secondary actions)
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: Colors.primary.main,
      borderRadius: BorderRadius.button,
      paddingVertical: Spacing.component.buttonPaddingVertical,
      paddingHorizontal: Spacing.component.buttonPaddingHorizontal,
      minHeight: 48,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
    } as ViewStyle,
    
    // Ghost button (minimal styling)
    ghost: {
      backgroundColor: 'transparent',
      borderRadius: BorderRadius.button,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      minHeight: 40,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
    } as ViewStyle,
    
    // Small button variant
    small: {
      backgroundColor: Colors.primary.main,
      borderRadius: BorderRadius.sm,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      minHeight: 36,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      ...Shadows.xs,
    } as ViewStyle,
  },

  // Card Variants
  card: {
    // Default card
    default: {
      backgroundColor: Colors.neutral.white,
      borderRadius: BorderRadius.card,
      padding: Spacing.component.cardPadding,
      margin: Spacing.component.cardMargin,
      ...Shadows.md,
    } as ViewStyle,
    
    // Elevated card (more prominent)
    elevated: {
      backgroundColor: Colors.neutral.white,
      borderRadius: BorderRadius.card,
      padding: Spacing.component.cardPadding,
      margin: Spacing.component.cardMargin,
      ...Shadows.lg,
    } as ViewStyle,
    
    // Flat card (minimal shadow)
    flat: {
      backgroundColor: Colors.neutral.white,
      borderRadius: BorderRadius.card,
      padding: Spacing.component.cardPadding,
      margin: Spacing.component.cardMargin,
      borderWidth: 1,
      borderColor: Colors.neutral[200],
      ...Shadows.xs,
    } as ViewStyle,
    
    // Interactive card (for touchable cards)
    interactive: {
      backgroundColor: Colors.neutral.white,
      borderRadius: BorderRadius.card,
      padding: Spacing.component.cardPadding,
      margin: Spacing.component.cardMargin,
      ...Shadows.md,
    } as ViewStyle,
  },

  // Input Variants
  input: {
    // Default input
    default: {
      borderRadius: BorderRadius.input,
      borderWidth: 1,
      borderColor: Colors.neutral[300],
      paddingVertical: Spacing.component.inputPaddingVertical,
      paddingHorizontal: Spacing.component.inputPaddingHorizontal,
      backgroundColor: Colors.neutral.white,
      minHeight: 48,
      fontSize: 16,
      color: Colors.neutral[900],
    } as ViewStyle & TextStyle,
    
    // Focused input state
    focused: {
      borderColor: Colors.primary.main,
      borderWidth: 2,
      ...Shadows.sm,
    } as ViewStyle,
    
    // Error input state
    error: {
      borderColor: Colors.semantic.error,
      borderWidth: 2,
    } as ViewStyle,
    
    // Success input state
    success: {
      borderColor: Colors.semantic.success,
      borderWidth: 2,
    } as ViewStyle,
  },

  // Header Variants
  header: {
    // App header
    app: {
      backgroundColor: Colors.primary.main,
      paddingHorizontal: Spacing.component.screenPaddingHorizontal,
      paddingVertical: Spacing.md,
      borderBottomLeftRadius: BorderRadius.lg,
      borderBottomRightRadius: BorderRadius.lg,
      ...Shadows.md,
    } as ViewStyle,
    
    // Screen header
    screen: {
      backgroundColor: Colors.neutral.white,
      paddingHorizontal: Spacing.component.screenPaddingHorizontal,
      paddingVertical: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: Colors.neutral[200],
    } as ViewStyle,
  },

  // Modal Variants
  modal: {
    // Default modal
    default: {
      backgroundColor: Colors.neutral.white,
      borderTopLeftRadius: BorderRadius.modal,
      borderTopRightRadius: BorderRadius.modal,
      padding: Spacing.lg,
      ...Shadows.xl,
    } as ViewStyle,
    
    // Full screen modal
    fullScreen: {
      backgroundColor: Colors.neutral.white,
      flex: 1,
      padding: Spacing.lg,
    } as ViewStyle,
  },
};

// Design System Utilities
export const Utils = {
  // Color manipulation utilities
  hexToRgba: (hex: string, alpha: number): string => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  },

  // Responsive utilities
  responsive: {
    // Get responsive spacing based on screen size
    getSpacing: (size: 'small' | 'medium' | 'large'): number => {
      return Spacing.responsive[size];
    },
    
    // Check if screen is small
    isSmallScreen: (): boolean => screenWidth < 375,
    
    // Get responsive font size
    getFontSize: (baseSize: number, scale: number = 0.85): number => {
      return screenWidth < 375 ? baseSize * scale : baseSize;
    },
  },

  // Animation utilities
  animation: {
    // Standard timing functions
    timing: {
      fast: 200,
      normal: 300,
      slow: 500,
    },
    
    // Easing functions
    easing: {
      easeInOut: 'ease-in-out',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      linear: 'linear',
    },
  },

  // Layout utilities
  layout: {
    // Screen dimensions
    screen: {
      width: screenWidth,
      height: screenHeight,
    },
    
    // Safe area calculations (basic)
    safeArea: {
      top: 44, // Estimated status bar height
      bottom: 34, // Estimated home indicator height
    },
    
    // Common layout patterns
    centerContainer: {
      flex: 1,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
    },
    
    fullWidth: {
      width: '100%',
    },
    
    absoluteFill: {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
  },

  // Accessibility utilities
  accessibility: {
    // Minimum touch target size
    minTouchTarget: 44,
    
    // High contrast colors
    highContrast: {
      text: Colors.neutral.black,
      background: Colors.neutral.white,
      border: Colors.neutral[700],
    },
    
    // Screen reader helpers
    screenReader: {
      only: {
        position: 'absolute' as const,
        left: -10000,
        top: 'auto',
        width: 1,
        height: 1,
        overflow: 'hidden' as const,
      },
    },
  },
};

// Enhanced Theme for React Native Paper
export const Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.primary.main,
    secondary: Colors.secondary.main,
    tertiary: Colors.accent.main, // Using accent instead of tertiary
    surface: Colors.neutral.white,
    surfaceVariant: Colors.neutral[50],
    background: Colors.neutral[50],
    error: Colors.semantic.error,
    errorContainer: Utils.hexToRgba(Colors.semantic.error, 0.15),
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
    scrim: Utils.hexToRgba(Colors.neutral[900], 0.8),
    backdrop: Utils.hexToRgba(Colors.neutral[900], 0.5),
  },
  roundness: BorderRadius.md,
};

// Unified Design System Export - Single Source of Truth
export const DesignSystem = {
  // Core design tokens
  colors: Colors,
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
  
  // Component styles
  components: Components,
  
  // Utilities and helpers
  utils: Utils,
  
  // Theme for React Native Paper
  theme: Theme,
  
  // Quick access to common values
  common: {
    // Most used colors
    primaryColor: Colors.primary.main,
    secondaryColor: Colors.secondary.main,
    accentColor: Colors.accent.main,
    backgroundColor: Colors.neutral[50],
    textColor: Colors.neutral[900],
    errorColor: Colors.semantic.error,
    successColor: Colors.semantic.success,
    
    // Most used spacing
    baseSpacing: Spacing.md,
    smallSpacing: Spacing.sm,
    largeSpacing: Spacing.lg,
    
    // Most used radius
    defaultRadius: BorderRadius.md,
    buttonRadius: BorderRadius.button,
    cardRadius: BorderRadius.card,
    
    // Most used shadows
    cardShadow: Shadows.md,
    buttonShadow: Shadows.sm,
  },
};

// Gradient Presets for easy access (legacy support)
export const GradientPresets = {
  primary: Colors.gradients.primary,
  secondary: Colors.gradients.secondary,
  accent: Colors.gradients.accent,
  wellness: Colors.gradients.wellness,
  success: Colors.gradients.success,
  error: Colors.gradients.error,
  sunset: Colors.gradients.sunset,
  ocean: Colors.gradients.ocean,
  // Additional gradients used by components
  calm: ['#3B82F6', '#6B46C1'] as [string, string],
  energetic: ['#F59E0B', '#EF4444'] as [string, string],
  emotional: ['#8B5CF6', '#EC4899'] as [string, string],
  info: ['#3B82F6', '#1D4ED8'] as [string, string],
};

// Legacy exports for backward compatibility (removed duplicate exports)
// All tokens are now available through DesignSystem object

// Default export
export default DesignSystem;
