/**
 * Fluent UI token mapping
 * @module lib/fluent/tokens
 *
 * Maps Tailwind CSS custom colors to Fluent UI design tokens
 * for consistent theming across the application.
 */

/**
 * Tailwind to Fluent token mapping
 */
export const tailwindToFluentTokens = {
  // Military green colors
  'military-green': {
    background: 'var(--colorBrandBackground)',
    foreground: 'var(--colorBrandForeground1)',
    border: 'var(--colorBrandStroke1)',
  },
  'military-green-dark': {
    background: 'var(--colorBrandBackgroundPressed)',
    foreground: 'var(--colorBrandForeground2)',
  },
  'military-green-light': {
    background: 'var(--colorBrandBackgroundHover)',
    foreground: 'var(--colorBrandForeground1)',
  },

  // Olive colors
  olive: {
    background: 'var(--colorPaletteOliveBackground1)',
    foreground: 'var(--colorPaletteOliveForeground1)',
    border: 'var(--colorPaletteOliveBorder1)',
  },

  // Neutral/surface colors
  'light-beige': {
    background: 'var(--colorNeutralBackground2)',
    foreground: 'var(--colorNeutralForeground2)',
  },

  // Status colors
  success: {
    background: 'var(--colorStatusSuccessBackground1)',
    foreground: 'var(--colorStatusSuccessForeground1)',
    border: 'var(--colorStatusSuccessBorder1)',
  },
  warning: {
    background: 'var(--colorStatusWarningBackground1)',
    foreground: 'var(--colorStatusWarningForeground1)',
    border: 'var(--colorStatusWarningBorder1)',
  },
  danger: {
    background: 'var(--colorStatusDangerBackground1)',
    foreground: 'var(--colorStatusDangerForeground1)',
    border: 'var(--colorStatusDangerBorder1)',
  },
} as const;

/**
 * Type for token categories
 */
export type TokenCategory = keyof typeof tailwindToFluentTokens;

/**
 * Type for token properties
 */
export type TokenProperty = 'background' | 'foreground' | 'border';

/**
 * Get Fluent token value
 *
 * @param {TokenCategory} category - Token category
 * @param {TokenProperty} property - Token property
 * @returns {string} CSS variable value
 */
export const getToken = (
  category: TokenCategory,
  property: TokenProperty
): string => {
  const categoryTokens = tailwindToFluentTokens[category];
  return categoryTokens[property] ?? '';
};

/**
 * CSS custom properties for direct use in styles
 */
export const cssCustomProperties = {
  // Brand
  '--color-military-green': '#1f3d2b',
  '--color-military-green-dark': '#0f1f15',
  '--color-military-green-light': '#2f5b41',
  '--color-olive': '#2d4f12',
  '--color-olive-light': '#406f1a',
  '--color-light-beige': '#f5f5f0',

  // Semantic mappings to Fluent tokens
  '--token-primary': 'var(--colorBrandBackground)',
  '--token-primary-hover': 'var(--colorBrandBackgroundHover)',
  '--token-primary-pressed': 'var(--colorBrandBackgroundPressed)',
  '--token-surface': 'var(--colorNeutralBackground1)',
  '--token-surface-secondary': 'var(--colorNeutralBackground2)',
  '--token-text': 'var(--colorNeutralForeground1)',
  '--token-text-secondary': 'var(--colorNeutralForeground2)',
} as const;
