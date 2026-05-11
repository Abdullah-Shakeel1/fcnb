'use client'

import React, { useState, useEffect } from 'react'

// YouTube API type declarations
declare global {
  interface Window {
    YT: any
    onYouTubeIframeAPIReady: () => void
  }
}

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(true)
  const [player, setPlayer] = useState<any>(null)

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    const firstScriptTag = document.getElementsByTagName('script')[0]
    if (firstScriptTag && firstScriptTag.parentNode) {
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    }

    // Initialize YouTube player when API is ready
    window.onYouTubeIframeAPIReady = () => {
      const youtubePlayer = new window.YT.Player('youtube-player', {
        videoId: '5ILRNDSnbhM',
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: '5ILRNDSnbhM',
          controls: 0,
          showinfo: 0,
          modestbranding: 1,
          rel: 0,
          iv_load_policy: 3,
          enablejsapi: 1
        },
        events: {
          onReady: (event: any) => {
            setPlayer(event.target)
            event.target.playVideo()
          },
          onStateChange: (event: any) => {
            setIsPlaying(event.data === window.YT.PlayerState.PLAYING)
          }
        }
      })
    }

    return () => {
      if (player) {
        player.destroy()
      }
    }
  }, [])

  const togglePlayPause = () => {
    if (player) {
      if (isPlaying) {
        player.pauseVideo()
      } else {
        player.playVideo()
      }
    }
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* YouTube Video Background */}
      <div className="absolute inset-0 z-0">
        <div
          id="youtube-player"
          className="absolute inset-0 w-full h-full"
          style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            zIndex: '1'
          }}
        ></div>

        {/* Fallback overlay for when video fails to load */}
        <div className="absolute inset-0 bg-gradient-to-br from-military-green via-black to-olive opacity-0"
          style={{ zIndex: '2' }}>
        </div>
      </div>

      {/* Play/Pause Button */}
      <button
        onClick={togglePlayPause}
        className="absolute bottom-8 left-8 z-20 bg-military-green bg-opacity-80 hover:bg-opacity-100 text-white p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
      >
        {isPlaying ? (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      {/* Logo on the top right corner */}
      <div className="absolute right-8 top-8 z-10">
        <img
          src="/gallery/logo.png"
          alt="FCNB Emblem"
          className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-contain"
        />
      </div>
    </section>
  )
}

export default Hero
