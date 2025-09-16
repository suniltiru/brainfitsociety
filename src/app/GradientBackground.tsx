import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeMode } from '../hooks/useTheme';

interface GradientBackgroundProps {
  style?: any;
  children: React.ReactNode;
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({ style, children }) => {
  const { theme } = useThemeMode();
  const colors: [string, string] = [
    theme.colors.gradientStart || theme.colors.background,
    theme.colors.gradientEnd || theme.colors.card,
  ];
  return (
    <LinearGradient
      colors={colors}
      style={[styles.gradient, style]}
      start={[0, 0]}
      end={[0, 1]}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});

export default GradientBackground;
