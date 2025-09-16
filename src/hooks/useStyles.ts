/**
 * useStyles Hook - Optimized styling with composition and caching
 * 
 * This hook provides:
 * - Type-safe style composition
 * - Automatic caching for performance
 * - Conditional styling support
 * - Responsive utilities
 * 
 * Usage Examples:
 * 
 * // Basic usage with common styles
 * const styles = useStyles({
 *   container: 'screenContainer',
 *   card: 'contentCard'
 * });
 * 
 * // Custom styles mixed with common styles
 * const styles = useStyles({
 *   container: 'screenContainer',
 *   customCard: {
 *     ...CommonStyles.cards.content,
 *     backgroundColor: 'red'
 *   }
 * });
 * 
 * // Conditional styles
 * const styles = useStyles({
 *   button: (theme) => StyleUtils.conditional(
 *     isPressed,
 *     CommonStyles.buttons.primary,
 *     CommonStyles.buttons.secondary
 *   )
 * });
 */

import { useMemo } from 'react';
import { StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { CommonStyles, StyleUtils, QuickStyles, createCachedStyles } from '../theme/StyleUtilities';
import { DesignSystem } from '../theme/DesignSystem';

// Type definitions for style references
type QuickStyleKeys = keyof typeof QuickStyles;
type StyleValue = ViewStyle | TextStyle | QuickStyleKeys | ((utils: typeof StyleUtils) => ViewStyle | TextStyle);
type StyleDefinition = {
  [key: string]: StyleValue;
};

/**
 * Custom hook for creating optimized, reusable styles
 */
export const useStyles = <T extends StyleDefinition>(
  styleDefinition: T | (() => T),
  dependencies: any[] = []
): StyleSheet.NamedStyles<{[K in keyof T]: ViewStyle | TextStyle}> => {
  return useMemo(() => {
    const definition = typeof styleDefinition === 'function' ? styleDefinition() : styleDefinition;
    
    // Process style definitions
    const processedStyles: { [K in keyof T]: ViewStyle | TextStyle } = {} as any;
    
    Object.entries(definition).forEach(([key, value]) => {
      if (typeof value === 'string' && value in QuickStyles) {
        // Use quick style reference
        processedStyles[key as keyof T] = QuickStyles[value as QuickStyleKeys];
      } else if (typeof value === 'function') {
        // Execute style function with utilities
        processedStyles[key as keyof T] = value(StyleUtils);
      } else {
        // Use direct style object
        processedStyles[key as keyof T] = value as ViewStyle | TextStyle;
      }
    });
    
    return StyleSheet.create(processedStyles);
  }, dependencies);
};

/**
 * Hook for creating cached styles with a unique key
 */
export const useCachedStyles = <T extends StyleDefinition>(
  key: string,
  styleDefinition: T | (() => T),
  dependencies: any[] = []
): StyleSheet.NamedStyles<{[K in keyof T]: ViewStyle | TextStyle}> => {
  return useMemo(() => {
    const cacheKey = `${key}_${JSON.stringify(dependencies)}`;
    
    return createCachedStyles(cacheKey, () => {
      const definition = typeof styleDefinition === 'function' ? styleDefinition() : styleDefinition;
      const processedStyles: { [K in keyof T]: ViewStyle | TextStyle } = {} as any;
      
      Object.entries(definition).forEach(([styleKey, value]) => {
        if (typeof value === 'string' && value in QuickStyles) {
          processedStyles[styleKey as keyof T] = QuickStyles[value as QuickStyleKeys];
        } else if (typeof value === 'function') {
          processedStyles[styleKey as keyof T] = value(StyleUtils);
        } else {
          processedStyles[styleKey as keyof T] = value as ViewStyle | TextStyle;
        }
      });
      
      return processedStyles;
    });
  }, dependencies);
};

/**
 * Hook for theme-aware responsive styles
 */
export const useResponsiveStyles = <T extends StyleDefinition>(
  smallStyles: T,
  largeStyles?: Partial<T>
): StyleSheet.NamedStyles<{[K in keyof T]: ViewStyle | TextStyle}> => {
  return useMemo(() => {
    const processedStyles: { [K in keyof T]: ViewStyle | TextStyle } = {} as any;
    
    Object.keys(smallStyles).forEach((key) => {
      const smallStyle = smallStyles[key as keyof T];
      const largeStyle = largeStyles?.[key as keyof T];
      
      if (largeStyle) {
        processedStyles[key as keyof T] = StyleUtils.responsive(
          typeof smallStyle === 'string' ? QuickStyles[smallStyle as QuickStyleKeys] : smallStyle as ViewStyle | TextStyle,
          typeof largeStyle === 'string' ? QuickStyles[largeStyle as QuickStyleKeys] : largeStyle as ViewStyle | TextStyle
        );
      } else {
        processedStyles[key as keyof T] = typeof smallStyle === 'string' 
          ? QuickStyles[smallStyle as QuickStyleKeys] 
          : smallStyle as ViewStyle | TextStyle;
      }
    });
    
    return StyleSheet.create(processedStyles);
  }, [smallStyles, largeStyles]);
};

/**
 * Predefined Style Compositions for Common Patterns
 */
export const StyleCompositions = {
  // Screen with gradient background and content
  screenWithGradient: () => useStyles({
    container: 'screenContainer',
    gradient: 'screenWithGradient',
    content: 'screenContent',
  }),

  // Form screen layout
  formScreen: () => useStyles({
    container: 'screenContainer',
    gradient: 'screenWithGradient',
    content: 'screenContent',
    form: 'formContainer',
    title: 'formTitle',
    input: 'formInput',
    button: 'primaryButton',
  }),

  // List screen layout
  listScreen: () => useStyles({
    container: 'screenContainer',
    content: 'screenContent',
    listItem: {
      ...CommonStyles.listItems.base,
    },
    listTitle: {
      ...CommonStyles.listItems.title,
    },
    listSubtitle: {
      ...CommonStyles.listItems.subtitle,
    },
  }),

  // Card-based content screen
  cardScreen: () => useStyles({
    container: 'screenContainer',
    content: 'screenContent',
    card: 'contentCard',
    title: 'pageTitle',
    body: 'bodyText',
  }),

  // Auth screen layout
  authScreen: () => useStyles({
    container: 'screenContainer',
    gradient: 'screenWithGradient',
    keyboardView: {
      ...CommonStyles.layouts.keyboardView,
    },
    scrollContent: {
      ...CommonStyles.layouts.scrollContent,
    },
    card: 'centeredCard',
    formContainer: {
      ...CommonStyles.forms.container,
    },
    title: 'formTitle',
    input: 'formInput',
    inputContainer: {
      ...CommonStyles.forms.inputContainer,
    },
    inputIcon: {
      ...CommonStyles.forms.inputIcon,
    },
    button: 'primaryButton',
    linkText: {
      ...CommonStyles.text.link,
    },
    // Additional auth-specific styles
    contentCard: {
      ...CommonStyles.cards.centered,
      width: '100%',
      maxWidth: 400,
    },
    formTitle: {
      ...CommonStyles.text.pageTitle,
      fontSize: 24,
      fontWeight: '700',
      marginBottom: DesignSystem.spacing.lg,
    },
    eyeIcon: {
      ...CommonStyles.forms.inputIcon,
    },
    loginButton: {
      ...CommonStyles.buttons.primary,
      width: '100%',
    },
    loginButtonText: {
      ...CommonStyles.text.buttonText,
      fontSize: 16,
      fontWeight: '700',
    },
    forgotPassword: {
      marginTop: DesignSystem.spacing.md,
      alignSelf: 'center',
    },
    forgotPasswordText: {
      ...CommonStyles.text.link,
      fontSize: 14,
    },
    registerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: DesignSystem.spacing.lg,
    },
    registerText: {
      ...CommonStyles.text.body,
      color: 'white',
    },
    registerLink: {
      ...CommonStyles.text.link,
      color: 'white',
      fontWeight: '600',
    },
  }),
};

/**
 * Style Variants for common components
 */
export const createButtonVariants = () => {
  return StyleUtils.createVariants(
    CommonStyles.buttons.primary,
    {
      primary: CommonStyles.buttons.primary,
      secondary: CommonStyles.buttons.secondary,
      outline: CommonStyles.buttons.outline,
      text: CommonStyles.buttons.text,
    }
  );
};

export const createCardVariants = () => {
  return StyleUtils.createVariants(
    CommonStyles.cards.base,
    {
      base: CommonStyles.cards.base,
      content: CommonStyles.cards.content,
      centered: CommonStyles.cards.centered,
      compact: CommonStyles.cards.compact,
    }
  );
};

export const createTextVariants = () => {
  return StyleUtils.createVariants(
    CommonStyles.text.body,
    {
      title: CommonStyles.text.pageTitle,
      heading: CommonStyles.text.sectionHeading,
      body: CommonStyles.text.body,
      caption: CommonStyles.text.caption,
      link: CommonStyles.text.link,
      button: CommonStyles.text.buttonText,
      error: CommonStyles.text.error,
      success: CommonStyles.text.success,
    }
  );
};

/**
 * Development utilities
 */
export const DevStyles = {
  // Debug border for layout debugging
  debug: {
    borderWidth: 1,
    borderColor: 'red',
  } as ViewStyle,

  // Grid overlay for alignment
  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    pointerEvents: 'none',
  } as ViewStyle,
};
