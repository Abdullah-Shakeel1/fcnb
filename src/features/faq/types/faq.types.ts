/**
 * FAQ feature domain types
 * @module features/faq/types
 */

/**
 * Represents an FAQ category/topic
 */
export interface FAQCategory {
  readonly id: number;
  readonly title: string;
  readonly image: string;
  readonly articleUrl?: string;
}

/**
 * Props for the FAQSection component
 */
export interface FAQSectionProps {
  readonly categories?: readonly FAQCategory[];
  readonly title?: string;
  readonly subtitle?: string;
}

/**
 * API response for FAQ categories
 */
export interface FAQResponse {
  readonly categories: FAQCategory[];
  readonly totalCount: number;
}
