/**
 * Layout component types
 * @module components/layout/types
 */

/**
 * Represents a force/military branch
 */
export interface MilitaryForce {
  readonly name: string;
  readonly color: string;
}

/**
 * Represents an announcement/link item
 */
export interface FooterLink {
  readonly label: string;
  readonly href: string;
}

/**
 * Props for the Footer component
 */
export interface FooterProps {
  readonly brandName?: string;
  readonly brandTagline?: string;
  readonly forces?: readonly MilitaryForce[];
  readonly announcements?: readonly string[];
  readonly links?: readonly FooterLink[];
  readonly copyrightYear?: number;
}

/**
 * Props for the Navbar component
 */
export interface NavbarProps {
  readonly brandName?: string;
  readonly menuItems?: readonly MenuItem[];
}

/**
 * Represents a navigation menu item
 */
export interface MenuItem {
  readonly name: string;
  readonly href: string;
  readonly isExternal?: boolean;
}

/**
 * Props for the TopBar component
 */
export interface TopBarProps {
  readonly announcement?: string;
  readonly link?: string;
}
