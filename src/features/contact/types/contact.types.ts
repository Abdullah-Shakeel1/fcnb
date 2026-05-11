/**
 * Contact feature domain types
 * @module features/contact/types
 */

import type { ReactNode } from 'react';

/**
 * Represents a contact option/method
 */
export interface ContactOption {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly icon: ReactNode;
  readonly actionUrl?: string;
}

/**
 * Props for the GetInTouch component
 */
export interface GetInTouchProps {
  readonly contactOptions?: readonly ContactOption[];
  readonly title?: string;
  readonly subtitle?: string;
}

/**
 * Contact form data structure
 */
export interface ContactFormData {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}
