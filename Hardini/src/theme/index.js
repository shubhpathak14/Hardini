import {MD3LightTheme, MD3DarkTheme} from 'react-native-paper';

// Custom colors for Hardini app
const hardiniColors = {
  primary: '#2E7D32', // Green - represents agriculture
  primaryVariant: '#1B5E20',
  secondary: '#FF8F00', // Orange - represents harvest
  secondaryVariant: '#F57C00',
  tertiary: '#1976D2', // Blue - represents water/irrigation
  tertiaryVariant: '#1565C0',
  
  // Background colors
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceVariant: '#F5F5F5',
  
  // Text colors
  onPrimary: '#FFFFFF',
  onSecondary: '#FFFFFF',
  onTertiary: '#FFFFFF',
  onBackground: '#212121',
  onSurface: '#212121',
  onSurfaceVariant: '#757575',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Agriculture specific colors
  soil: '#8D6E63',
  crop: '#8BC34A',
  water: '#03A9F4',
  sun: '#FFC107',
  
  // Marketplace colors
  price: '#E91E63',
  discount: '#9C27B0',
  trending: '#FF5722',
  
  // Reels colors
  reelsPrimary: '#E91E63',
  reelsSecondary: '#9C27B0',
  
  // Border and divider colors
  outline: '#E0E0E0',
  outlineVariant: '#BDBDBD',
  
  // Shadow colors
  shadow: '#000000',
  scrim: '#000000',
  
  // Overlay colors
  surfaceDim: '#F5F5F5',
  surfaceBright: '#FFFFFF',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#FAFAFA',
  surfaceContainer: '#F0F0F0',
  surfaceContainerHigh: '#E8E8E8',
  surfaceContainerHighest: '#E0E0E0',
};

// Light theme
export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...hardiniColors,
    // Override specific MD3 colors
    primary: hardiniColors.primary,
    primaryContainer: hardiniColors.primaryVariant,
    secondary: hardiniColors.secondary,
    secondaryContainer: hardiniColors.secondaryVariant,
    tertiary: hardiniColors.tertiary,
    tertiaryContainer: hardiniColors.tertiaryVariant,
    background: hardiniColors.background,
    surface: hardiniColors.surface,
    surfaceVariant: hardiniColors.surfaceVariant,
    onPrimary: hardiniColors.onPrimary,
    onSecondary: hardiniColors.onSecondary,
    onTertiary: hardiniColors.onTertiary,
    onBackground: hardiniColors.onBackground,
    onSurface: hardiniColors.onSurface,
    onSurfaceVariant: hardiniColors.onSurfaceVariant,
    outline: hardiniColors.outline,
    outlineVariant: hardiniColors.outlineVariant,
    error: hardiniColors.error,
    errorContainer: '#FFEBEE',
    onError: '#FFFFFF',
    onErrorContainer: '#B71C1C',
    success: hardiniColors.success,
    warning: hardiniColors.warning,
    info: hardiniColors.info,
  },
  // Custom properties
  roundness: 12,
  animation: {
    scale: 1.0,
  },
};

// Dark theme
export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    // Dark variants of hardini colors
    primary: '#4CAF50',
    primaryContainer: '#2E7D32',
    secondary: '#FFB74D',
    secondaryContainer: '#FF8F00',
    tertiary: '#64B5F6',
    tertiaryContainer: '#1976D2',
    background: '#121212',
    surface: '#1E1E1E',
    surfaceVariant: '#2D2D2D',
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onTertiary: '#000000',
    onBackground: '#FFFFFF',
    onSurface: '#FFFFFF',
    onSurfaceVariant: '#BDBDBD',
    outline: '#424242',
    outlineVariant: '#616161',
    error: '#EF5350',
    errorContainer: '#B71C1C',
    onError: '#000000',
    onErrorContainer: '#FFCDD2',
    success: '#66BB6A',
    warning: '#FFB74D',
    info: '#64B5F6',
  },
  roundness: 12,
  animation: {
    scale: 1.0,
  },
};

// Default theme (light)
export const theme = lightTheme;

// Spacing scale
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

// Typography scale
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  },
  h6: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  body1: {
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: 'normal',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: 16,
  },
  button: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    textTransform: 'uppercase',
  },
  overline: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 16,
    textTransform: 'uppercase',
  },
};

// Border radius
export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 50,
};

// Shadows
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6.27,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10.32,
    elevation: 8,
  },
};

// Animation durations
export const animation = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 800,
};

// Z-index scale
export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  toast: 1080,
};

export default {
  lightTheme,
  darkTheme,
  theme,
  spacing,
  typography,
  borderRadius,
  shadows,
  animation,
  zIndex,
};
