/**
 * Crash-Free Theme Hook
 * 
 * Replaces AsyncStorage with in-memory state for standalone APKs
 * Safe for production builds without external dependencies
 */

import { useState, useEffect, useCallback } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { DesignSystem } from './DesignSystem';

// Types
type ThemeMode = 'light' | 'dark' | 'auto';
type BrandTheme = 'default' | 'enterprise' | 'wellness';

interface ThemeState {
  mode: ThemeMode;
  brandTheme: BrandTheme;
  isDark: boolean;
  colors: any;
  spacing: any;
  typography: any;
  borderRadius: any;
}

// In-memory storage (no AsyncStorage dependency) - Default to light theme
let memoryStorage: {
  themeMode: ThemeMode;
  brandTheme: BrandTheme;
} = {
  themeMode: 'light', // Default to light theme
  brandTheme: 'default'
};

export const useAppTheme = () => {
  // Create comprehensive dark mode colors
  const getDarkModeColors = () => ({
    primary: {
      ...DesignSystem.colors.primary,
      main: '#43988E', // Keep main brand color
      light: '#5BA8A0',
      dark: '#2D6B63',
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
      white: '#0F172A', // Dark background
      black: '#F8FAFC', // Light text
      50: '#1E293B',    // Very dark
      100: '#334155',   // Dark
      200: '#475569',   // Medium dark
      300: '#64748B',   // Medium
      400: '#94A3B8',   // Medium light
      500: '#CBD5E1',   // Light
      600: '#E2E8F0',   // Very light
      700: '#F1F5F9',   // Almost white
      800: '#F8FAFC',   // White
      900: '#FFFFFF',   // Pure white
    },
    semantic: {
      ...DesignSystem.colors.semantic,
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
    gradients: {
      primary: ['#1E293B', '#334155'], // Dark gradient
      secondary: ['#0F172A', '#1E293B'],
      accent: ['#334155', '#475569'],
    }
  });

  // State management with in-memory fallback - Default to LIGHT theme
  const [themeState, setThemeState] = useState<ThemeState>(() => {
    const systemColorScheme = Appearance.getColorScheme();
    // Default to light theme
    const isDark = memoryStorage.themeMode === 'dark' ? true : false; // Light by default
    
    return {
      mode: memoryStorage.themeMode || 'light', // Default to light
      brandTheme: memoryStorage.brandTheme,
      isDark,
      colors: isDark ? getDarkModeColors() : DesignSystem.colors,
      spacing: DesignSystem.spacing,
      typography: DesignSystem.typography,
      borderRadius: DesignSystem.borderRadius,
    };
  });

  // Listen to system appearance changes
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      if (themeState.mode === 'auto') {
        setThemeState(prev => ({
          ...prev,
          isDark: colorScheme === 'dark',
          colors: colorScheme === 'dark' ? getDarkModeColors() : DesignSystem.colors,
        }));
      }
    });

    return () => subscription?.remove();
  }, [themeState.mode]);

  // Theme mode switcher
  const setThemeMode = useCallback((mode: ThemeMode) => {
    const systemColorScheme = Appearance.getColorScheme();
    const isDark = mode === 'dark' || (mode === 'auto' && systemColorScheme === 'dark');
    
    // Update memory storage
    memoryStorage.themeMode = mode;
    
    setThemeState(prev => ({
      ...prev,
      mode,
      isDark,
      colors: isDark ? getDarkModeColors() : DesignSystem.colors,
    }));

    console.log(`🎨 Theme switched to ${mode} mode (crash-free)`);
  }, []);

  // Brand theme switcher
  const setBrandTheme = useCallback((brand: BrandTheme) => {
    // Update memory storage
    memoryStorage.brandTheme = brand;
    
    setThemeState(prev => ({
      ...prev,
      brandTheme: brand,
    }));

    console.log(`🏢 Brand theme switched to ${brand} (crash-free)`);
  }, []);

  // Toggle theme mode
  const toggleTheme = useCallback(() => {
    const newMode = themeState.mode === 'light' ? 'dark' : 'light';
    setThemeMode(newMode);
  }, [themeState.mode, setThemeMode]);

  // Get themed colors based on current state
  const getThemedColors = useCallback(() => {
    return themeState.colors;
  }, [themeState.colors]);

  // Reset to defaults
  const resetTheme = useCallback(() => {
    memoryStorage = {
      themeMode: 'light',
      brandTheme: 'default'
    };
    
    setThemeState({
      mode: 'light',
      brandTheme: 'default',
      isDark: false,
      colors: DesignSystem.colors,
      spacing: DesignSystem.spacing,
      typography: DesignSystem.typography,
      borderRadius: DesignSystem.borderRadius,
    });
  }, []);

  return {
    // Current state
    themeMode: themeState.mode,
    brandTheme: themeState.brandTheme,
    isDark: themeState.isDark,
    colors: themeState.colors,
    spacing: themeState.spacing,
    typography: themeState.typography,
    borderRadius: themeState.borderRadius,

    // Actions
    setThemeMode,
    setBrandTheme,
    toggleTheme,
    resetTheme,
    getThemedColors,

    // Metadata
    isLoading: false,
    crashFree: true,
    hasAsyncStorage: false,
  };
};

// Export theme hook as default
export default useAppTheme;

// Theme context for crash-free mode
export { useAppTheme as useAppThemeCrashFree };