/**
 * Centralized Style Utilities - DRY, Standardized, Optimizable Styling System
 * 
 * This module provides:
 * - Common style patterns used across components
 * - Reusable style functions for consistent theming
 * - Performance-optimized style composition
 * - Type-safe style utilities
 * 
 * Usage:
 * import { StyleUtils, CommonStyles } from '../theme/StyleUtilities';
 * const styles = StyleUtils.createComponentStyles({
 *   container: CommonStyles.layouts.container,
 *   customStyle: { backgroundColor: 'red' }
 * });
 */

import { StyleSheet, ViewStyle, TextStyle, Dimensions } from 'react-native';
import { DesignSystem } from './DesignSystem';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Type definitions for better IntelliSense
export interface LayoutStyle extends ViewStyle {}
export interface TypographyStyle extends TextStyle {}
export interface StyleVariant {
  [key: string]: ViewStyle | TextStyle;
}

/**
 * Common Layout Patterns
 * These are the most frequently used layout patterns across components
 */
export const CommonStyles = {
  // Container Layouts
  layouts: {
    // Full screen container
    container: {
      flex: 1,
    } as LayoutStyle,

    // Full screen gradient background
    backgroundGradient: {
      flex: 1,
    } as LayoutStyle,

    // Content area with standard padding
    content: {
      flex: 1,
      paddingHorizontal: DesignSystem.spacing.md,
    } as LayoutStyle,

    // Content with extra padding for forms
    contentPadded: {
      flex: 1,
      paddingHorizontal: DesignSystem.spacing.lg,
      paddingVertical: DesignSystem.spacing.md,
    } as LayoutStyle,

    // Centered content
    centeredContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: DesignSystem.spacing.md,
    } as LayoutStyle,

    // Keyboard avoiding view
    keyboardView: {
      flex: 1,
    } as LayoutStyle,

    // Scroll view content
    scrollContent: {
      flexGrow: 1,
      paddingBottom: DesignSystem.spacing.xl,
    } as LayoutStyle,
  },

  // Card Components
  cards: {
    // Standard elevated card
    base: {
      ...DesignSystem.components.card.elevated,
      marginBottom: DesignSystem.spacing.md,
    } as LayoutStyle,

    // Content card with padding
    content: {
      ...DesignSystem.components.card.elevated,
      padding: DesignSystem.spacing.lg,
      marginBottom: DesignSystem.spacing.lg,
    } as LayoutStyle,

    // Centered card for forms/welcome content
    centered: {
      ...DesignSystem.components.card.elevated,
      alignItems: 'center',
      padding: DesignSystem.spacing.lg,
      marginBottom: DesignSystem.spacing.lg,
    } as LayoutStyle,

    // Compact card for list items
    compact: {
      ...DesignSystem.components.card.flat,
      padding: DesignSystem.spacing.md,
      marginBottom: DesignSystem.spacing.sm,
    } as LayoutStyle,
  },

  // Form Elements
  forms: {
    // Form container
    container: {
      marginBottom: DesignSystem.spacing.lg,
    } as LayoutStyle,

    // Input container
    inputContainer: {
      marginBottom: DesignSystem.spacing.md,
      position: 'relative',
    } as LayoutStyle,

    // Standard input field
    input: {
      ...DesignSystem.components.input.default,
      paddingHorizontal: DesignSystem.spacing.md,
      paddingVertical: DesignSystem.spacing.sm,
    } as LayoutStyle,

    // Input with icon
    inputWithIcon: {
      ...DesignSystem.components.input.default,
      paddingHorizontal: DesignSystem.spacing.md,
      paddingVertical: DesignSystem.spacing.sm,
      paddingRight: 50, // Space for icon
    } as LayoutStyle,

    // Icon in input
    inputIcon: {
      position: 'absolute',
      right: DesignSystem.spacing.md,
      top: '50%',
      transform: [{ translateY: -12 }],
    } as LayoutStyle,

    // Form title
    title: {
      ...DesignSystem.typography.h3,
      marginBottom: DesignSystem.spacing.lg,
      textAlign: 'center',
    } as TypographyStyle,

    // Form label
    label: {
      ...DesignSystem.typography.h6,
      marginBottom: DesignSystem.spacing.xs,
      color: DesignSystem.colors.neutral[700],
    } as TypographyStyle,

    // Helper text
    helper: {
      ...DesignSystem.typography.caption,
      color: DesignSystem.colors.neutral[600],
      marginTop: DesignSystem.spacing.xs,
    } as TypographyStyle,

    // Error text
    error: {
      ...DesignSystem.typography.caption,
      color: DesignSystem.colors.semantic.error,
      marginTop: DesignSystem.spacing.xs,
    } as TypographyStyle,
  },

  // Button Styles
  buttons: {
    // Primary button
    primary: {
      ...DesignSystem.components.button.primary,
      paddingHorizontal: DesignSystem.spacing.xl,
      paddingVertical: DesignSystem.spacing.md,
      marginBottom: DesignSystem.spacing.md,
    } as LayoutStyle,

    // Secondary button
    secondary: {
      ...DesignSystem.components.button.secondary,
      paddingHorizontal: DesignSystem.spacing.xl,
      paddingVertical: DesignSystem.spacing.md,
      marginBottom: DesignSystem.spacing.md,
    } as LayoutStyle,

    // Outline button
    outline: {
      ...DesignSystem.components.button.outline,
      paddingHorizontal: DesignSystem.spacing.xl,
      paddingVertical: DesignSystem.spacing.md,
      marginBottom: DesignSystem.spacing.md,
    } as LayoutStyle,

    // Text button
    text: {
      paddingHorizontal: DesignSystem.spacing.md,
      paddingVertical: DesignSystem.spacing.sm,
    } as LayoutStyle,

    // Floating action button
    fab: {
      position: 'absolute',
      bottom: DesignSystem.spacing.lg,
      right: DesignSystem.spacing.lg,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: DesignSystem.colors.primary.main,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 6,
      shadowColor: DesignSystem.colors.neutral.black,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.27,
      shadowRadius: 4.65,
    } as LayoutStyle,
  },

  // Typography Styles
  text: {
    // Page title
    pageTitle: {
      ...DesignSystem.typography.h1,
      marginBottom: DesignSystem.spacing.lg,
      textAlign: 'center',
    } as TypographyStyle,

    // Section heading
    sectionHeading: {
      ...DesignSystem.typography.h3,
      marginBottom: DesignSystem.spacing.md,
      marginTop: DesignSystem.spacing.lg,
    } as TypographyStyle,

    // Body text
    body: {
      ...DesignSystem.typography.body1,
      marginBottom: DesignSystem.spacing.sm,
      lineHeight: 24,
    } as TypographyStyle,

    // Caption text
    caption: {
      ...DesignSystem.typography.caption,
      color: DesignSystem.colors.neutral[600],
    } as TypographyStyle,

    // Link text
    link: {
      ...DesignSystem.typography.body2,
      color: DesignSystem.colors.primary.main,
      textDecorationLine: 'underline',
    } as TypographyStyle,

    // Button text
    buttonText: {
      ...DesignSystem.typography.button,
      textAlign: 'center',
    } as TypographyStyle,

    // Error text
    error: {
      ...DesignSystem.typography.caption,
      color: DesignSystem.colors.semantic.error,
    } as TypographyStyle,

    // Success text
    success: {
      ...DesignSystem.typography.caption,
      color: DesignSystem.colors.semantic.success,
    } as TypographyStyle,
  },

  // List Item Styles
  listItems: {
    // Standard list item
    base: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: DesignSystem.spacing.md,
      paddingVertical: DesignSystem.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: DesignSystem.colors.neutral[200],
    } as LayoutStyle,

    // List item with icon
    withIcon: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: DesignSystem.spacing.md,
      paddingVertical: DesignSystem.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: DesignSystem.colors.neutral[200],
    } as LayoutStyle,

    // List item content
    content: {
      flex: 1,
      marginLeft: DesignSystem.spacing.md,
    } as LayoutStyle,

    // List item title
    title: {
      ...DesignSystem.typography.h6,
      marginBottom: DesignSystem.spacing.xs,
    } as TypographyStyle,

    // List item subtitle
    subtitle: {
      ...DesignSystem.typography.body2,
      color: DesignSystem.colors.neutral[600],
    } as TypographyStyle,
  },

  // Avatar Styles
  avatars: {
    // Small avatar (32px)
    small: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: DesignSystem.colors.neutral[300],
      justifyContent: 'center',
      alignItems: 'center',
    } as LayoutStyle,

    // Medium avatar (40px)
    medium: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: DesignSystem.colors.neutral.white,
      justifyContent: 'center',
      alignItems: 'center',
    } as LayoutStyle,

    // Large avatar (64px)
    large: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: DesignSystem.colors.neutral[300],
      justifyContent: 'center',
      alignItems: 'center',
    } as LayoutStyle,
  },

  // Loading and State Styles
  states: {
    // Loading container
    loading: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: DesignSystem.spacing.xl,
    } as LayoutStyle,

    // Empty state container
    empty: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: DesignSystem.spacing.xl,
    } as LayoutStyle,

    // Error state container
    error: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: DesignSystem.spacing.xl,
    } as LayoutStyle,
  },

  // Spacing Utilities
  spacing: {
    // Margin utilities
    marginTop: (size: keyof typeof DesignSystem.spacing) => ({
      marginTop: DesignSystem.spacing[size],
    }),
    marginBottom: (size: keyof typeof DesignSystem.spacing) => ({
      marginBottom: DesignSystem.spacing[size],
    }),
    marginHorizontal: (size: keyof typeof DesignSystem.spacing) => ({
      marginHorizontal: DesignSystem.spacing[size],
    }),
    marginVertical: (size: keyof typeof DesignSystem.spacing) => ({
      marginVertical: DesignSystem.spacing[size],
    }),

    // Padding utilities
    paddingTop: (size: keyof typeof DesignSystem.spacing) => ({
      paddingTop: DesignSystem.spacing[size],
    }),
    paddingBottom: (size: keyof typeof DesignSystem.spacing) => ({
      paddingBottom: DesignSystem.spacing[size],
    }),
    paddingHorizontal: (size: keyof typeof DesignSystem.spacing) => ({
      paddingHorizontal: DesignSystem.spacing[size],
    }),
    paddingVertical: (size: keyof typeof DesignSystem.spacing) => ({
      paddingVertical: DesignSystem.spacing[size],
    }),
  },
};

/**
 * Style Utility Functions
 */
export const StyleUtils = {
  /**
   * Create optimized styles with caching
   * @param styles Object containing style definitions
   * @returns StyleSheet object
   */
  createComponentStyles: <T extends StyleVariant>(styles: T): T => {
    return StyleSheet.create(styles) as T;
  },

  /**
   * Compose multiple styles safely
   * @param styles Array of style objects to combine
   * @returns Combined style object
   */
  compose: (...styles: (ViewStyle | TextStyle | undefined)[]): ViewStyle | TextStyle => {
    return Object.assign({}, ...styles.filter(Boolean));
  },

  /**
   * Create responsive styles based on screen width
   * @param small Style for small screens (< 600px)
   * @param large Style for large screens (>= 600px)
   * @returns Responsive style object
   */
  responsive: (
    small: ViewStyle | TextStyle,
    large: ViewStyle | TextStyle
  ): ViewStyle | TextStyle => {
    return screenWidth >= 600 ? large : small;
  },

  /**
   * Create styles with theme variants
   * @param baseStyle Base style object
   * @param variants Object with variant styles
   * @returns Function that returns styled component based on variant
   */
  createVariants: <T extends string>(
    baseStyle: ViewStyle | TextStyle,
    variants: Record<T, ViewStyle | TextStyle>
  ) => {
    return (variant?: T) => {
      if (!variant || !variants[variant]) return baseStyle;
      return StyleUtils.compose(baseStyle, variants[variant]);
    };
  },

  /**
   * Create conditional styles
   * @param condition Boolean condition
   * @param trueStyle Style to apply when true
   * @param falseStyle Style to apply when false (optional)
   * @returns Conditional style object
   */
  conditional: (
    condition: boolean,
    trueStyle: ViewStyle | TextStyle,
    falseStyle?: ViewStyle | TextStyle
  ): ViewStyle | TextStyle => {
    return condition ? trueStyle : (falseStyle || {});
  },

  /**
   * Create shadow styles with consistent elevation
   * @param elevation Elevation level (1-5)
   * @returns Shadow style object
   */
  elevation: (elevation: 1 | 2 | 3 | 4 | 5): ViewStyle => {
    const shadows = {
      1: {
        elevation: 2,
        shadowColor: DesignSystem.colors.neutral.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.18,
        shadowRadius: 1.0,
      },
      2: {
        elevation: 4,
        shadowColor: DesignSystem.colors.neutral.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.20,
        shadowRadius: 1.41,
      },
      3: {
        elevation: 6,
        shadowColor: DesignSystem.colors.neutral.black,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
      },
      4: {
        elevation: 8,
        shadowColor: DesignSystem.colors.neutral.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,
      },
      5: {
        elevation: 12,
        shadowColor: DesignSystem.colors.neutral.black,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.37,
        shadowRadius: 7.49,
      },
    };

    return shadows[elevation];
  },
};

/**
 * Pre-composed Common Styles
 * Ready-to-use combinations for frequent patterns
 */
export const QuickStyles = StyleUtils.createComponentStyles({
  // Full screen containers
  screenContainer: CommonStyles.layouts.container,
  screenWithGradient: CommonStyles.layouts.backgroundGradient,
  screenContent: CommonStyles.layouts.content,
  
  // Cards
  contentCard: CommonStyles.cards.content,
  centeredCard: CommonStyles.cards.centered,
  
  // Buttons
  primaryButton: CommonStyles.buttons.primary,
  secondaryButton: CommonStyles.buttons.secondary,
  
  // Form elements
  formContainer: CommonStyles.forms.container,
  formInput: CommonStyles.forms.input,
  formTitle: CommonStyles.forms.title,
  
  // Text elements
  pageTitle: CommonStyles.text.pageTitle,
  sectionHeading: CommonStyles.text.sectionHeading,
  bodyText: CommonStyles.text.body,
  
  // States
  loadingState: CommonStyles.states.loading,
  emptyState: CommonStyles.states.empty,
});

/**
 * Performance Optimizations
 */
export const StyleCache = new Map<string, any>();

export const createCachedStyles = <T extends StyleVariant>(
  key: string,
  styleFactory: () => T
): T => {
  if (StyleCache.has(key)) {
    return StyleCache.get(key);
  }
  
  const styles = StyleUtils.createComponentStyles(styleFactory());
  StyleCache.set(key, styles);
  return styles;
};
