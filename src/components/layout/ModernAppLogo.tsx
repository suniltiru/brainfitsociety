import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Path, LinearGradient, Defs, Stop } from 'react-native-svg';
import { useAppTheme } from '../../theme/useAppTheme';

interface ModernAppLogoProps {
  size?: number;
  variant?: 'default' | 'monochrome' | 'minimal';
  showGradient?: boolean;
}

const ModernAppLogo: React.FC<ModernAppLogoProps> = ({ 
  size = 48, 
  variant = 'default',
  showGradient = true 
}) => {
  const { colors } = useAppTheme();
  
  const getColors = () => {
    switch (variant) {
      case 'monochrome':
        return {
          primary: colors.neutral.white,
          secondary: colors.neutral.white,
          accent: colors.neutral.white
        };
      case 'minimal':
        return {
          primary: colors.primary.main,
          secondary: colors.primary.main,
          accent: colors.primary.main
        };
      default:
        return {
          primary: colors.primary.main,
          secondary: colors.secondary.main,
          accent: colors.accent.main
        };
    }
  };

  const logoColors = getColors();
  const strokeWidth = Math.max(1, size * 0.03);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {showGradient && (
          <Defs>
            <LinearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={logoColors.primary} stopOpacity="1" />
              <Stop offset="50%" stopColor={logoColors.secondary} stopOpacity="0.8" />
              <Stop offset="100%" stopColor={logoColors.accent} stopOpacity="0.6" />
            </LinearGradient>
            <LinearGradient id="cloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor={logoColors.secondary} stopOpacity="0.2" />
              <Stop offset="100%" stopColor={logoColors.secondary} stopOpacity="0.05" />
            </LinearGradient>
          </Defs>
        )}

        {/* Cloud base - subtle background */}
        <Path
          d="M25 75 Q15 70 15 60 Q15 50 25 45 Q30 35 45 35 Q55 35 60 45 Q75 45 85 55 Q85 65 75 70 Z"
          fill={showGradient ? "url(#cloudGradient)" : logoColors.secondary}
          opacity="0.3"
        />

        {/* Brain/mind symbol - main icon */}
        {/* Outer brain shape */}
        <Path
          d="M35 25 Q25 20 25 30 Q20 35 25 45 Q30 55 40 60 Q50 65 60 60 Q70 55 75 45 Q80 35 75 30 Q75 20 65 25 Q55 15 45 15 Q35 15 35 25 Z"
          fill={showGradient ? "url(#brainGradient)" : logoColors.primary}
          stroke={logoColors.primary}
          strokeWidth={strokeWidth}
        />

        {/* Brain convolutions - internal detail */}
        <Path
          d="M30 35 Q40 30 50 35 Q60 30 70 35"
          fill="none"
          stroke={variant === 'monochrome' ? colors.neutral[200] : colors.neutral.white}
          strokeWidth={strokeWidth * 0.8}
          opacity="0.6"
        />
        <Path
          d="M35 45 Q45 40 55 45 Q65 40 70 45"
          fill="none"
          stroke={variant === 'monochrome' ? colors.neutral[200] : colors.neutral.white}
          strokeWidth={strokeWidth * 0.8}
          opacity="0.6"
        />

        {/* Central connection point - representing connectivity/wellness */}
        <Circle
          cx="50"
          cy="42"
          r={size * 0.04}
          fill={variant === 'monochrome' ? colors.neutral[200] : colors.neutral.white}
          opacity="0.8"
        />

        {/* Wellness indicators - small dots representing balance */}
        <Circle
          cx="40"
          cy="38"
          r={size * 0.015}
          fill={logoColors.accent}
          opacity="0.7"
        />
        <Circle
          cx="60"
          cy="38"
          r={size * 0.015}
          fill={logoColors.accent}
          opacity="0.7"
        />
        <Circle
          cx="50"
          cy="50"
          r={size * 0.015}
          fill={logoColors.accent}
          opacity="0.7"
        />

        {/* Growth/upward arrow - subtle */}
        <Path
          d="M48 15 L50 10 L52 15"
          fill="none"
          stroke={logoColors.accent}
          strokeWidth={strokeWidth * 0.6}
          opacity="0.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ModernAppLogo;