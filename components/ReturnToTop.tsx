'use client'

import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

export default function ReturnToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <button
      data-return-to-top
      onClick={scrollToTop}
      className={`
        fixed bottom-8 right-8 z-40
        hidden md:flex
        items-center justify-center
        w-10 h-10
        bg-white border border-gray-300 rounded-md
        text-gray-700 hover:border-gray-400 hover:bg-gray-50
        transition-opacity
        ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `}
      aria-label="Return to top"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  )
}

