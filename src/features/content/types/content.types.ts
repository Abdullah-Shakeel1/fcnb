/**
 * Content feature domain types
 * @module features/content/types
 */

import type { ReactNode } from 'react';

/**
 * Represents a life of valour item
 */
export interface ValourItem {
  readonly id: number;
  readonly title: string;
  readonly image: string;
  readonly description?: string;
}

/**
 * Props for the LifeOfValour component
 */
export interface LifeOfValourProps {
  readonly items?: readonly ValourItem[];
  readonly title?: string;
  readonly subtitle?: string;
  readonly backgroundImage?: string;
}

/**
 * Props for the QuoteSection component
 */
export interface QuoteSectionProps {
  readonly quote?: string;
  readonly attribution?: string;
}

/**
 * Represents a quick action item
 */
export interface QuickAction {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly icon: ReactNode;
  readonly href: string;
}

/**
 * Props for the QuickActions component
 */
export interface QuickActionsProps {
  readonly actions?: readonly QuickAction[];
}
