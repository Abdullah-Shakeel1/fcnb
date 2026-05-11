'use client'

import React from 'react'

const QuoteSection = () => {
  return (
    <section className="bg-black py-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="max-w-4xl mx-auto">
            <svg className="w-12 h-12 text-military-green mx-auto mb-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
            </svg>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-relaxed">
              "Nations who love and sacrifice for their countries, live forever."
            </h2>
            <div className="w-24 h-1 bg-military-green mx-auto"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuoteSection
