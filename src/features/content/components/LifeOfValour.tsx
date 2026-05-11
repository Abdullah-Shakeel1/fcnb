import Image from 'next/image';
import type { LifeOfValourProps } from '../types/content.types';


/**
 * LifeOfValour component displays career opportunities
 *
 * @param {LifeOfValourProps} props - Component props
 * @returns {JSX.Element} The life of valour section
 */
export const LifeOfValour: React.FC<LifeOfValourProps> = (): JSX.Element => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold tracking-[0.5em] text-paf-blue uppercase mb-4">Unmatched Way of Life</h2>
          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black leading-tight">
            AN UNMATCHED WAY OF LIFE WHERE <br />
            <span className="text-paf-blue">THE BEST IN YOU COMES OUT!</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Main Featured Card */}
          <div className="relative aspect-video lg:aspect-auto lg:h-full overflow-hidden group paf-card !bg-gray-100">
            <Image
              src="/gallery/high_quality_image.jpg"
              alt="Life at FCNB - Community"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Life Beyond the Uniform</h4>
              <p className="text-gray-300 text-sm max-w-md font-medium">Explore the vibrant culture, sports, and community life that makes us a family.</p>
            </div>
          </div>

          <div className="flex flex-col gap-8">
             {/* Sub Card 1 */}
             <div className="relative h-64 overflow-hidden group paf-card !bg-gray-100">
               <Image
                 src="/gallery/high_quality_parade.jpg"
                 alt="FCNB Gallery"
                 fill
                 className="object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
               <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                 <h4 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">FCNB GALLERY</h4>
                 <div className="h-[2px] w-12 bg-white mb-4" />
                 <button className="text-[10px] font-bold text-white tracking-[0.3em] uppercase hover:underline">View All Memories</button>
               </div>
             </div>

             {/* Sub Card 2 */}
             <div className="relative h-64 overflow-hidden group paf-card !bg-gray-100">
               <Image
                 src="/gallery/fc2.jpg"
                 alt="Courage & Commitment"
                 fill
                 className="object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-paf-blue-dark/40 group-hover:bg-paf-blue-dark/20 transition-colors" />
               <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                 <h4 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">COURAGE & COMMITMENT</h4>
                 <div className="h-[2px] w-12 bg-paf-blue mb-4" />
                 <button className="text-[10px] font-bold text-white tracking-[0.3em] uppercase hover:underline">Our Heritage</button>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifeOfValour;
