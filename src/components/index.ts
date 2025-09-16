/**
 * BrainFit Components - Main Export Index
 * Clean imports for all BrainFit Society components
 */

// UI Components (from UI folder)
export * from './UI';

// Layout Components
// BrainFit Society - Clean Component Architecture
// Organized component exports by category

// Layout Components - Main app structure
export * from './layout';

// Feedback Components - User feedback and status
export * from './feedback';

// Form Components - Input fields and validation
export * from './forms';

// Business Components - App-specific logic
export * from './business';

// Common Components - Shared utilities
export * from './common';

// UI Components - Design system elements
export * from './UI';

// Legacy exports for backward compatibility - TODO: Remove after migration
export { default as AppHeader } from './layout/AppHeader';
export { default as MainLayout } from './layout/MainLayout';
export { default as BrandHeader } from './layout/BrandHeader';
export { default as AppSnackbar } from './feedback/AppSnackbar';
export { default as GlobalSnackbar } from './feedback/GlobalSnackbar';
export { default as LoadingComponents } from './feedback/LoadingComponents';
export { default as FormField } from './forms/FormField';
export { default as ThemedTextInput } from './forms/ThemedTextInput';
