import React, { createContext, useContext, useState } from 'react';
import { themes, AppTheme } from './themes';
import { enhancedThemes, EnhancedAppTheme } from '../theme/GlobalTheme';

export type ThemeType = 'meditation' | 'healthcare';

interface ThemeContextValue {
  theme: AppTheme;
  enhancedTheme: EnhancedAppTheme;
  themeType: ThemeType;
  setThemeType: (type: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: themes.meditation,
  enhancedTheme: enhancedThemes.meditation,
  themeType: 'meditation',
  setThemeType: () => {},
});

export const useThemeMode = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeType, setThemeType] = useState<ThemeType>('meditation');
  const theme = themes[themeType];
  const enhancedTheme = enhancedThemes[themeType];
  
  return (
    <ThemeContext.Provider value={{ theme, enhancedTheme, themeType, setThemeType }}>
      {children}
    </ThemeContext.Provider>
  );
};
