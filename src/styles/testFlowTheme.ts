/**
 * Enhanced Theme Configuration for Test Flow Screens
 * Provides consistent styling and modern design elements
 */

export const testFlowStyles = {
  // Modern card styling with enhanced shadows
  modernCard: {
    borderRadius: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  
  // Enhanced button styling
  primaryButton: {
    borderRadius: 25,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  
  // Consistent spacing
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  
  // Typography scales
  typography: {
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      letterSpacing: 0.5,
    },
    headerSubtitle: {
      fontSize: 16,
      lineHeight: 22,
      opacity: 0.9,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
    },
    body: {
      fontSize: 16,
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      lineHeight: 20,
    },
  },
  
  // Chip styles
  chip: {
    selected: {
      borderRadius: 20,
      elevation: 2,
      borderWidth: 2,
    },
    unselected: {
      borderRadius: 20,
      elevation: 1,
      borderWidth: 1.5,
    },
  },
  
  // Progress indicators
  progress: {
    height: 8,
    borderRadius: 4,
  },
  
  // Animation durations
  animation: {
    short: 200,
    medium: 300,
    long: 500,
  },
};

// Color palette extensions
export const testFlowColors = {
  // Emotion-based colors for better UX
  emotions: {
    positive: '#4CAF50',
    neutral: '#FF9800', 
    negative: '#F44336',
    mixed: '#9C27B0',
  },
  
  // Gradient combinations
  gradients: {
    primary: ['#6366F1', '#8B5CF6'],
    success: ['#10B981', '#059669'],
    warning: ['#F59E0B', '#D97706'],
    calm: ['#06B6D4', '#0891B2'],
  },
  
  // Semantic colors
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
};

// Accessibility helpers
export const a11y = {
  minTouchTarget: 44,
  highContrast: {
    text: '#000000',
    background: '#FFFFFF',
    border: '#333333',
  },
};
