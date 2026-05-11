'use client'

import React from 'react'

const RecruitmentCards = () => {
  const announcements = [
    {
      id: 1,
      title: "REGISTRATION FOR PMA LONG COURSE",
      description: "Join FCNB Military Academy as a commissioned officer",
      image: "/gallery/fc1.jpg",
      badge: "NEW"
    },
    {
      id: 2,
      title: "SOLDIER RECRUITMENT 2024",
      description: "Join as a soldier and serve your nation with pride",
      image: "/gallery/fc2.jpg",
      badge: "OPEN"
    },
    {
      id: 3,
      title: "ARMY MEDICAL CORPS",
      description: "Serve in the medical corps while serving the nation",
      image: "/gallery/fc3.jpg",
      badge: "LATEST"
    }
  ]

  return (
    <section className="relative py-20 bg-gray-100">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/gallery/fc4.jpeg"
          alt="FCNB Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {announcements.map((announcement) => (
            <div key={announcement.id} className="bg-white rounded-lg overflow-hidden shadow-xl hover-scale">
              {/* Badge */}
              <div className="relative">
                <img
                  src={announcement.image}
                  alt={announcement.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-military-green text-white px-3 py-1 rounded-full text-sm font-bold">
                  {announcement.badge}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {announcement.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {announcement.description}
                </p>
                <button className="bg-military-green text-white px-6 py-2 rounded hover:bg-olive transition-colors duration-300">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RecruitmentCards
