'use client'

import React from 'react'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-7 h-7',
    xl: 'w-10 h-10'
  }

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Outer circle - sky background like e-mitra logo */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
        {/* Inner content - book and map elements */}
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Book representation */}
          <div className="absolute w-3/4 h-1/2 bg-white rounded-sm flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-b from-blue-600 to-blue-800 rounded-sm flex items-center justify-center">
              {/* Book pages lines */}
              <div className="w-1/2 h-3/4 bg-white/20 rounded-sm flex flex-col justify-around py-1">
                <div className="w-full h-0.5 bg-white/40"></div>
                <div className="w-full h-0.5 bg-white/40"></div>
                <div className="w-full h-0.5 bg-white/40"></div>
              </div>
            </div>
          </div>
          
          {/* Land/region shape (like the map region in e-mitra) */}
          <div className="absolute bottom-1 right-1 w-2/5 h-2/5 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full opacity-90"></div>
          
          {/* Decorative arc */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-3/4 border-2 border-white/30 rounded-full"></div>
        </div>
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-300 to-transparent rounded-full opacity-30 blur-sm animate-pulse"></div>
    </div>
  )
}