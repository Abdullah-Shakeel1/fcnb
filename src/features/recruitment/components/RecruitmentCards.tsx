'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CourseSelectionModal } from '@/components/modals/CourseSelectionModal';
import type {
  RecruitmentCardsProps,
} from '../types/recruitment.types';

/**
 * RecruitmentCards component displays recruitment announcements with premium military layout
 *
 * @returns {JSX.Element} The recruitment cards section
 */
export const RecruitmentCards: React.FC<RecruitmentCardsProps> = (): JSX.Element => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    {
      id: 1,
      title: 'AS AN OFFICER',
      image: '/gallery/high_quality_army_officer.jpg',
      courses: 12,
      buttonColor: 'bg-paf-blue',
      hoverGlow: 'hover:shadow-[0_0_20px_rgba(0,102,204,0.5)]',
    },
    {
      id: 2,
      title: 'AS A SOLDIER',
      image: '/gallery/high_quality_parade.jpg',
      courses: 8,
      buttonColor: 'bg-paf-green',
      hoverGlow: 'hover:shadow-[0_0_20px_rgba(40,167,69,0.5)]',
    },
    {
      id: 3,
      title: 'AS A CIVILIAN',
      image: '/gallery/civilian.jpg',
      courses: 5,
      buttonColor: 'bg-paf-orange',
      hoverGlow: 'hover:shadow-[0_0_20px_rgba(253,126,20,0.5)]',
    },
  ];

  return (
    <>
      <section className="py-24 bg-black overflow-hidden relative">
        {/* Background Text */}
        <div className="absolute top-10 left-0 w-full text-center pointer-events-none opacity-5">
          <span className="text-[15vw] font-black text-white leading-none">CAREERS</span>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold tracking-[0.5em] text-paf-blue uppercase mb-4">Join Our Elite Force</h2>
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              A PROMISING CAREER IS AWAITING <br />
              <span className="text-gray-500">FOR YOU IN FRONTIER CORPS</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <div key={cat.id} className="group relative aspect-[3/4] overflow-hidden paf-card">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 w-full p-8 transition-transform duration-500 group-hover:-translate-y-4">
                  <h4 className="text-2xl font-black text-white mb-2 tracking-tight group-hover:text-glow">{cat.title}</h4>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="h-[1px] w-8 bg-gray-500" />
                    <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Courses Offered: {cat.courses}</span>
                  </div>
                  
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className={`w-full py-4 ${cat.buttonColor} text-white text-[10px] font-black tracking-[0.2em] transition-all duration-300 ${cat.hoverGlow}`}
                  >
                    APPLY NOW
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Excellence Section */}
          <div className="mt-32">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="lg:w-1/2">
                <h3 className="text-xs font-bold tracking-[0.5em] text-paf-blue uppercase mb-4">Our Commitment</h3>
                <h4 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-8">
                  EVERYDAY WE STRIVE TO ACHIEVE EXCELLENCE, <br />
                  <span className="text-gray-500 text-2xl lg:text-3xl">MAINTAINING AN INDOMITABLE SPIRIT IN THE PURSUIT OF OUR GOALS AND OBJECTIVES.</span>
                </h4>
              </div>
              <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/5] overflow-hidden paf-card group">
                   <Image src="/gallery/high_quality_security_scene.jpg" alt="Women in FCNB" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                   <div className="absolute bottom-6 left-6">
                     <span className="text-xs font-black text-white tracking-widest">WOMEN IN FCNB</span>
                   </div>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden paf-card group">
                   <Image src="/gallery/background.jpg" alt="Join the Frontier" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                   <div className="absolute bottom-6 left-6">
                     <span className="text-xs font-black text-white tracking-widest">JOIN THE FRONTIER</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CourseSelectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default RecruitmentCards;
