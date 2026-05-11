'use client';

import Image from 'next/image';
import type { ImageGalleryProps } from '../types/gallery.types';

export const ImageGallery: React.FC<ImageGalleryProps> = (): JSX.Element => {
  const videos = [
    {
      id: 1,
      title: 'FCNB HISTORICAL MOMENTS',
      location: 'Quetta Headquarters',
      thumbnail: '/gallery/fc1.jpg',
    },
    {
      id: 2,
      title: 'SOLDIER PRIDE',
      location: 'Training Center Loralai',
      thumbnail: '/gallery/fc2.jpg',
    },
    {
      id: 3,
      title: 'FRONTIER GUARDIANS',
      location: 'Border Outpost',
      thumbnail: '/gallery/fc3.jpg',
    },
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-paf-blue/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-xs font-bold tracking-[0.5em] text-paf-blue uppercase mb-4">Media Hub</h2>
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              FCNB <br />
              <span className="text-gray-500">VIDEO GALLERY</span>
            </h3>
          </div>
          <button className="px-8 py-3 border border-white/20 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-white/10 transition-all">
            VIEW ALL VIDEOS
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div key={video.id} className="group relative aspect-video overflow-hidden paf-card">
              <Image
                src={video.thumbnail}
                alt={video.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
              />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-paf-blue group-hover:border-paf-blue">
                   <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                </div>
              </div>

              {/* Location Marker */}
              <div className="absolute top-4 left-4 flex items-center space-x-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                 <div className="w-2 h-2 rounded-full bg-paf-blue animate-pulse" />
                 <span className="text-[10px] font-bold text-white tracking-widest uppercase">{video.location}</span>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-lg font-black text-white tracking-tight">{video.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
