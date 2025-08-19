// Centralized theme definitions for BrainfitSociety
// Inspired by Meditation and Healthcare Dribbble designs

export const MeditationTheme = {
  dark: false,
  colors: {
    primary: '#7B6CF6', // soft purple
    accent: '#F6C46C', // warm yellow
    background: '#F5F6FA', // light gray
    surface: '#FFFFFF',
    text: '#2D3142', // deep blue-gray
    error: '#FF6B6B',
    card: '#EDECF7', // subtle purple tint
    border: '#D1D5DB',
    notification: '#7B6CF6',
  },
  roundness: 16,
  fonts: {
    regular: 'Poppins-Regular',
    medium: 'Poppins-Medium',
    light: 'Poppins-Light',
    thin: 'Poppins-Thin',
  },
};

export const HealthcareTheme = {
  dark: false,
  colors: {
    primary: '#3AB4A6', // teal
    accent: '#F7B801', // gold
    background: '#F7FAFC', // very light blue
    surface: '#FFFFFF',
    text: '#22223B', // dark blue
    error: '#E63946',
    card: '#E0F7FA', // light teal tint
    border: '#B2DFDB',
    notification: '#3AB4A6',
  },
  roundness: 12,
  fonts: {
    regular: 'Montserrat-Regular',
    medium: 'Montserrat-Medium',
    light: 'Montserrat-Light',
    thin: 'Montserrat-Thin',
  },
};

export type AppTheme = typeof MeditationTheme;

export const themes = {
  meditation: MeditationTheme,
  healthcare: HealthcareTheme,
};
