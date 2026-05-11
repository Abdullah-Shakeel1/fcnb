'use client'

import React from 'react'

const FAQSection = () => {
  const faqCategories = [
    {
      id: 1,
      title: "PROMOTION POLICY",
      image: "/gallery/fc1.jpg"
    },
    {
      id: 2,
      title: "JOIN PAKISTAN ARMY",
      image: "/gallery/fc2.jpg"
    },
    {
      id: 3,
      title: "TRAINING",
      image: "/gallery/fc3.jpg"
    },
    {
      id: 4,
      title: "BENEFITS & FACILITIES",
      image: "/gallery/fc4.jpeg"
    },
    {
      id: 5,
      title: "MEDICAL CRITERIA",
      image: "/gallery/fc5.jpg"
    },
    {
      id: 6,
      title: "SELECTION PROCESS",
      image: "/gallery/fc6.jpg"
    }
  ]

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-military-green mb-4">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about joining and serving in the Pakistan Army
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faqCategories.map((category) => (
            <div key={category.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg shadow-lg bg-white">
                <img 
                  src={category.image}
                  alt={category.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-bold">
                    {category.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
