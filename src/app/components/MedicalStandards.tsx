'use client'

import React from 'react'

const MedicalStandards = () => {
  const medicalCategories = [
    {
      id: 1,
      title: "PHYSICAL FITNESS",
      description: "Meet the physical requirements for army service",
      image: "/gallery/fc1.jpg"
    },
    {
      id: 2,
      title: "VISION STANDARDS",
      description: "Visual acuity and eye health requirements",
      image: "/gallery/fc2.jpg"
    },
    {
      id: 3,
      title: "GENERAL HEALTH",
      description: "Overall medical fitness criteria",
      image: "/gallery/fc3.jpg"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-military-green mb-4">
            REQUIRED MEDICAL STANDARDS
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ensure you meet the medical requirements for joining the Pakistan Army
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {medicalCategories.map((category) => (
            <div key={category.id} className="group cursor-pointer">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover-scale">
                <img 
                  src={category.image}
                  alt={category.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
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

export default MedicalStandards
