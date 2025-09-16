/**
 * Enterprise Design System - Typography
 * 
 * Professional typography system with semantic scales,
 * accessibility compliance, and consistent spacing.
 */

import { Platform } from 'react-native';

// Font Families - Professional & Accessible
export const FontFamilies = {
  // Primary Font - Inter (Modern, Readable)
  primary: Platform.select({
    ios: 'Inter',
    android: 'Inter',
    default: 'Inter'
  }),
  
  // System Fonts as Fallback
  system: Platform.select({
    ios: 'System',
    android: 'System',
    default: 'System'
  }),
  
  // Monospace for Code/Data
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'monospace'
  })
} as const;

// Font Weights - Professional Scale
export const FontWeights = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  heavy: '800' as const
} as const;

// Font Sizes - Modular Scale (1.25 ratio)
export const FontSizes = {
  xs: 12,      // Caption, labels
  sm: 14,      // Body small, secondary text
  base: 16,    // Body text, default
  lg: 18,      // Body large, emphasis
  xl: 20,      // Small headings
  '2xl': 24,   // Medium headings
  '3xl': 30,   // Large headings
  '4xl': 36,   // XL headings
  '5xl': 48,   // XXL headings
  '6xl': 60,   // Display headings
  '7xl': 72,   // Hero headings
  '8xl': 96,   // Giant display
  '9xl': 128   // Massive display
} as const;

// Line Heights - Optimized for Readability
export const LineHeights = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2
} as const;

// Letter Spacing - Subtle Adjustments
export const LetterSpacing = {
  tighter: -0.5,
  tight: -0.25,
  normal: 0,
  wide: 0.25,
  wider: 0.5,
  widest: 1
} as const;

// Typography Tokens - Semantic Text Styles
export const TypographyTokens = {
  // Display Styles - Hero Sections
  displayLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['7xl'],
    fontWeight: FontWeights.bold,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.tight
  },
  
  displayMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['6xl'],
    fontWeight: FontWeights.bold,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.tight
  },
  
  displaySmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['5xl'],
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.normal
  },
  
  // Headline Styles - Page/Section Titles
  headlineLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['4xl'],
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.normal
  },
  
  headlineMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['3xl'],
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.snug,
    letterSpacing: LetterSpacing.normal
  },
  
  headlineSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['2xl'],
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.snug,
    letterSpacing: LetterSpacing.normal
  },
  
  // Title Styles - Component Titles
  titleLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.snug,
    letterSpacing: LetterSpacing.normal
  },
  
  titleMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  titleSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.base,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  // Body Styles - Content Text
  bodyLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.relaxed,
    letterSpacing: LetterSpacing.normal
  },
  
  bodyMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.base,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  bodySmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  // Label Styles - Form Labels, Buttons
  labelLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.base,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.wide
  },
  
  labelMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.wide
  },
  
  labelSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.wider
  },
  
  // Caption Styles - Helper Text, Metadata
  captionLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  captionMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  // Button Styles - Interactive Elements
  buttonLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.none,
    letterSpacing: LetterSpacing.wide
  },
  
  buttonMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.none,
    letterSpacing: LetterSpacing.wide
  },
  
  buttonSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.none,
    letterSpacing: LetterSpacing.wide
  },
  
  // Input Styles - Form Fields
  input: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.base,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  inputLabel: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  inputHelper: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  },
  
  // Code/Monospace Styles
  code: {
    fontFamily: FontFamilies.mono,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.regular,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal
  }
} as const;

// Text Utilities - Common Text Modifications
export const TextUtilities = {
  // Text Transformations
  uppercase: {
    textTransform: 'uppercase' as const
  },
  
  lowercase: {
    textTransform: 'lowercase' as const
  },
  
  capitalize: {
    textTransform: 'capitalize' as const
  },
  
  // Text Decorations
  underline: {
    textDecorationLine: 'underline' as const
  },
  
  lineThrough: {
    textDecorationLine: 'line-through' as const
  },
  
  // Text Alignment
  textLeft: {
    textAlign: 'left' as const
  },
  
  textCenter: {
    textAlign: 'center' as const
  },
  
  textRight: {
    textAlign: 'right' as const
  },
  
  textJustify: {
    textAlign: 'justify' as const
  }
} as const;

export default TypographyTokens;
