import { MD3DarkTheme as PaperDarkTheme } from 'react-native-paper';

export const darkTheme = {
  ...PaperDarkTheme,
  colors: {
    ...PaperDarkTheme.colors,
    primary: '#90caf9',
    accent: '#ff4081',
    background: '#121212',
    surface: '#1e1e1e',
    text: '#ffffff',
  },
};
