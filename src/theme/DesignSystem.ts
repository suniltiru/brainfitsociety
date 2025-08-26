// Enhanced Design System based on analyzed design assets
export const DesignSystem = {
  // Color Palette extracted from design patterns
  colors: {
    primary: {
      main: '#6366F1',      // Indigo primary
      light: '#818CF8',     // Light indigo
      dark: '#4F46E5',      // Dark indigo
      gradient: ['#6366F1', '#8B5CF6'], // Primary gradient
    },
    secondary: {
      main: '#F59E0B',      // Amber secondary
      light: '#FCD34D',     // Light amber
      dark: '#D97706',      // Dark amber
      gradient: ['#F59E0B', '#EF4444'], // Secondary gradient
    },
    emotions: {
      happy: '#10B981',     // Emerald
      sad: '#6B7280',       // Gray
      angry: '#EF4444',     // Red
      anxious: '#F59E0B',   // Amber
      calm: '#06B6D4',      // Cyan
      excited: '#8B5CF6',   // Violet
      stressed: '#EF4444',  // Red
      confident: '#10B981', // Emerald
    },
    wellness: {
      excellent: '#10B981', // 80-100%
      good: '#84CC16',      // 60-79%
      fair: '#F59E0B',      // 40-59%
      poor: '#EF4444',      // 0-39%
    },
    neutral: {
      white: '#FFFFFF',
      gray50: '#F9FAFB',
      gray100: '#F3F4F6',
      gray200: '#E5E7EB',
      gray300: '#D1D5DB',
      gray400: '#9CA3AF',
      gray500: '#6B7280',
      gray600: '#4B5563',
      gray700: '#374151',
      gray800: '#1F2937',
      gray900: '#111827',
    },
    semantic: {
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    }
  },

  // Typography system
  typography: {
    // Heading styles
    h1: {
      fontSize: 32,
      fontWeight: '700' as const,
      lineHeight: 40,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 36,
      letterSpacing: -0.3,
    },
    h3: {
      fontSize: 24,
      fontWeight: '600' as const,
      lineHeight: 32,
      letterSpacing: -0.2,
    },
    h4: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 28,
      letterSpacing: 0,
    },
    h5: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 26,
      letterSpacing: 0,
    },
    h6: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 24,
      letterSpacing: 0,
    },
    
    // Body text
    body1: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
      letterSpacing: 0,
    },
    body2: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 20,
      letterSpacing: 0,
    },
    
    // Caption and labels
    caption: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 16,
      letterSpacing: 0.5,
    },
    label: {
      fontSize: 14,
      fontWeight: '500' as const,
      lineHeight: 20,
      letterSpacing: 0.1,
    },
    
    // Button text
    button: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 24,
      letterSpacing: 0.5,
    }
  },

  // Spacing system (based on 8px grid)
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },

  // Border radius system
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    round: 999,
  },

  // Shadow system
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 8,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 12,
    },
  },

  // Component sizes
  components: {
    button: {
      height: {
        sm: 32,
        md: 44,
        lg: 56,
      },
      padding: {
        sm: { horizontal: 16, vertical: 8 },
        md: { horizontal: 24, vertical: 12 },
        lg: { horizontal: 32, vertical: 16 },
      }
    },
    card: {
      padding: {
        sm: 16,
        md: 20,
        lg: 24,
      }
    },
    input: {
      height: 48,
      padding: { horizontal: 16, vertical: 12 },
    }
  }
};

// Gradient presets for consistent usage
export const GradientPresets = {
  primary: ['#6366F1', '#8B5CF6'],
  secondary: ['#F59E0B', '#EF4444'],
  success: ['#10B981', '#059669'],
  warning: ['#F59E0B', '#D97706'],
  info: ['#3B82F6', '#1D4ED8'],
  emotional: ['#EC4899', '#8B5CF6'],
  calm: ['#06B6D4', '#0891B2'],
  energetic: ['#F59E0B', '#EF4444'],
  wellness: ['#10B981', '#059669'],
  background: ['#F8FAFC', '#F1F5F9'],
};

export default DesignSystem;
