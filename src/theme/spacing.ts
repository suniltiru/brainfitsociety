/**
 * Enterprise Design System - Spacing & Layout
 * 
 * Professional spacing system with consistent rhythm,
 * layout utilities, and responsive design tokens.
 */

// Base Spacing Unit (4px grid system)
const BASE_UNIT = 4;

// Spacing Scale - Consistent Rhythm
export const SpacingScale = {
  0: 0,
  1: BASE_UNIT * 1,      // 4px
  2: BASE_UNIT * 2,      // 8px
  3: BASE_UNIT * 3,      // 12px
  4: BASE_UNIT * 4,      // 16px
  5: BASE_UNIT * 5,      // 20px
  6: BASE_UNIT * 6,      // 24px
  7: BASE_UNIT * 7,      // 28px
  8: BASE_UNIT * 8,      // 32px
  10: BASE_UNIT * 10,    // 40px
  12: BASE_UNIT * 12,    // 48px
  14: BASE_UNIT * 14,    // 56px
  16: BASE_UNIT * 16,    // 64px
  20: BASE_UNIT * 20,    // 80px
  24: BASE_UNIT * 24,    // 96px
  28: BASE_UNIT * 28,    // 112px
  32: BASE_UNIT * 32,    // 128px
  36: BASE_UNIT * 36,    // 144px
  40: BASE_UNIT * 40,    // 160px
  44: BASE_UNIT * 44,    // 176px
  48: BASE_UNIT * 48,    // 192px
  52: BASE_UNIT * 52,    // 208px
  56: BASE_UNIT * 56,    // 224px
  60: BASE_UNIT * 60,    // 240px
  64: BASE_UNIT * 64,    // 256px
  72: BASE_UNIT * 72,    // 288px
  80: BASE_UNIT * 80,    // 320px
  96: BASE_UNIT * 96     // 384px
} as const;

// Semantic Spacing - Context-Based
export const SpacingTokens = {
  // Component Internal Spacing
  componentXs: SpacingScale[1],    // 4px
  componentSm: SpacingScale[2],    // 8px
  componentMd: SpacingScale[4],    // 16px
  componentLg: SpacingScale[6],    // 24px
  componentXl: SpacingScale[8],    // 32px
  
  // Layout Spacing
  layoutXs: SpacingScale[4],       // 16px
  layoutSm: SpacingScale[6],       // 24px
  layoutMd: SpacingScale[8],       // 32px
  layoutLg: SpacingScale[12],      // 48px
  layoutXl: SpacingScale[16],      // 64px
  layoutXxl: SpacingScale[24],     // 96px
  
  // Container Padding
  containerXs: SpacingScale[4],    // 16px
  containerSm: SpacingScale[5],    // 20px
  containerMd: SpacingScale[6],    // 24px
  containerLg: SpacingScale[8],    // 32px
  containerXl: SpacingScale[10],   // 40px
  
  // Section Spacing
  sectionXs: SpacingScale[8],      // 32px
  sectionSm: SpacingScale[12],     // 48px
  sectionMd: SpacingScale[16],     // 64px
  sectionLg: SpacingScale[24],     // 96px
  sectionXl: SpacingScale[32],     // 128px
  
  // Form Spacing
  formFieldGap: SpacingScale[4],   // 16px
  formSectionGap: SpacingScale[8], // 32px
  formLabelGap: SpacingScale[2],   // 8px
  formHelperGap: SpacingScale[1],  // 4px
  
  // Button Spacing
  buttonPaddingXs: SpacingScale[2],  // 8px
  buttonPaddingSm: SpacingScale[3],  // 12px
  buttonPaddingMd: SpacingScale[4],  // 16px
  buttonPaddingLg: SpacingScale[6],  // 24px
  buttonPaddingXl: SpacingScale[8],  // 32px
  
  // Card/Surface Spacing
  cardPaddingXs: SpacingScale[4],  // 16px
  cardPaddingSm: SpacingScale[5],  // 20px
  cardPaddingMd: SpacingScale[6],  // 24px
  cardPaddingLg: SpacingScale[8],  // 32px
  cardPaddingXl: SpacingScale[10], // 40px
  
  // Grid/List Spacing
  gridGapXs: SpacingScale[2],      // 8px
  gridGapSm: SpacingScale[3],      // 12px
  gridGapMd: SpacingScale[4],      // 16px
  gridGapLg: SpacingScale[6],      // 24px
  gridGapXl: SpacingScale[8],      // 32px
} as const;

// Border Radius - Consistent Rounding
export const BorderRadius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
  
  // Semantic Radius
  button: 8,
  card: 12,
  input: 8,
  modal: 16,
  avatar: 9999,
  badge: 6
} as const;

// Border Width - Professional Strokes
export const BorderWidth = {
  0: 0,
  1: 1,
  2: 2,
  4: 4,
  8: 8,
  
  // Semantic Widths
  default: 1,
  thick: 2,
  focus: 2
} as const;

// Shadows - Elevation System
export const Shadows = {
  // No Shadow
  none: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0
  },
  
  // Small Shadow - Buttons, Cards
  sm: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    shadowColor: '#000000'
  },
  
  // Medium Shadow - Elevated Cards
  md: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    shadowColor: '#000000'
  },
  
  // Large Shadow - Modals, Dropdowns
  lg: {
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
    shadowColor: '#000000'
  },
  
  // Extra Large Shadow - Major Overlays
  xl: {
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 12,
    shadowColor: '#000000'
  },
  
  // Focused State Shadow
  focus: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 0,
    shadowColor: '#7C3AED' // Primary color
  }
} as const;

// Layout Dimensions - Common Sizes
export const Dimensions = {
  // Touch Targets - Accessibility Compliance
  touchTargetMin: 44,    // Minimum touch target size
  touchTargetComfortable: 48,
  touchTargetLarge: 56,
  
  // Form Elements
  inputHeight: 48,
  inputHeightSm: 40,
  inputHeightLg: 56,
  
  // Button Heights
  buttonHeightSm: 32,
  buttonHeightMd: 40,
  buttonHeightLg: 48,
  buttonHeightXl: 56,
  
  // Avatar Sizes
  avatarXs: 24,
  avatarSm: 32,
  avatarMd: 40,
  avatarLg: 48,
  avatarXl: 64,
  avatarXxl: 96,
  
  // Icon Sizes
  iconXs: 12,
  iconSm: 16,
  iconMd: 20,
  iconLg: 24,
  iconXl: 32,
  iconXxl: 40,
  
  // Header Heights
  headerHeight: 56,
  headerHeightLarge: 64,
  
  // Tab Bar Height
  tabBarHeight: 60,
  
  // Safe Area Spacing
  safeAreaTop: 44,      // iOS status bar + notch
  safeAreaBottom: 34,   // iOS home indicator
  
  // Modal/Screen Dimensions
  modalMaxWidth: 400,
  modalMaxHeight: 600,
  
  // Content Max Widths
  contentMaxWidth: 480,
  readingMaxWidth: 680
} as const;

// Z-Index Layers - Stacking Order
export const ZIndex = {
  base: 0,
  background: -1,
  content: 1,
  sticky: 10,
  header: 100,
  dropdown: 200,
  overlay: 300,
  modal: 400,
  popover: 500,
  tooltip: 600,
  toast: 700,
  loader: 800,
  debug: 9999
} as const;

// Layout Utilities - Common Patterns
export const LayoutUtils = {
  // Flex Utilities
  flex1: { flex: 1 },
  flexRow: { flexDirection: 'row' as const },
  flexColumn: { flexDirection: 'column' as const },
  flexCenter: { 
    justifyContent: 'center' as const, 
    alignItems: 'center' as const 
  },
  flexBetween: { 
    justifyContent: 'space-between' as const, 
    alignItems: 'center' as const 
  },
  flexStart: { 
    justifyContent: 'flex-start' as const, 
    alignItems: 'center' as const 
  },
  flexEnd: { 
    justifyContent: 'flex-end' as const, 
    alignItems: 'center' as const 
  },
  
  // Absolute Positioning
  absoluteFill: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  
  absoluteCenter: {
    position: 'absolute' as const,
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }]
  },
  
  // Container Styles
  container: {
    flex: 1,
    paddingHorizontal: SpacingTokens.containerMd
  },
  
  screenContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  
  safeContainer: {
    flex: 1,
    paddingTop: SpacingTokens.layoutMd,
    paddingBottom: SpacingTokens.layoutMd
  }
} as const;

export default {
  SpacingScale,
  SpacingTokens,
  BorderRadius,
  BorderWidth,
  Shadows,
  Dimensions,
  ZIndex,
  LayoutUtils
};
