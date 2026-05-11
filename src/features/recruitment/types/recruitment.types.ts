/**
 * Recruitment feature domain types
 * @module features/recruitment/types
 */

/**
 * Badge status for recruitment announcements
 */
export type RecruitmentBadge = 'NEW' | 'OPEN' | 'LATEST' | 'CLOSED' | 'COMING_SOON';

/**
 * Represents a recruitment announcement/card
 */
export interface RecruitmentAnnouncement {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly badge: RecruitmentBadge;
  readonly applicationUrl?: string;
}

/**
 * Props for the RecruitmentCards component
 */
export interface RecruitmentCardsProps {
  readonly announcements?: readonly RecruitmentAnnouncement[];
  readonly backgroundImage?: string;
}

/**
 * API response for recruitment announcements
 */
export interface RecruitmentResponse {
  readonly announcements: RecruitmentAnnouncement[];
  readonly totalCount: number;
  readonly lastUpdated: string;
}
