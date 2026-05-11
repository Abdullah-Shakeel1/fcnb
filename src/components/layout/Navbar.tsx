'use client';

import React, { useState, useCallback } from 'react';

import type { MenuItem, NavbarProps } from './types/layout.types';

/**
 * Default menu items
 */
const DEFAULT_MENU_ITEMS: readonly MenuItem[] = [
  { name: 'Home', href: '#home' },
  { name: 'Apply Online', href: '#apply' },
  { name: 'Registration Slip', href: '#registration' },
  { name: 'Eligibility', href: '#eligibility' },
  { name: 'Contact', href: '#contact' },
];

const DEFAULT_BRAND_NAME = 'Military Forces';

/**
 * Navbar component with responsive mobile menu
 *
 * @param {NavbarProps} props - Component props
 * @returns {JSX.Element} The navigation bar
 */
export const Navbar: React.FC<NavbarProps> = ({
  brandName = DEFAULT_BRAND_NAME,
  menuItems = DEFAULT_MENU_ITEMS,
}: NavbarProps): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const toggleMenu = useCallback((): void => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback((): void => {
    setIsMenuOpen(false);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Logo */}
          <BrandLogo brandName={brandName} />

          {/* Desktop Menu */}
          <DesktopMenu menuItems={menuItems} />

          {/* Mobile Menu Button */}
          <MobileMenuButton isOpen={isMenuOpen} onClick={toggleMenu} />
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && <MobileMenu menuItems={menuItems} onItemClick={closeMenu} />}
      </div>
    </nav>
  );
};

/**
 * Brand logo component
 */
interface BrandLogoProps {
  readonly brandName: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ brandName }: BrandLogoProps): JSX.Element => (
  <div className="flex items-center">
    <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-military-green">
      <svg className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z"
          clipRule="evenodd"
        />
      </svg>
    </div>
    <span className="ml-2 sm:ml-3 text-lg sm:text-xl font-bold text-military-green">{brandName}</span>
  </div>
);

/**
 * Desktop menu component
 */
interface DesktopMenuProps {
  readonly menuItems: readonly MenuItem[];
}

const DesktopMenu: React.FC<DesktopMenuProps> = ({
  menuItems,
}: DesktopMenuProps): JSX.Element => (
  <div className="hidden items-center space-x-8 md:flex">
    {menuItems.map((item) => (
      <a
        key={item.name}
        href={item.href}
        className="font-medium text-gray-700 transition-colors duration-200 hover:text-military-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-military-green focus-visible:ring-offset-2 rounded-md"
      >
        {item.name}
      </a>
    ))}
  </div>
);

/**
 * Mobile menu button component
 */
interface MobileMenuButtonProps {
  readonly isOpen: boolean;
  readonly onClick: () => void;
}

const MobileMenuButton: React.FC<MobileMenuButtonProps> = ({
  isOpen,
  onClick,
}: MobileMenuButtonProps): JSX.Element => (
  <div className="md:hidden">
    <button
      type="button"
      onClick={onClick}
      className="p-2 text-gray-700 hover:text-military-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-military-green rounded-md"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
    >
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        {isOpen ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        )}
      </svg>
    </button>
  </div>
);

/**
 * Mobile menu component
 */
interface MobileMenuProps {
  readonly menuItems: readonly MenuItem[];
  readonly onItemClick: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  menuItems,
  onItemClick,
}: MobileMenuProps): JSX.Element => (
  <div className="border-t bg-white md:hidden shadow-lg">
    <div className="flex flex-col space-y-2 px-4 pb-6 pt-4">
      {menuItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="block rounded-md px-4 py-3 font-medium text-gray-700 hover:bg-gray-100 hover:text-military-green transition-all duration-200"
          onClick={onItemClick}
        >
          {item.name}
        </a>
      ))}
    </div>
  </div>
);

export default Navbar;
