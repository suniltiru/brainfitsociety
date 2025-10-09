/**
 * Background Theme Utility
 * Provides consistent dynamic background gradients across all components
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export type BackgroundTheme = 'teal' | 'ocean' | 'sunset' | 'forest' | 'purple' | 'rose' | 'indigo' | 'emerald';

const BACKGROUND_THEME_KEY = '@brainfitsociety/background_theme';

// Background theme configurations
export const getBackgroundThemes = (isDark: boolean) => ({
  teal: isDark ? ['#0F766E', '#134E4A'] : ['#43988E', '#2DD4BF'], // Default teal theme
  ocean: isDark ? ['#1E40AF', '#1E3A8A'] : ['#3B82F6', '#2563EB'],
  sunset: isDark ? ['#B45309', '#92400E'] : ['#F59E0B', '#EF4444'],
  forest: isDark ? ['#047857', '#064E3B'] : ['#10B981', '#059669'],
  purple: isDark ? ['#7C3AED', '#5B21B6'] : ['#8B5CF6', '#7C3AED'],
  rose: isDark ? ['#BE185D', '#9F1239'] : ['#EC4899', '#BE185D'],
  indigo: isDark ? ['#4338CA', '#3730A3'] : ['#6366F1', '#4F46E5'],
  emerald: isDark ? ['#047857', '#065F46'] : ['#10B981', '#059669'],
});

// Background theme options for the picker
export const backgroundThemeOptions = [
  { id: 'teal', name: 'Teal Ocean', icon: 'water', preview: ['#43988E', '#2DD4BF'] },
  { id: 'ocean', name: 'Deep Ocean', icon: 'waves', preview: ['#3B82F6', '#2563EB'] },
  { id: 'sunset', name: 'Sunset Glow', icon: 'weather-sunset', preview: ['#F59E0B', '#EF4444'] },
  { id: 'forest', name: 'Forest Path', icon: 'tree', preview: ['#10B981', '#059669'] },
  { id: 'purple', name: 'Purple Haze', icon: 'flower-tulip', preview: ['#8B5CF6', '#7C3AED'] },
  { id: 'rose', name: 'Rose Garden', icon: 'flower', preview: ['#EC4899', '#BE185D'] },
  { id: 'indigo', name: 'Indigo Night', icon: 'weather-night', preview: ['#6366F1', '#4F46E5'] },
  { id: 'emerald', name: 'Emerald Valley', icon: 'pine-tree', preview: ['#10B981', '#059669'] },
];

// Hook to manage background theme
export const useBackgroundTheme = () => {
  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundTheme>('teal');

  useEffect(() => {
    loadBackgroundTheme();
  }, []);

    const loadBackgroundTheme = async () => {
    try {
      const saved = await AsyncStorage.getItem(BACKGROUND_THEME_KEY);
      if (saved && isValidTheme(saved)) {
        setBackgroundTheme(saved); // Now TypeScript knows this is BackgroundTheme
      }
    } catch (error) {
      console.warn('Failed to load background theme:', error);
    }
  };

  const saveBackgroundTheme = async (theme: BackgroundTheme) => {
    try {
      await AsyncStorage.setItem(BACKGROUND_THEME_KEY, theme);
      setBackgroundTheme(theme);
    } catch (error) {
      console.warn('Failed to save background theme:', error);
    }
  };

  const isValidTheme = (theme: string): theme is BackgroundTheme => {
    return ['teal', 'ocean', 'sunset', 'forest', 'purple', 'rose', 'indigo', 'emerald'].includes(theme);
  };

  const getCurrentGradient = (isDark: boolean): [string, string] => {
    const themes = getBackgroundThemes(isDark);
    // Always fallback to teal if backgroundTheme is invalid
    return (themes[backgroundTheme] || themes.teal) as [string, string];
  };

  return {
    backgroundTheme,
    setBackgroundTheme: saveBackgroundTheme,
    setBackgroundThemeSafe: (theme: string) => {
      if (isValidTheme(theme)) {
        return saveBackgroundTheme(theme);
      } else {
        console.warn('Invalid background theme:', theme);
        return Promise.resolve();
      }
    },
    getCurrentGradient,
    backgroundThemeOptions,
  };
};

// Utility function for components that don't use the hook
export const getGradientForTheme = (theme: BackgroundTheme, isDark: boolean): [string, string] => {
  const themes = getBackgroundThemes(isDark);
  return themes[theme] as [string, string];
};