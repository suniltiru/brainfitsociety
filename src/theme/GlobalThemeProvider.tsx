// Centralized Theme Provider for BrainFit Society
// Integrates React Native Paper with our enhanced theme system

import React from 'react';
import { Provider as PaperProvider, configureFonts } from 'react-native-paper';
import { ThemeProvider as CustomThemeProvider, useThemeMode } from '../app/ThemeContext';
import { StatusBar } from 'expo-status-bar';
import { EnhancedAppTheme } from './GlobalTheme';

// Convert our enhanced theme to React Native Paper format
const createPaperTheme = (enhancedTheme: EnhancedAppTheme) => {
  return {
    colors: {
      primary: enhancedTheme.colors.primary,
      onPrimary: enhancedTheme.colors.textColors.inverse,
      primaryContainer: enhancedTheme.colors.brand.primaryLight,
      onPrimaryContainer: enhancedTheme.colors.textColors.primary,
      secondary: enhancedTheme.colors.accent,
      onSecondary: enhancedTheme.colors.textColors.inverse,
      secondaryContainer: enhancedTheme.colors.brand.secondaryLight,
      onSecondaryContainer: enhancedTheme.colors.textColors.primary,
      tertiary: enhancedTheme.colors.semantic.info,
      onTertiary: enhancedTheme.colors.textColors.inverse,
      tertiaryContainer: enhancedTheme.colors.backgrounds.secondary,
      onTertiaryContainer: enhancedTheme.colors.textColors.primary,
      error: enhancedTheme.colors.error,
      onError: enhancedTheme.colors.textColors.inverse,
      errorContainer: enhancedTheme.colors.semantic.error + '20',
      onErrorContainer: enhancedTheme.colors.semantic.error,
      background: enhancedTheme.colors.background,
      onBackground: enhancedTheme.colors.text,
      surface: enhancedTheme.colors.surface,
      onSurface: enhancedTheme.colors.onSurface,
      surfaceVariant: enhancedTheme.colors.backgrounds.secondary,
      onSurfaceVariant: enhancedTheme.colors.textColors.secondary,
      outline: enhancedTheme.colors.borders.light,
      outlineVariant: enhancedTheme.colors.borders.medium,
      shadow: enhancedTheme.colors.neutral.gray900,
      scrim: enhancedTheme.colors.backgrounds.overlay,
      inverseSurface: enhancedTheme.colors.neutral.gray800,
      inverseOnSurface: enhancedTheme.colors.textColors.inverse,
      inversePrimary: enhancedTheme.colors.brand.primaryLight,
      elevation: {
        level0: 'transparent',
        level1: enhancedTheme.colors.surface,
        level2: enhancedTheme.colors.backgrounds.secondary,
        level3: enhancedTheme.colors.backgrounds.tertiary,
        level4: enhancedTheme.colors.neutral.gray100,
        level5: enhancedTheme.colors.neutral.gray50,
      },
      surfaceDisabled: enhancedTheme.colors.disabled + '20',
      onSurfaceDisabled: enhancedTheme.colors.disabled,
      backdrop: enhancedTheme.colors.backdrop,
    },
    fonts: configureFonts({
      config: {
        displayLarge: {
          fontFamily: enhancedTheme.fonts.heading,
          fontSize: 57,
          fontWeight: '400' as const,
          lineHeight: 64,
          letterSpacing: 0,
        },
        displayMedium: {
          fontFamily: enhancedTheme.fonts.heading,
          fontSize: 45,
          fontWeight: '400' as const,
          lineHeight: 52,
          letterSpacing: 0,
        },
        displaySmall: {
          fontFamily: enhancedTheme.fonts.heading,
          fontSize: 36,
          fontWeight: '400' as const,
          lineHeight: 44,
          letterSpacing: 0,
        },
        headlineLarge: {
          fontFamily: enhancedTheme.fonts.heading,
          fontSize: 32,
          fontWeight: '400' as const,
          lineHeight: 40,
          letterSpacing: 0,
        },
        headlineMedium: {
          fontFamily: enhancedTheme.fonts.heading,
          fontSize: 28,
          fontWeight: '400' as const,
          lineHeight: 36,
          letterSpacing: 0,
        },
        headlineSmall: {
          fontFamily: enhancedTheme.fonts.heading,
          fontSize: 24,
          fontWeight: '400' as const,
          lineHeight: 32,
          letterSpacing: 0,
        },
        titleLarge: {
          fontFamily: enhancedTheme.fonts.medium,
          fontSize: 22,
          fontWeight: '400' as const,
          lineHeight: 28,
          letterSpacing: 0,
        },
        titleMedium: {
          fontFamily: enhancedTheme.fonts.medium,
          fontSize: 16,
          fontWeight: '500' as const,
          lineHeight: 24,
          letterSpacing: 0.15,
        },
        titleSmall: {
          fontFamily: enhancedTheme.fonts.medium,
          fontSize: 14,
          fontWeight: '500' as const,
          lineHeight: 20,
          letterSpacing: 0.1,
        },
        bodyLarge: {
          fontFamily: enhancedTheme.fonts.regular,
          fontSize: 16,
          fontWeight: '400' as const,
          lineHeight: 24,
          letterSpacing: 0.15,
        },
        bodyMedium: {
          fontFamily: enhancedTheme.fonts.regular,
          fontSize: 14,
          fontWeight: '400' as const,
          lineHeight: 20,
          letterSpacing: 0.25,
        },
        bodySmall: {
          fontFamily: enhancedTheme.fonts.regular,
          fontSize: 12,
          fontWeight: '400' as const,
          lineHeight: 16,
          letterSpacing: 0.4,
        },
        labelLarge: {
          fontFamily: enhancedTheme.fonts.medium,
          fontSize: 14,
          fontWeight: '500' as const,
          lineHeight: 20,
          letterSpacing: 0.1,
        },
        labelMedium: {
          fontFamily: enhancedTheme.fonts.medium,
          fontSize: 12,
          fontWeight: '500' as const,
          lineHeight: 16,
          letterSpacing: 0.5,
        },
        labelSmall: {
          fontFamily: enhancedTheme.fonts.medium,
          fontSize: 11,
          fontWeight: '500' as const,
          lineHeight: 16,
          letterSpacing: 0.5,
        },
      },
      isV3: true,
    }),
    roundness: enhancedTheme.roundness,
  };
};

// Inner component that uses the theme context
const PaperProviderWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { enhancedTheme } = useThemeMode();
  const paperTheme = createPaperTheme(enhancedTheme);

  return (
    <>
      <StatusBar 
        style={enhancedTheme.dark ? 'light' : 'dark'} 
        backgroundColor={enhancedTheme.colors.primary}
      />
      <PaperProvider theme={paperTheme}>
        {children}
      </PaperProvider>
    </>
  );
};

// Main theme provider that wraps everything
export const GlobalThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CustomThemeProvider>
      <PaperProviderWrapper>
        {children}
      </PaperProviderWrapper>
    </CustomThemeProvider>
  );
};

export default GlobalThemeProvider;
