/**
 * Accessibility hooks
 * @module lib/a11y/hooks
 *
 * Custom hooks for accessibility features like focus management,
 * keyboard navigation, and screen reader announcements.
 */

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Hook to manage focus within a container
 * Useful for modals, dropdowns, and navigation menus
 *
 * @returns {Object} Focus management utilities
 */
export const useFocusTrap = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [isActive, setIsActive] = useState(false);

  const activate = useCallback(() => {
    setIsActive(true);
    // Focus first focusable element
    const container = containerRef.current;
    if (container) {
      const focusableElements = container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      firstElement?.focus();
    }
  }, []);

  const deactivate = useCallback(() => {
    setIsActive(false);
  }, []);

  useEffect(() => {
    if (!isActive) return;

    const container = containerRef.current;
    if (!container) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      const focusableElements = container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      // Shift + Tab
      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement?.focus();
          event.preventDefault();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          firstElement?.focus();
          event.preventDefault();
        }
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    return () => container.removeEventListener('keydown', handleKeyDown);
  }, [isActive]);

  return { containerRef, activate, deactivate, isActive };
};

/**
 * Hook to announce messages to screen readers
 * Uses ARIA live regions for dynamic content updates
 *
 * @returns {Function} Announce function
 */
export const useAnnounce = () => {
  const [announcement, setAnnouncement] = useState('');
  const [priority, setPriority] = useState<'polite' | 'assertive'>('polite');

  const announce = useCallback(
    (message: string, announcePriority: 'polite' | 'assertive' = 'polite') => {
      setAnnouncement(message);
      setPriority(announcePriority);
    },
    []
  );

  const LiveRegion = useCallback(() => {
    return (
      <div
        aria-live={priority}
        aria-atomic="true"
        className="sr-only"
        data-testid="live-region"
      >
        {announcement}
      </div>
    );
  }, [announcement, priority]);

  return { announce, LiveRegion };
};

/**
 * Hook to manage keyboard shortcuts
 *
 * @param {Record<string, () => void>} shortcuts - Key combinations and handlers
 * @param {boolean} enabled - Whether shortcuts are active
 */
export const useKeyboardShortcuts = (
  shortcuts: Record<string, () => void>,
  enabled = true
) => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = [
        event.ctrlKey ? 'Ctrl+' : '',
        event.altKey ? 'Alt+' : '',
        event.shiftKey ? 'Shift+' : '',
        event.metaKey ? 'Meta+' : '',
        event.key,
      ].join('');

      const handler = shortcuts[key];
      if (handler) {
        event.preventDefault();
        handler();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts, enabled]);
};

/**
 * Hook to check if user prefers reduced motion
 * Respects user's accessibility preferences
 *
 * @returns {boolean} Whether reduced motion is preferred
 */
export const usePrefersReducedMotion = (): boolean => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
};

/**
 * Hook to manage skip link focus
 * Ensures focus moves correctly to main content
 */
export const useSkipLink = (mainContentId: string) => {
  const handleSkip = useCallback(() => {
    const mainContent = document.getElementById(mainContentId);
    if (mainContent) {
      mainContent.tabIndex = -1;
      mainContent.focus();
      mainContent.scrollIntoView({ behavior: 'smooth' });
    }
  }, [mainContentId]);

  return { handleSkip };
};
