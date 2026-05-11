'use client'

import React from 'react'

const LifeOfValour = () => {
  const valourItems = [
    {
      id: 1,
      title: "COMBAT OPERATIONS",
      image: "/gallery/fc2.jpg"
    },
    {
      id: 2,
      title: "TRAINING & DEVELOPMENT",
      image: "/gallery/fc3.jpg"
    },
    {
      id: 3,
      title: "HUMANITARIAN AID",
      image: "/gallery/fc4.jpeg"
    },
    {
      id: 4,
      title: "SPORTS & ADVENTURE",
      image: "/gallery/fc5.jpg"
    },
    {
      id: 5,
      title: "INTERNATIONAL PEACEKEEPING",
      image: "/gallery/fc6.jpg"
    },
    {
      id: 6,
      title: "TECHNOLOGY & INNOVATION",
      image: "/gallery/fc7.jpg"
    }
  ]

  return (
    <section className="py-20 relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/gallery/fc1.jpg"
          alt="Life of Valour Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            LIFE OF VALOUR
          </h2>
          <p className="text-white max-w-2xl mx-auto">
            Experience the diverse and rewarding career opportunities in FCNB
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valourItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-bold mb-3">
                    {item.title}
                  </h3>
                  <button className="bg-military-green text-white px-6 py-2 rounded hover:bg-olive transition-colors duration-300">
                    See Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LifeOfValour
