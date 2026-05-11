'use client'

import React from 'react'

const Sections = () => {
  const recruitmentCategories = [
    {
      title: 'Commissioned Officer',
      description: 'Join as a commissioned officer and lead the forces with honor and distinction.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: 'Soldier',
      description: 'Serve as a soldier and be the backbone of our nation\'s defense.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Medical Corps',
      description: 'Join the medical corps and serve humanity while serving the nation.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: 'Engineering Corps',
      description: 'Build and maintain the infrastructure that keeps our nation secure.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ]

  const eligibilityCriteria = [
    'Age: 17-24 years for soldiers, 17-28 years for officers',
    'Education: Minimum Matriculation for soldiers, Graduation for officers',
    'Height: Minimum 5\'4" (163 cm) for males, 5\'0" (152 cm) for females',
    'Weight: Proportionate to height as per medical standards',
    'Nationality: Citizen of the country',
    'Character: Must possess good moral character',
    'Physical Fitness: Must pass physical fitness test',
    'Medical Clearance: Must meet medical fitness standards'
  ]

  const applicationSteps = [
    {
      step: 1,
      title: 'Online Registration',
      description: 'Fill out the online application form with accurate information and required documents.'
    },
    {
      step: 2,
      title: 'Initial Screening',
      description: 'Your application will be reviewed for eligibility criteria compliance.'
    },
    {
      step: 3,
      title: 'Physical Test',
      description: 'Appear for physical fitness test at designated center.'
    },
    {
      step: 4,
      title: 'Written Examination',
      description: 'Take the written examination to assess your knowledge and aptitude.'
    },
    {
      step: 5,
      title: 'Medical Examination',
      description: 'Complete medical examination to ensure fitness for service.'
    },
    {
      step: 6,
      title: 'Final Interview',
      description: 'Attend the final interview with selection board.'
    }
  ]

  return (
    <div className="space-y-16">
      {/* Recruitment Categories Section */}
      <section id="categories" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-military-green mb-4">
              Recruitment Categories
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose your path of service and join the elite forces that protect our nation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recruitmentCategories.map((category, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg hover-scale text-center">
                <div className="text-military-green mb-4 flex justify-center">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Criteria Section */}
      <section id="eligibility" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-military-green mb-6">
                Eligibility Criteria
              </h2>
              <p className="text-gray-600 mb-8">
                To join our prestigious forces, candidates must meet the following requirements:
              </p>
              
              <ul className="space-y-3">
                {eligibilityCriteria.map((criteria, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-military-green mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{criteria}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1509118730764-2a2b4b3ecb3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                alt="Eligibility"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply Section */}
      <section id="apply" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-military-green mb-4">
              How to Apply
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to begin your journey with the elite forces
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applicationSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-military-green text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
                {index < applicationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-5 left-full w-8">
                    <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Sections
