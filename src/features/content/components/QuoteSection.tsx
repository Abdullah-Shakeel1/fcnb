'use client';

import React from 'react';
import Image from 'next/image';

/**
 * QuoteSection component displays Quaid's Message with a premium layout
 */
export const QuoteSection: React.FC = (): JSX.Element => {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <Image 
          src="/gallery/logo.png" 
          alt="FCNB Logo Background" 
          fill 
          className="object-contain scale-150 translate-x-1/4"
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Portrait Image */}
          <div className="relative shrink-0 w-full lg:w-96 aspect-[3/4] group">
            <div className="absolute inset-0 border-2 border-paf-blue/30 translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2" />
            <div className="relative h-full w-full overflow-hidden shadow-2xl">
              <Image
                src="/gallery/jinnah.jpg"
                alt="Quaid-e-Azam Muhammad Ali Jinnah"
                fill
                className="object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* Message Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="h-[2px] w-8 bg-paf-blue" />
              <h3 className="text-xs font-bold tracking-[0.5em] text-paf-blue uppercase">Quaid's Message</h3>
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-8 font-serif italic">
              &ldquo;Nature has given you everything: you have got unlimited resources. The foundations of your State have been laid, and it is now for you to build, and build as quickly and as well as you can. So go ahead and I wish you God speed.&rdquo;
            </h2>
            
            <div className="space-y-1">
              <p className="text-xl font-black tracking-widest text-white uppercase">QUAID-E-AZAM MUHAMMAD ALI JINNAH</p>
              <p className="text-sm font-bold text-paf-blue tracking-[0.2em]">FATHER OF THE NATION</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
