// Centralized theme definitions for BrainfitSociety
// Inspired by Meditation and Healthcare Dribbble designs

export const MeditationTheme = {
  dark: false,
  colors: {
    primary: '#8F67E8', // vibrant purple
    accent: '#F6C46C', // warm yellow
    background: 'linear-gradient(180deg, #F5F6FA 0%, #EDECF7 100%)', // soft gradient
    surface: '#FFFFFF',
    text: '#2D3142', // deep blue-gray
    error: '#FF6B6B',
    card: '#EDECF7', // subtle purple tint
    border: '#D1D5DB',
  notification: '#8F67E8',
  gradientStart: '#F5F6FA',
  gradientEnd: '#EDECF7',
  success: '#43a047',
  },
  roundness: 24,
  fonts: {
    regular: 'Poppins-Regular',
    medium: 'Poppins-Medium',
    light: 'Poppins-Light',
    thin: 'Poppins-Thin',
    heading: 'Poppins-SemiBold',
  },
};

export const HealthcareTheme = {
  dark: false,
  colors: {
    primary: '#3AB4A6', // teal
    accent: '#F7B801', // gold
    background: 'linear-gradient(180deg, #F7FAFC 0%, #E0F7FA 100%)', // soft gradient
    surface: '#FFFFFF',
    text: '#22223B', // dark blue
    error: '#E63946',
    card: '#E0F7FA', // light teal tint
    border: '#B2DFDB',
  notification: '#3AB4A6',
  gradientStart: '#F7FAFC',
  gradientEnd: '#E0F7FA',
  success: '#43a047',
  },
  roundness: 20,
  fonts: {
    regular: 'Montserrat-Regular',
    medium: 'Montserrat-Medium',
    light: 'Montserrat-Light',
    thin: 'Montserrat-Thin',
    heading: 'Montserrat-SemiBold',
  },
};

export type AppTheme = typeof MeditationTheme;

export const themes = {
  meditation: MeditationTheme,
  healthcare: HealthcareTheme,
};
