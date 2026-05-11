'use client'

import React from 'react'

const MovingAnnouncementBar = () => {
  const announcements = [
    "REGISTRATION FOR FCNB LONG COURSE 152 IS NOW OPEN - LAST DATE TO APPLY: 31 DECEMBER 2024",
    "FCNB MEDICAL CORPS RECRUITMENT DRIVE 2024 - APPLY ONLINE NOW",
    "SOLDIER RECRUITMENT REGISTRATION EXTENDED - DON'T MISS THIS OPPORTUNITY",
    "JOIN FCNB AS A COMMISSIONED OFFICER - SERVE WITH HONOR AND PRIDE",
    "NEW TRAINING CENTERS OPENED NATIONWIDE - FIND YOUR NEAREST CENTER",
    "FCNB ENGINEERING CORPS LOOKING FOR TALENTED ENGINEERS - APPLY TODAY",
    "SPECIAL RELAXATION IN AGE CRITERIA FOR 2024 RECRUITMENT DRIVE",
    "JOIN THE ELITE FORCES OF FCNB - BECOME PART OF SOMETHING GREATER"
  ]

  return (
    <div className="bg-red-600 text-white py-2 overflow-hidden">
      <div className="relative">
        <div className="flex animate-scroll whitespace-nowrap">
          {/* Duplicate announcements for seamless scrolling */}
          {[...announcements, ...announcements].map((announcement, index) => (
            <span key={index} className="mx-8 text-sm font-medium inline-block">
              {announcement}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  )
}

export default MovingAnnouncementBar
