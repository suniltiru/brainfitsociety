import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../theme';

interface GradientBackgroundProps {
  style?: any;
  children: React.ReactNode;
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({ style, children }) => {
  const { colors } = useAppTheme();
  const gradientColors: [string, string] = [
    colors.gradients.primary[0],
    colors.gradients.primary[1],
  ];
  return (
    <LinearGradient
      colors={gradientColors}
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
