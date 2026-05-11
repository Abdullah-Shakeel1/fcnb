/**
 * Fluent UI theme configuration
 * @module lib/fluent/theme
 *
 * Custom theme configuration mapping military design system
 * to Fluent UI v9 design tokens.
 */

import {
  createLightTheme,
  createDarkTheme,
  type BrandVariants,
  type Theme,
} from '@fluentui/react-theme';

/**
 * Military color palette based on existing Tailwind config
 * Maps to Fluent UI brand variants
 */
const militaryBrandColors: BrandVariants = {
  10: '#0f1f15', // Darkest military green
  20: '#1f3d2b',
  30: '#2f5b41',
  40: '#3f7957',
  50: '#4f976d',
  60: '#5fb583',
  70: '#6fd399',
  80: '#7ff1af',
  90: '#9ff5c5',
  100: '#bff9db',
  110: '#dffdf1',
  120: '#effef8',
  130: '#f7fffc',
  140: '#fbfffd',
  150: '#fdfffe',
  160: '#ffffff',
};

/**
 * Olive accent colors
 */
const oliveAccentColors: BrandVariants = {
  10: '#1a2f0a',
  20: '#2d4f12',
  30: '#406f1a',
  40: '#538f22',
  50: '#66af2a',
  60: '#79cf32',
  70: '#8cef3a',
  80: '#9fff52',
  90: '#b2ff6a',
  100: '#c5ff82',
  110: '#d8ff9a',
  120: '#ebffb2',
  130: '#f5ffd9',
  140: '#faffec',
  150: '#fdfff6',
  160: '#ffffff',
};

/**
 * Custom light theme with military colors
 */
export const militaryLightTheme: Theme = {
  ...createLightTheme(militaryBrandColors),
  // Override specific tokens for military aesthetic
  colorNeutralForeground1: '#1f3d2b',
  colorNeutralForeground2: '#3f7957',
  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground2: '#f5f5f0', // Light beige tint
  colorNeutralBackground3: '#ebebe5',
  colorNeutralStroke1: '#d4d4cf',
  colorNeutralStroke2: '#a3a39d',
  // Brand colors
  colorBrandForeground1: militaryBrandColors[60],
  colorBrandForeground2: militaryBrandColors[40],
  colorBrandBackground: militaryBrandColors[60],
  colorBrandBackgroundHover: militaryBrandColors[50],
  colorBrandBackgroundPressed: militaryBrandColors[40],
  // Status colors
  colorStatusSuccessBackground1: '#f0fdf4',
  colorStatusSuccessBackground2: '#dcfce7',
  colorStatusSuccessForeground1: '#166534',
  colorStatusSuccessBorder1: '#86efac',
  colorStatusWarningBackground1: '#fefce8',
  colorStatusWarningBackground2: '#fef9c3',
  colorStatusWarningForeground1: '#854d0e',
  colorStatusWarningBorder1: '#fde047',
  colorStatusDangerBackground1: '#fef2f2',
  colorStatusDangerBackground2: '#fee2e2',
  colorStatusDangerForeground1: '#991b1b',
  colorStatusDangerBorder1: '#fca5a5',
};

/**
 * Custom dark theme with military colors
 */
export const militaryDarkTheme: Theme = {
  ...createDarkTheme(militaryBrandColors),
  // Override for military dark mode
  colorNeutralForeground1: '#ffffff',
  colorNeutralForeground2: '#d4d4cf',
  colorNeutralBackground1: '#0f1f15',
  colorNeutralBackground2: '#1f3d2b',
  colorNeutralBackground3: '#2f5b41',
  colorNeutralStroke1: '#3f7957',
  colorNeutralStroke2: '#4f976d',
  // Brand colors
  colorBrandForeground1: militaryBrandColors[80],
  colorBrandForeground2: militaryBrandColors[100],
  colorBrandBackground: militaryBrandColors[50],
  colorBrandBackgroundHover: militaryBrandColors[60],
  colorBrandBackgroundPressed: militaryBrandColors[70],
};

/**
 * Map of available themes
 */
export const themes = {
  light: militaryLightTheme,
  dark: militaryDarkTheme,
} as const;

/**
 * Theme type
 */
export type ThemeName = keyof typeof themes;

/**
 * Get theme by name
 *
 * @param {ThemeName} name - Theme name
 * @returns {Theme} Fluent UI theme
 */
export const getTheme = (name: ThemeName): Theme => themes[name];
