'use client'

import React from 'react'

const ImageGallery = () => {
  const galleryImages = [
    "/gallery/fc1.jpg",
    "/gallery/fc2.jpg",
    "/gallery/fc3.jpg",
    "/gallery/fc4.jpeg",
    "/gallery/fc5.jpg",
    "/gallery/fc6.jpg",
    "/gallery/fc7.jpg"
  ]

  return (
    <section className="py-16 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-military-green mb-4">
            GALLERY
          </h2>
          <p className="text-white">
            Glimpses of life in the FCNB
          </p>
        </div>

        {/* Horizontal Scroll Gallery */}
        <div className="relative">
          <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
            {galleryImages.map((image, index) => (
              <div key={index} className="flex-shrink-0 w-80 h-60 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImageGallery
