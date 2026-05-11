'use client'

import React from 'react'

const Footer = () => {
  const announcements = [
    "PMA Long Course Registration Open",
    "Soldier Recruitment Dates Announced",
    "Medical Corps Selection Schedule",
    "Training Center Locations Updated",
    "New Eligibility Criteria Released"
  ]

  const forceEmblems = [
    { name: "Army", color: "bg-military-green" },
    { name: "Navy", color: "bg-blue-600" },
    { name: "Air Force", color: "bg-gray-700" },
    { name: "Marines", color: "bg-red-600" }
  ]

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-bold mb-2">FCNB</h3>
            <p className="text-gray-400 text-sm">
              The pride of the nation<br />
              Serving with honor and dignity
            </p>
          </div>

          {/* Force Emblems */}
          <div>
            <h4 className="text-lg font-semibold mb-4">FORCES</h4>
            <div className="grid grid-cols-2 gap-3">
              {forceEmblems.map((force, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className={`w-8 h-8 ${force.color} rounded-full`}></div>
                  <span className="text-sm">{force.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements/Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">ANNOUNCEMENTS</h4>
            <ul className="space-y-2">
              {announcements.map((announcement, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {announcement}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Map Section */}
          <div>
            <h4 className="text-lg font-semibold mb-4">LOCATIONS</h4>
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-center text-gray-400">
                <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <p className="text-sm">Pakistan Map</p>
                <p className="text-xs mt-1">Multiple centers nationwide</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2024 FCNB. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
