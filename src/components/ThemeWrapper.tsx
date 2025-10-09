import React from 'react';
import { Provider as PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { useAppTheme } from '../theme/useAppTheme';

interface ThemeWrapperProps {
  children: React.ReactNode;
}

const ThemeWrapper: React.FC<ThemeWrapperProps> = ({ children }) => {
  const { isDark, colors } = useAppTheme();
  
  // Create dynamic theme based on current theme mode
  const dynamicPaperTheme = {
    ...(isDark ? MD3DarkTheme : MD3LightTheme),
    colors: {
      ...(isDark ? MD3DarkTheme.colors : MD3LightTheme.colors),
      primary: colors.primary.main,
      secondary: colors.secondary.main,
      tertiary: colors.accent.main,
      surface: isDark ? colors.neutral[800] : colors.neutral.white,
      background: isDark ? colors.neutral[900] : colors.neutral[50],
      error: colors.semantic.error,
      onPrimary: colors.neutral.white,
      onSurface: isDark ? colors.neutral[100] : colors.neutral[900],
      onBackground: isDark ? colors.neutral[100] : colors.neutral[900],
      outline: isDark ? colors.neutral[600] : colors.neutral[300],
      surfaceVariant: isDark ? colors.neutral[700] : colors.neutral[100],
    },
  };
  
  return (
    <PaperProvider theme={dynamicPaperTheme}>
      {children}
    </PaperProvider>
  );
};

export default ThemeWrapper;