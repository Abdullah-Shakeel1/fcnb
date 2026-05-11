/**
 * Medical feature domain types
 * @module features/medical/types
 */

/**
 * Represents a medical category/standard for recruitment
 */
export interface MedicalCategory {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly detailsUrl?: string;
}

/**
 * Props for the MedicalStandards component
 */
export interface MedicalStandardsProps {
  readonly categories?: readonly MedicalCategory[];
  readonly title?: string;
  readonly subtitle?: string;
}

/**
 * API response for medical standards
 */
export interface MedicalStandardsResponse {
  readonly categories: MedicalCategory[];
  readonly lastUpdated: string;
}
