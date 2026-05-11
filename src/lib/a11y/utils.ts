/**
 * Accessibility utilities
 * @module lib/a11y/utils
 *
 * Helper functions for accessibility compliance and testing.
 */

/**
 * Generate unique ID for ARIA attributes
 * Ensures no ID conflicts in the application
 *
 * @param {string} prefix - ID prefix
 * @returns {string} Unique ID
 */
export const generateAriaId = (prefix: string): string => {
  const random = Math.random().toString(36).substring(2, 9);
  return `${prefix}-${random}`;
};

/**
 * Validate color contrast ratio
 * WCAG 2.1 AA requires 4.5:1 for normal text, 3:1 for large text
 *
 * @param {string} foreground - Foreground color (hex)
 * @param {string} background - Background color (hex)
 * @returns {number} Contrast ratio
 */
export const getContrastRatio = (foreground: string, background: string): number => {
  const getLuminance = (hex: string): number => {
    const rgb = hex
      .replace('#', '')
      .match(/.{2}/g)
      ?.map((x) => {
        const n = parseInt(x, 16) / 255;
        return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
      }) ?? [0, 0, 0];

    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };

  const l1 = getLuminance(foreground);
  const l2 = getLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * Check if contrast meets WCAG AA standards
 *
 * @param {string} foreground - Foreground color
 * @param {string} background - Background color
 * @param {boolean} isLargeText - Whether text is large (18pt+ or 14pt+ bold)
 * @returns {boolean} Whether contrast passes
 */
export const meetsContrastStandard = (
  foreground: string,
  background: string,
  isLargeText = false
): boolean => {
  const ratio = getContrastRatio(foreground, background);
  const minRatio = isLargeText ? 3 : 4.5;
  return ratio >= minRatio;
};

/**
 * Create ARIA attributes for expandable components
 * (accordions, dropdowns, etc.)
 *
 * @param {string} id - Component ID
 * @param {boolean} isExpanded - Whether component is expanded
 * @returns {Object} ARIA attributes object
 */
export const createExpandableAria = (
  id: string,
  isExpanded: boolean
): Record<string, string | boolean> => ({
  'aria-expanded': isExpanded,
  'aria-controls': `${id}-content`,
  id: `${id}-trigger`,
});

/**
 * Create ARIA attributes for expandable content
 *
 * @param {string} id - Component ID
 * @returns {Object} ARIA attributes object
 */
export const createExpandableContentAria = (id: string): Record<string, string> => ({
  id: `${id}-content`,
  role: 'region',
  'aria-labelledby': `${id}-trigger`,
});

/**
 * Focusable selector string
 * Used to find all focusable elements within a container
 */
export const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  'a[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Get all focusable elements within a container
 *
 * @param {HTMLElement} container - Container element
 * @returns {HTMLElement[]} Array of focusable elements
 */
export const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR));
};

/**
 * Check if element is focusable
 *
 * @param {Element} element - Element to check
 * @returns {boolean} Whether element is focusable
 */
export const isFocusable = (element: Element): boolean => {
  return element.matches(FOCUSABLE_SELECTOR);
};

/**
 * Accessibility test IDs for testing purposes
 */
export const testIds = {
  skipLink: 'skip-to-content',
  liveRegion: 'live-region',
  focusTrap: 'focus-trap',
} as const;

/**
 * ARIA labels for common UI patterns
 */
export const ariaLabels = {
  close: 'Close',
  open: 'Open',
  expand: 'Expand',
  collapse: 'Collapse',
  loading: 'Loading',
  menu: 'Menu',
  navigation: 'Main navigation',
  search: 'Search',
  required: 'Required',
  optional: 'Optional',
  error: 'Error',
  success: 'Success',
  warning: 'Warning',
  info: 'Information',
} as const;
