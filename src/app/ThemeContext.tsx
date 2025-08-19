import React, { createContext, useContext, useState } from 'react';
import { themes, AppTheme } from './themes';

export type ThemeType = 'meditation' | 'healthcare';

interface ThemeContextValue {
  theme: AppTheme;
  themeType: ThemeType;
  setThemeType: (type: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: themes.meditation,
  themeType: 'meditation',
  setThemeType: () => {},
});

export const useThemeMode = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeType, setThemeType] = useState<ThemeType>('meditation');
  const theme = themes[themeType];
  return (
    <ThemeContext.Provider value={{ theme, themeType, setThemeType }}>
      {children}
    </ThemeContext.Provider>
  );
};
