import { MD3LightTheme as PaperLightTheme } from 'react-native-paper';

export const lightTheme = {
  ...PaperLightTheme,
  colors: {
    ...PaperLightTheme.colors,
    primary: '#1976d2',
    accent: '#ff4081',
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#212121',
  },
};
