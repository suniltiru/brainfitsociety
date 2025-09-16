/**
 * Enterprise Design System - Colors
 * 
 * Professional color palette following enterprise design standards
 * with semantic naming and accessibility compliance.
 */

// Brand Colors - Primary Identity
export const BrandColors = {
  // Primary Teal - Main brand color from Adobe XD designs
  teal: {
    50: '#F0FDFA',
    100: '#CCFBF1', 
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#43988E', // Primary - Your specified color
    600: '#0D9488', // Primary Dark
    700: '#0F766E',
    800: '#115E59',
    900: '#134E4A',
    950: '#042F2E'
  },
  
  // Secondary Blue - Testing variant you mentioned
  blue: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6', // Secondary Blue
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A',
    950: '#1E3A8A'
  },
  
  // Secondary Green - Success & Growth
  emerald: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    200: '#A7F3D0',
    300: '#6EE7B7',
    400: '#34D399',
    500: '#10B981', // Secondary
    600: '#059669',
    700: '#047857',
    800: '#065F46',
    900: '#064E3B',
    950: '#022C22'
  },
  
  // Accent Orange - Energy & Action
  amber: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B', // Accent
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
    950: '#451A03'
  }
} as const;

// Neutral Colors - Text & Background
export const NeutralColors = {
  // Cool Grays - Modern, tech-focused
  slate: {
    50: '#F8FAFC',   // Background Light
    100: '#F1F5F9',  // Background
    200: '#E2E8F0',  // Border Light
    300: '#CBD5E1',  // Border
    400: '#94A3B8',  // Text Light
    500: '#64748B',  // Text Medium
    600: '#475569',  // Text
    700: '#334155',  // Text Strong
    800: '#1E293B',  // Text Dark
    900: '#0F172A',  // Text Black
    950: '#020617'   // Pure Black
  },
  
  // Pure neutrals for high contrast
  white: '#FFFFFF',
  black: '#000000'
} as const;

// Semantic Colors - System States
export const SemanticColors = {
  // Success States
  success: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',   // Success Primary
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D'
  },
  
  // Warning States
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',   // Warning Primary
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F'
  },
  
  // Error States
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',   // Error Primary
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D'
  },
  
  // Info States
  info: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6',   // Info Primary
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A'
  }
} as const;

// Professional Color Tokens
export const ColorTokens = {
  // Primary Brand Colors - Using correct teal from Adobe XD
  primary: BrandColors.teal[500], // #43988E - Your specified color
  primaryLight: BrandColors.teal[400],
  primaryDark: BrandColors.teal[600],
  primaryContrast: NeutralColors.white,
  
  // Secondary Colors
  secondary: BrandColors.emerald[500],
  secondaryLight: BrandColors.emerald[400],
  secondaryDark: BrandColors.emerald[600],
  secondaryContrast: NeutralColors.white,
  
  // Accent Colors
  accent: BrandColors.amber[500],
  accentLight: BrandColors.amber[400],
  accentDark: BrandColors.amber[600],
  accentContrast: NeutralColors.white,
  
  // Background Colors
  backgroundPrimary: NeutralColors.white,
  backgroundSecondary: NeutralColors.slate[50],
  backgroundTertiary: NeutralColors.slate[100],
  backgroundOverlay: 'rgba(15, 23, 42, 0.6)',
  
  // Surface Colors
  surface: NeutralColors.white,
  surfaceElevated: NeutralColors.white,
  surfaceDisabled: NeutralColors.slate[100],
  
  // Border Colors
  border: NeutralColors.slate[200],
  borderLight: NeutralColors.slate[100],
  borderStrong: NeutralColors.slate[300],
  borderFocus: BrandColors.teal[500], // Updated to use teal
  
  // Text Colors
  textPrimary: NeutralColors.slate[900],
  textSecondary: NeutralColors.slate[700],
  textTertiary: NeutralColors.slate[500],
  textDisabled: NeutralColors.slate[400],
  textInverse: NeutralColors.white,
  textPlaceholder: NeutralColors.slate[400],
  
  // Interactive Colors
  interactive: BrandColors.teal[600], // Updated to use teal
  interactiveHover: BrandColors.teal[700],
  interactivePressed: BrandColors.teal[800],
  interactiveDisabled: NeutralColors.slate[300],
  
  // State Colors
  success: SemanticColors.success[500],
  successLight: SemanticColors.success[100],
  successDark: SemanticColors.success[700],
  
  warning: SemanticColors.warning[500],
  warningLight: SemanticColors.warning[100],
  warningDark: SemanticColors.warning[700],
  
  error: SemanticColors.error[500],
  errorLight: SemanticColors.error[100],
  errorDark: SemanticColors.error[700],
  
  info: SemanticColors.info[500],
  infoLight: SemanticColors.info[100],
  infoDark: SemanticColors.info[700],
  
} as const;

// Dark Mode Colors (for future implementation)
export const DarkColorTokens = {
  // Background Colors (Dark Mode)
  backgroundPrimary: NeutralColors.slate[900],
  backgroundSecondary: NeutralColors.slate[800],
  backgroundTertiary: NeutralColors.slate[700],
  
  // Surface Colors (Dark Mode)
  surface: NeutralColors.slate[800],
  surfaceElevated: NeutralColors.slate[700],
  
  // Text Colors (Dark Mode)
  textPrimary: NeutralColors.slate[100],
  textSecondary: NeutralColors.slate[300],
  textTertiary: NeutralColors.slate[400],
  
  // Border Colors (Dark Mode)
  border: NeutralColors.slate[700],
  borderLight: NeutralColors.slate[800],
  borderStrong: NeutralColors.slate[600],
} as const;

export default ColorTokens;
