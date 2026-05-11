'use client';

import React from 'react';
import Image from 'next/image';

import type { FooterProps } from './types/layout.types';


/**
 * Footer component displays site footer with links and info
 *
 * @param {FooterProps} props - Component props
 * @returns {JSX.Element} The footer
 */
export const Footer: React.FC<FooterProps> = (): JSX.Element => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black text-white relative overflow-hidden pt-20 pb-10 border-t border-white/5">
      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-full h-1/2 opacity-[0.03] pointer-events-none">
        <Image src="/gallery/logo.png" alt="Footer Decor" fill className="object-contain translate-y-1/4" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative h-12 w-12">
                <Image src="/gallery/logo.png" alt="FCNB Logo" fill className="object-contain" />
              </div>
              <span className="text-lg font-black tracking-widest">FRONTIER CORPS</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Serving with honour and dignity. Frontier Corps North Balochistan is dedicated to ensuring the peace and security of our borders.
            </p>
            <div className="flex space-x-4">
               {/* Social Icons Placeholders */}
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-paf-blue hover:border-paf-blue transition-all cursor-pointer">
                   <div className="w-3 h-3 bg-white/50 rounded-full" />
                 </div>
               ))}
            </div>
          </div>

          {/* Quick Links Group 1 */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] text-paf-blue uppercase mb-8">Joining FCNB</h4>
            <ul className="space-y-4">
              {['Commissioned Officer', 'Soldier Recruitment', 'Civilian Careers', 'Lady Soldiers', 'Sports Recruitment'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Group 2 */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] text-paf-blue uppercase mb-8">Training</h4>
            <ul className="space-y-4">
              {['Training Centers', 'FC Schools & Colleges', 'Technical Training', 'Scholarships'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Group 3 */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] text-paf-blue uppercase mb-8">Media & Press</h4>
            <ul className="space-y-4">
              {['Latest News', 'Video Gallery', 'Photo Gallery', 'Magazines', 'Press Releases'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] text-paf-blue uppercase mb-8">Contact Us</h4>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Headquarters Frontier Corps, <br />
                Quetta, Balochistan, Pakistan
              </p>
              <p className="text-gray-400 text-sm">
                UAN: +92-81-111-723-111 <br />
                Email: info@fcnb.gov.pk
              </p>
              <div className="pt-4">
                <button className="w-full py-3 border border-paf-blue/30 text-paf-blue text-[10px] font-bold tracking-widest hover:bg-paf-blue hover:text-white transition-all">
                  GET IN TOUCH
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[10px] tracking-widest">
            &copy; {currentYear} FRONTIER CORPS NORTH BALOCHISTAN. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-8">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <a key={link} href="#" className="text-gray-500 hover:text-white text-[10px] tracking-widest transition-colors uppercase">{link}</a>
            ))}
          </div>
          <div className="flex items-center space-x-4 opacity-50 grayscale hover:grayscale-0 transition-all">
             {/* Official Logos Placeholders */}
             <div className="w-10 h-10 bg-white/20 rounded-sm" />
             <div className="w-10 h-10 bg-white/20 rounded-sm" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
