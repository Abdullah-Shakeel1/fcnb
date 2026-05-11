'use client'

import React from 'react'
import MovingAnnouncementBar from './MovingAnnouncementBar'

const TopBar = () => {
  return (
    <>
      <style jsx>{`
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .rotating-logo {
          animation: rotate 8s linear infinite;
        }
      `}</style>

      {/* Moving Announcement Bar */}
      <MovingAnnouncementBar />

      {/* Main Top Bar */}
      <div className="bg-military-green text-white py-3 px-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src="/gallery/logo.png"
              alt="FCNB Logo"
              className="w-10 h-10 rotating-logo"
            />
            <span className="text-lg font-bold tracking-wide">
              FCNB
            </span>
          </div>

          {/* Hamburger Menu */}
          <button className="text-white hover:text-light-beige transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </>
  )
}

export default TopBar
