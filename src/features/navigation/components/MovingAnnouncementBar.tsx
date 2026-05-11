'use client';

import React from 'react';

import type { MovingAnnouncementBarProps } from '../types/navigation.types';

/**
 * Default announcements data
 */
const DEFAULT_ANNOUNCEMENTS: readonly string[] = [
  'REGISTRATION FOR FCNB LONG COURSE 152 IS NOW OPEN - LAST DATE TO APPLY: 31 DECEMBER 2024',
  'FCNB MEDICAL CORPS RECRUITMENT DRIVE 2024 - APPLY ONLINE NOW',
  'SOLDIER RECRUITMENT REGISTRATION EXTENDED - DON\'T MISS THIS OPPORTUNITY',
  'JOIN FCNB AS A COMMISSIONED OFFICER - SERVE WITH HONOR AND PRIDE',
  'NEW TRAINING CENTERS OPENED NATIONWIDE - FIND YOUR NEAREST CENTER',
  'FCNB ENGINEERING CORPS LOOKING FOR TALENTED ENGINEERS - APPLY TODAY',
  'SPECIAL RELAXATION IN AGE CRITERIA FOR 2024 RECRUITMENT DRIVE',
  'JOIN THE ELITE FORCES OF FCNB - BECOME PART OF SOMETHING GREATER',
];

const DEFAULT_SCROLL_SPEED = 30; // seconds

/**
 * MovingAnnouncementBar component displays scrolling announcements
 *
 * @param {MovingAnnouncementBarProps} props - Component props
 * @returns {JSX.Element} The scrolling announcement bar
 */
export const MovingAnnouncementBar: React.FC<MovingAnnouncementBarProps> = ({
  announcements = DEFAULT_ANNOUNCEMENTS,
  scrollSpeed = DEFAULT_SCROLL_SPEED,
}: MovingAnnouncementBarProps): JSX.Element => {
  // Duplicate announcements for seamless scrolling
  const duplicatedAnnouncements = [...announcements, ...announcements];

  return (
    <div className="flex bg-black py-0.5 border-b border-white/10">
      <div className="bg-paf-blue px-4 py-1.5 flex items-center shrink-0 z-10 shadow-[5px_0_15px_rgba(0,0,0,0.5)]">
        <span className="text-xs font-bold tracking-widest text-white">RECENT UPDATES</span>
      </div>
      <div className="relative flex-1 overflow-hidden flex items-center">
        <div
          className="flex whitespace-nowrap"
          style={{
            animation: `scroll ${scrollSpeed}s linear infinite`,
          }}
        >
          {duplicatedAnnouncements.map((announcement, index) => (
            <span key={`${announcement}-${index}`} className="mx-8 inline-block text-[11px] font-medium text-gray-300 tracking-wider">
              {announcement}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default MovingAnnouncementBar;
