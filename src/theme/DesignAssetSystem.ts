// Design Asset System - Extracted from 67 Design Assets
// --- Merged Gradients from other design systems ---
export const DesignAssetGradients = {
  primary: ['#4ECDC4', '#3A9B96'], // Teal gradient
  secondary: ['#FF6B6B', '#F39C12'], // Orange to yellow
  success: ['#27AE60', '#6FD9D1'],
  warning: ['#F39C12', '#FF6B6B'],
  info: ['#3498DB', '#2F7D75'],
  background: ['#4ECDC4', '#F5F5F5'],
};
// Based on actual design analysis from categorized assets

export const DesignAssetColors = {
  // Primary Teal Gradient (extracted from designs 59-64)
    teal: {
      primary: '#4ECDC4',      // Main teal from designs
      secondary: '#3A9B96',    // Darker teal
      gradient: ['#4ECDC4', '#3A9B96', '#2F7D75'] as const,
      light: '#6FD9D1',        // Lighter variant
      dark: '#2F7D75'          // Darkest variant
    },  // Background System
  background: {
    primary: '#4ECDC4',      // Main teal background
    secondary: '#3A9B96',    // Secondary background
    white: '#FFFFFF',        // Content cards
    overlay: 'rgba(255, 255, 255, 0.95)', // Modal overlays
    gray: '#F5F5F5'          // Light gray backgrounds
  },
  
  // Text Colors (from design assets)
  text: {
    primary: '#2C3E50',      // Dark text on white
    secondary: '#5A6C7D',    // Secondary text
    white: '#FFFFFF',        // White text on teal
    muted: '#7F8C8D',        // Muted text
    accent: '#4ECDC4',        // Teal text accents
    orange: '#F39C12'        // Orange text accents
  },
  
  // Button Colors (extracted from designs)
  buttons: {
    primary: {
      background: '#FF6B6B',  // Orange/red buttons
      text: '#FFFFFF'
    },
    secondary: {
      background: '#4ECDC4',  // Teal buttons
      text: '#FFFFFF'
    },
    success: {
      background: '#27AE60',  // Green success
      text: '#FFFFFF'
    },
    cancel: {
      background: '#95A5A6',  // Gray cancel
      text: '#FFFFFF'
    },
    outline: {
      border: '#4ECDC4',
      text: '#4ECDC4',
      background: 'transparent'
    }
  },
  
  // Status Colors
  status: {
    success: '#27AE60',
    warning: '#F39C12',
    error: '#050404ff',
    info: '#3498DB'
  }
};

export const DesignAssetTypography = {
  // Font System (based on design analysis)
  fonts: {
    primary: 'System', // Using system font
    weights: {
      light: '300' as const,
      regular: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const
    }
  },
  
  // Text Styles (extracted from designs)
  styles: {
    // Headers
    headerLarge: {
      fontSize: 28,
      fontWeight: '700' as const,
      color: DesignAssetColors.text.white,
      lineHeight: 34
    },
    headerMedium: {
      fontSize: 24,
      fontWeight: '600' as const,
      color: DesignAssetColors.text.primary,
      lineHeight: 30
    },
    headerSmall: {
      fontSize: 20,
      fontWeight: '600' as const,
      color: DesignAssetColors.text.primary,
      lineHeight: 26
    },
    
    // Body Text
    bodyLarge: {
      fontSize: 16,
      fontWeight: '400' as const,
      color: DesignAssetColors.text.primary,
      lineHeight: 22
    },
    bodyMedium: {
      fontSize: 14,
      fontWeight: '400' as const,
      color: DesignAssetColors.text.secondary,
      lineHeight: 20
    },
    bodySmall: {
      fontSize: 12,
      fontWeight: '400' as const,
      color: DesignAssetColors.text.muted,
      lineHeight: 18
    },
    
    // Special Text
    buttonText: {
      fontSize: 16,
      fontWeight: '600' as const,
      textAlign: 'center' as const
    },
    caption: {
      fontSize: 12,
      fontWeight: '400' as const,
      color: DesignAssetColors.text.muted,
      lineHeight: 16
    },
    tabText: {
      fontSize: 14,
      fontWeight: '600' as const,
      textAlign: 'center' as const
    }
  }
};

export const DesignAssetLayout = {
  // --- Merged Border Radius from other design systems ---
  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
    button: 25,
    card: 12,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  // --- Merged Shadows from other design systems ---
  shadows: {
    card: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4
    },
    button: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 6
    },
    none: {
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 8,
    },
    xl: {
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 12,
    },
  },
  // Spacing System (from design measurements)
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48
  },
  
  // (merged above)
  
  // Component Dimensions
  components: {
    header: {
      height: 120,
      paddingHorizontal: 24,
      paddingTop: 60
    },
    contentCard: {
      marginHorizontal: 16,
      marginVertical: 8,
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderRadius: 12
    },
    button: {
      height: 48,
      borderRadius: 25,
      paddingHorizontal: 24
    },
    tabBar: {
      height: 44,
      borderRadius: 8,
      marginHorizontal: 16,
      marginTop: 16
    }
  },
  
  // (merged above)
};

// Component Style Generators
// --- Merged Component Variants from other design systems ---
export const DesignAssetComponentVariants = {
  buttons: {
    primary: {
      backgroundColor: DesignAssetColors.buttons.primary.background,
      borderRadius: DesignAssetLayout.borderRadius.button,
      paddingVertical: DesignAssetLayout.spacing.md,
      paddingHorizontal: DesignAssetLayout.spacing.lg,
      ...DesignAssetLayout.shadows.button,
    },
    secondary: {
      backgroundColor: DesignAssetColors.buttons.secondary.background,
      borderRadius: DesignAssetLayout.borderRadius.button,
      paddingVertical: DesignAssetLayout.spacing.md,
      paddingHorizontal: DesignAssetLayout.spacing.lg,
      ...DesignAssetLayout.shadows.button,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: DesignAssetColors.buttons.outline.border,
      borderRadius: DesignAssetLayout.borderRadius.button,
      paddingVertical: DesignAssetLayout.spacing.md,
      paddingHorizontal: DesignAssetLayout.spacing.lg,
    },
  },
  cards: {
    default: {
      backgroundColor: DesignAssetColors.background.white,
      borderRadius: DesignAssetLayout.borderRadius.card,
      padding: DesignAssetLayout.spacing.lg,
      ...DesignAssetLayout.shadows.card,
    },
    elevated: {
      backgroundColor: DesignAssetColors.background.white,
      borderRadius: DesignAssetLayout.borderRadius.card,
      padding: DesignAssetLayout.spacing.lg,
      ...DesignAssetLayout.shadows.button,
    },
    flat: {
      backgroundColor: DesignAssetColors.background.white,
      borderRadius: DesignAssetLayout.borderRadius.card,
      padding: DesignAssetLayout.spacing.lg,
      borderWidth: 1,
      borderColor: DesignAssetColors.background.gray,
    },
  },
};
export const DesignAssetComponents = {
  // Content Card (white card on teal background)
  contentCard: {
    backgroundColor: DesignAssetColors.background.white,
    borderRadius: DesignAssetLayout.borderRadius.card,
    padding: DesignAssetLayout.spacing.lg,
    marginHorizontal: DesignAssetLayout.spacing.md,
    marginVertical: DesignAssetLayout.spacing.sm,
    ...DesignAssetLayout.shadows.card
  },
  
  // Primary Button (orange/red)
  primaryButton: {
    backgroundColor: DesignAssetColors.buttons.primary.background,
    height: DesignAssetLayout.components.button.height,
    borderRadius: DesignAssetLayout.components.button.borderRadius,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingHorizontal: DesignAssetLayout.components.button.paddingHorizontal,
    ...DesignAssetLayout.shadows.button
  },
  
  // Secondary Button (teal)
  secondaryButton: {
    backgroundColor: DesignAssetColors.buttons.secondary.background,
    height: DesignAssetLayout.components.button.height,
    borderRadius: DesignAssetLayout.components.button.borderRadius,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingHorizontal: DesignAssetLayout.components.button.paddingHorizontal,
    ...DesignAssetLayout.shadows.button
  },
  
  // Tab Navigation
  tabContainer: {
    flexDirection: 'row' as const,
    backgroundColor: DesignAssetColors.background.white,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    marginHorizontal: DesignAssetLayout.spacing.md,
    marginTop: DesignAssetLayout.spacing.md,
    overflow: 'hidden' as const
  },
  
  // Active Tab
  activeTab: {
    flex: 1,
    backgroundColor: DesignAssetColors.teal.primary,
    paddingVertical: DesignAssetLayout.spacing.md,
    alignItems: 'center' as const
  },
  
  // Inactive Tab
  inactiveTab: {
    flex: 1,
    backgroundColor: DesignAssetColors.background.white,
    paddingVertical: DesignAssetLayout.spacing.md,
    alignItems: 'center' as const
  }
};
