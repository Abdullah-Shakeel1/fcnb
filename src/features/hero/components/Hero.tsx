'use client';

import React from 'react';
import Image from 'next/image';
import type { HeroProps } from '../types/hero.types';

/**
 * Hero component with cinematic background
 *
 * @returns {JSX.Element} The hero section
 */
export const Hero: React.FC<HeroProps> = (): JSX.Element => {
  return (
    <section
      id="home"
      className="relative flex h-screen items-center justify-start overflow-hidden bg-black"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/gallery/background.jpg"
          alt="FCNB Frontier"
          fill
          className="object-cover opacity-60 transition-scale duration-[10s] hover:scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 lg:px-12 z-10 pt-20">
        <div className="max-w-3xl">
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.85] tracking-tighter mb-4 drop-shadow-2xl uppercase">
            SERVE WITH <br />
            <span className="text-white">HONOUR</span>
          </h1>
          
          <div className="inline-block px-3 py-1 bg-paf-blue/20 border-l-4 border-paf-blue mb-8">
            <p className="text-sm font-bold tracking-widest text-paf-blue uppercase">IN FRONTIER CORPS NORTH BALOCHISTAN</p>
          </div>

          <p className="text-gray-400 text-lg sm:text-xl max-w-xl mb-10 leading-relaxed font-light">
            Experience the unparalleled pride and purpose that comes with being part of the elite force that guards our borders with courage and commitment.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-10 py-4 bg-paf-blue hover:bg-paf-blue-dark text-white text-xs font-black tracking-[0.2em] transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(0,102,204,0.4)]">
              EXPLORE CAREERS
            </button>
            <button className="px-10 py-4 border border-white/30 hover:bg-white/10 text-white text-xs font-black tracking-[0.2em] transition-all duration-300">
              LEARN MORE
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
        <span className="text-[10px] font-bold tracking-[0.5em] text-gray-500 uppercase">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-paf-blue to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
