/**
 * Clean Theme Hook - Single Source of Truth
 * 
 * This replaces the old complex theme system with a simple, working one.
 * Uses DesignSystem.ts directly with React Native Paper integration.
 */

export { 
  useAppTheme,
  useTheme, 
  useThemeMode,
  useColors,
  useSpacing,
  useTypography
} from '../theme/useAppTheme';
