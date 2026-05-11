'use client';

import React, { useCallback } from 'react';

/**
 * Props for SkipLink component
 */
interface SkipLinkProps {
  readonly targetId?: string;
  readonly label?: string;
}

/**
 * SkipLink component
 *
 * Provides a "skip to main content" link for keyboard users.
 * Essential for WCAG 2.1 compliance.
 *
 * @param {SkipLinkProps} props - Component props
 * @returns {JSX.Element} Skip link
 */
export const SkipLink: React.FC<SkipLinkProps> = ({
  targetId = 'main-content',
  label = 'Skip to main content',
}: SkipLinkProps): JSX.Element => {
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>): void => {
      event.preventDefault();
      const target = document.getElementById(targetId);
      if (target) {
        target.tabIndex = -1;
        target.focus();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [targetId]
  );

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-military-green focus:px-4 focus:py-2 focus:rounded focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-military-green"
    >
      {label}
    </a>
  );
};

export default SkipLink;
