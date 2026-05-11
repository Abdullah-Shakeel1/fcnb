'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

import { MovingAnnouncementBar } from './MovingAnnouncementBar';

import type { TopBarProps } from '../types/navigation.types';

const DEFAULT_BRAND_NAME = 'FCNB';
const DEFAULT_LOGO_SRC = '/gallery/logo.png';

/**
 * TopBar component with announcement bar and header
 *
 * @param {TopBarProps} props - Component props
 * @returns {JSX.Element} The top bar
 */
export const TopBar: React.FC<TopBarProps> = ({
  brandName = DEFAULT_BRAND_NAME,
  logoSrc = DEFAULT_LOGO_SRC,
}: TopBarProps): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { label: 'OUR MISSION', href: '#mission' },
    { label: 'JOINING', href: '#joining' },
    { label: 'TRAINING / SCHOOLS', href: '#training' },
    { label: 'CONTACT / RESULTS', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-md shadow-2xl' : 'bg-transparent'}`}>
      {/* Moving Announcement Bar (only visible at the very top or in a specific way) */}
      {!isScrolled && <MovingAnnouncementBar />}

      {/* Main Top Bar */}
      <div className={`px-4 lg:px-12 py-3 transition-all duration-500 ${isScrolled ? 'py-2' : 'py-5'}`}>
        <div className="container mx-auto flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-6 group cursor-pointer lg:translate-x-4">
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden">
              <Image
                src={logoSrc}
                alt={`${brandName} Logo`}
                fill
                className="object-contain transition-transform duration-700 group-hover:rotate-[360deg]"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-[0.3em] text-white leading-none">FCNB</span>
              <span className="text-[10px] text-paf-blue font-bold tracking-widest uppercase">Frontier Corps North Balochistan</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] font-bold tracking-widest text-gray-300 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            
            <div className="flex space-x-2 ml-4">
              <button className="px-4 py-1.5 bg-paf-blue hover:bg-paf-blue-dark text-[10px] font-bold tracking-widest text-white transition-all duration-300 rounded-sm">
                ONLINE LOGIN
              </button>
              <button className="px-4 py-1.5 border border-white/20 hover:bg-white/10 text-[10px] font-bold tracking-widest text-white transition-all duration-300 rounded-sm">
                TUTORIAL
              </button>
              <button className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-[10px] font-bold tracking-widest text-white transition-all duration-300 rounded-sm">
                PRE-CADET
              </button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={toggleMenu}
            className="lg:hidden text-white transition-colors hover:text-paf-blue"
            aria-label="Toggle menu"
          >
            <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`fixed inset-0 z-40 lg:hidden bg-black/95 transition-all duration-500 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-xl font-bold tracking-[0.2em] text-white hover:text-paf-blue transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col space-y-4 w-64 pt-8">
            <button className="w-full py-4 bg-paf-blue text-xs font-bold tracking-widest text-white">ONLINE LOGIN</button>
            <button className="w-full py-4 border border-white/20 text-xs font-bold tracking-widest text-white">TUTORIAL</button>
            <button className="w-full py-4 bg-red-600 text-xs font-bold tracking-widest text-white">PRE-CADET</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
