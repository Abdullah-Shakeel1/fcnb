/**
 * Accessibility utilities exports
 * @module lib/a11y
 */

export {
  useAnnounce,
  useFocusTrap,
  useKeyboardShortcuts,
  usePrefersReducedMotion,
  useSkipLink,
} from './hooks';

export {
  ariaLabels,
  createExpandableAria,
  createExpandableContentAria,
  FOCUSABLE_SELECTOR,
  generateAriaId,
  getContrastRatio,
  getFocusableElements,
  isFocusable,
  meetsContrastStandard,
  testIds,
} from './utils';
