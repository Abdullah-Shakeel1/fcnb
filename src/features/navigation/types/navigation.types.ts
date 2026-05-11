/**
 * Navigation feature domain types
 * @module features/navigation/types
 */

/**
 * Represents an announcement item
 */
export interface Announcement {
  readonly id: number;
  readonly text: string;
  readonly priority?: 'high' | 'normal' | 'low';
  readonly link?: string;
}

/**
 * Props for the TopBar component
 */
export interface TopBarProps {
  readonly brandName?: string;
  readonly logoSrc?: string;
  readonly announcements?: readonly Announcement[];
}

/**
 * Props for the MovingAnnouncementBar component
 */
export interface MovingAnnouncementBarProps {
  readonly announcements?: readonly string[];
  readonly scrollSpeed?: number;
}
