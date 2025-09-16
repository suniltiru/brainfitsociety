/**
 * Theme System Index
 * 
 * Centralized theme exports for the BrainFit Society design system
 * Provides unified access to all design tokens and utilities
 */

// ===============================
// DESIGN SYSTEM CORE
// ===============================

export { 
  DesignSystem,
  Colors,
  Typography,
  Spacing
} from './DesignSystem';

// ===============================
// THEME VARIANTS
// ===============================

export { lightTheme } from './light';
export { darkTheme } from './dark';

// ===============================
// COLOR SYSTEM
// ===============================

export { 
  BrandColors,
  NeutralColors,
  SemanticColors,
  ColorTokens,
  DarkColorTokens
} from './colors';

// ===============================
// TYPOGRAPHY SYSTEM
// ===============================

export {
  FontFamilies,
  FontSizes,
  FontWeights,
  LineHeights,
  LetterSpacing,
  TypographyTokens,
  TextUtilities
} from './typography';

// ===============================
// SPACING SYSTEM
// ===============================

export {
  SpacingScale,
  SpacingTokens,
  BorderRadius,
  BorderWidth,
  Shadows,
  Dimensions,
  ZIndex,
  LayoutUtils
} from './spacing';

// ===============================
// UTILITIES & HOOKS
// ===============================

export { useAppTheme } from './useAppTheme';
export { CommonStyles } from './StyleUtilities';

// ===============================
// DEFAULT THEME PROVIDER
// ===============================

import { DesignSystem } from './DesignSystem';
import { lightTheme } from './light';
import { darkTheme } from './dark';

export const defaultTheme = {
  light: lightTheme,
  dark: darkTheme,
  current: lightTheme, // Default to light theme
  designSystem: DesignSystem
};

// ===============================
// THEME UTILITIES
// ===============================

export const ThemeUtils = {
  getCurrentTheme: () => defaultTheme.current,
  getDesignSystem: () => DesignSystem,
  createCustomTheme: (baseTheme: any, overrides: any) => ({
    ...baseTheme,
    ...overrides
  }),
  validateTheme: (theme: any) => {
    return theme.colors && theme.typography && theme.spacing;
  }
};

// ===============================
// DEFAULT EXPORT
// ===============================

export default {
  ...DesignSystem,
  themes: {
    light: lightTheme,
    dark: darkTheme
  },
  utils: ThemeUtils
};
