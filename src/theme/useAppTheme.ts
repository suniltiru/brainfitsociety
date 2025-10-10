/**
 * Unified Theme System - Single Source of Truth
 * 
 * This is the ONLY theme system the app should use.
 * Based on DesignSystem.ts with React Native Paper integration.
 * 
 * Usage:
 * ```typescript
 * import { useAppTheme } from './theme/useAppTheme';
 * const { colors, spacing, typography, isDark, toggleTheme } = useAppTheme();
 * ```
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useTheme as usePaperTheme } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { DesignSystem } from './DesignSystem';

// Theme types
export type ThemeMode = 'light' | 'dark' | 'auto';
export type BrandTheme = 'meditation' | 'healthcare';

// Storage keys
const THEME_MODE_KEY = '@brainfitsociety/theme_mode';
const BRAND_THEME_KEY = '@brainfitsociety/brand_theme';

// Unified theme interface - simple and clean
export interface AppThemeData {
  // Core theme data
  mode: ThemeMode;
  brand: BrandTheme;
  isDark: boolean;
  
  // Direct access to design tokens (most commonly used)
  colors: typeof DesignSystem.colors;
  spacing: typeof DesignSystem.spacing;
  typography: typeof DesignSystem.typography;
  borderRadius: typeof DesignSystem.borderRadius;
  shadows: typeof DesignSystem.shadows;
  
  // Paper theme for React Native Paper components
  paperTheme: any;
  
  // Legacy compatibility (for existing components)
  theme: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      surface: string;
      text: string;
      error: string;
      card: string;
      border: string;
      notification: string;
      gradientStart: string;
      gradientEnd: string;
    };
    roundness: number;
    dark: boolean;
    fonts: {
      regular: string;
      medium: string;
      light: string;
      thin: string;
      heading: string;
    };
  };
}

// Theme state management
let globalThemeMode: ThemeMode = 'light';  // Default to light mode instead of auto
let globalBrandTheme: BrandTheme = 'meditation';

// Theme computation
const computeAppTheme = (mode: ThemeMode, brand: BrandTheme, systemColorScheme: any, paperTheme: any): AppThemeData => {
  // Determine actual theme mode
  const actualMode = mode === 'auto' ? (systemColorScheme || 'light') : mode;
  const isDark = actualMode === 'dark';
  
  // Get brand-specific colors (if needed for future brand themes)
  const brandColors = brand === 'healthcare' 
    ? { 
        primary: DesignSystem.colors.secondary.main,  // Use green for healthcare
        accent: DesignSystem.colors.primary.main      // Use teal as accent
      }
    : { 
        primary: DesignSystem.colors.primary.main,    // Use teal for meditation
        accent: DesignSystem.colors.accent.main       // Use orange as accent
      };

  // Create legacy theme object for backward compatibility
  const legacyTheme = {
    colors: {
      primary: brandColors.primary,
      secondary: DesignSystem.colors.secondary.main,
      accent: brandColors.accent,
      background: isDark ? DesignSystem.colors.neutral[900] : DesignSystem.colors.neutral[50],
      surface: isDark ? DesignSystem.colors.neutral[800] : DesignSystem.colors.neutral.white,
      text: isDark ? DesignSystem.colors.neutral[100] : DesignSystem.colors.neutral[900],
      error: DesignSystem.colors.semantic.error,
      card: isDark ? DesignSystem.colors.neutral[800] : DesignSystem.colors.neutral.white,
      border: isDark ? DesignSystem.colors.neutral[600] : DesignSystem.colors.neutral[300],
      notification: brandColors.primary,
      gradientStart: isDark ? DesignSystem.colors.neutral[800] : DesignSystem.colors.neutral[100],
      gradientEnd: isDark ? DesignSystem.colors.neutral[900] : DesignSystem.colors.neutral[200],
    },
    roundness: DesignSystem.borderRadius.md,
    dark: isDark,
    fonts: {
      regular: DesignSystem.typography.bodyMedium.fontFamily || 'System',
      medium: DesignSystem.typography.labelMedium.fontFamily || 'System',
      light: DesignSystem.typography.bodyLarge.fontFamily || 'System',
      thin: DesignSystem.typography.captionMedium.fontFamily || 'System',
      heading: DesignSystem.typography.headlineMedium.fontFamily || 'System',
    },
  };

  // Create dynamic colors based on theme mode
  const dynamicColors = isDark ? {
    ...DesignSystem.colors,
    primary: {
      ...DesignSystem.colors.primary,
      main: '#43988E',
      light: '#5BA8A0',
      dark: '#2C6B63',
    },
    secondary: {
      ...DesignSystem.colors.secondary,
      main: '#10B981',
      light: '#34D399',
      dark: '#059669',
    },
    accent: {
      ...DesignSystem.colors.accent,
      main: '#F59E0B',
      light: '#FCD34D',
      dark: '#D97706',
    },
    neutral: {
      ...DesignSystem.colors.neutral,
      white: '#1E293B',    // Dark background
      black: '#F8FAFC',    // Light text
      50: '#0F172A',       // Darkest
      100: '#1E293B',
      200: '#334155',
      300: '#475569',
      400: '#64748B',
      500: '#94A3B8',
      600: '#CBD5E1',
      700: '#E2E8F0',
      800: '#F1F5F9',
      900: '#F8FAFC',      // Lightest
    },
    semantic: {
      ...DesignSystem.colors.semantic,
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
  } : DesignSystem.colors;

  return {
    mode,
    brand,
    isDark,
    colors: dynamicColors,
    spacing: DesignSystem.spacing,
    typography: DesignSystem.typography,
    borderRadius: DesignSystem.borderRadius,
    shadows: DesignSystem.shadows,
    paperTheme,
    theme: legacyTheme,
  };
};

// Main theme hook - this replaces all other theme hooks
export const useAppTheme = () => {
  const systemColorScheme = useColorScheme();
  const paperTheme = usePaperTheme();
  
  const [themeMode, setThemeMode] = useState<ThemeMode>(globalThemeMode);
  const [brandTheme, setBrandTheme] = useState<BrandTheme>(globalBrandTheme);

  // Load saved theme preferences on first use
  useEffect(() => {
    const loadThemePreferences = async () => {
      try {
        const savedMode = await AsyncStorage.getItem(THEME_MODE_KEY);
        const savedBrand = await AsyncStorage.getItem(BRAND_THEME_KEY);
        
        if (savedMode) {
          const mode = savedMode as ThemeMode;
          globalThemeMode = mode;
          setThemeMode(mode);
        }
        if (savedBrand) {
          const brand = savedBrand as BrandTheme;
          globalBrandTheme = brand;
          setBrandTheme(brand);
        }
      } catch (error) {
        console.warn('Failed to load theme preferences:', error);
      }
    };
    
    loadThemePreferences();
  }, []);

  // Theme setters with persistence
  const setMode = useCallback(async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem(THEME_MODE_KEY, mode);
      globalThemeMode = mode;
      setThemeMode(mode);
    } catch (error) {
      console.warn('Failed to save theme mode:', error);
    }
  }, []);

  const setBrand = useCallback(async (brand: BrandTheme) => {
    try {
      await AsyncStorage.setItem(BRAND_THEME_KEY, brand);
      globalBrandTheme = brand;
      setBrandTheme(brand);
    } catch (error) {
      console.warn('Failed to save brand theme:', error);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const newMode = themeMode === 'light' ? 'dark' : 'light';
    setMode(newMode);
  }, [themeMode, setMode]);

  // Compute current theme
  const appTheme = useMemo(() => 
    computeAppTheme(themeMode, brandTheme, systemColorScheme, paperTheme),
    [themeMode, brandTheme, systemColorScheme, paperTheme]
  );

  return {
    ...appTheme,
    setMode,
    setBrand,
    toggleTheme,
  };
};

// Backward compatibility hooks
export const useTheme = () => {
  const { theme } = useAppTheme();
  return { theme };
};

export const useThemeMode = () => {
  const appTheme = useAppTheme();
  return {
    theme: appTheme.theme,
    enhancedTheme: appTheme, // For any code expecting enhancedTheme
    themeType: appTheme.brand,
    setThemeType: appTheme.setBrand,
  };
};

// Utility hooks for direct access to design tokens
export const useColors = () => {
  const { colors } = useAppTheme();
  return colors;
};

export const useSpacing = () => {
  const { spacing } = useAppTheme();
  return spacing;
};

export const useTypography = () => {
  const { typography } = useAppTheme();
  return typography;
};

// Default export for convenience
export default useAppTheme;
