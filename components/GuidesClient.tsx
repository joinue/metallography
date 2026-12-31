'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { guides, categoryOrder, type Guide } from '@/data/guides'

interface GuidesClientProps {
  initialCategory?: string | null
}

export default function GuidesClient({ initialCategory }: GuidesClientProps) {
  const categories = ['All', ...categoryOrder]
  const searchParams = useSearchParams()
  const router = useRouter()
  const categoryParam = initialCategory || searchParams.get('category') || 'All'
  const [selectedCategory, setSelectedCategory] = useState(categoryParam)
  const [searchQuery, setSearchQuery] = useState('')

  // Sync state with URL when it changes externally
  useEffect(() => {
    const category = searchParams.get('category') || 'All'
    setSelectedCategory(category)
  }, [searchParams])

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    if (category === 'All') {
      router.push('/guides')
    } else {
      router.push(`/guides?category=${encodeURIComponent(category)}`)
    }
  }
  
  // Sort guides by category order, then within category
  const sortedGuides = [...guides].sort((a, b) => {
    const aCategoryIndex = categoryOrder.indexOf(a.category)
    const bCategoryIndex = categoryOrder.indexOf(b.category)
    
    // If same category
    if (aCategoryIndex === bCategoryIndex) {
      // Process guides by processOrder
      if (a.category === 'Process' && b.category === 'Process') {
        return (a.processOrder || 0) - (b.processOrder || 0)
      }
      // Basics guides by basicsOrder
      if (a.category === 'Basics' && b.category === 'Basics') {
        return (a.basicsOrder || 0) - (b.basicsOrder || 0)
      }
      // Others by title
      return a.title.localeCompare(b.title)
    }
    
    return aCategoryIndex - bCategoryIndex
  })
  
  const filteredGuides = sortedGuides.filter(guide => {
    const matchesCategory = selectedCategory === 'All' || guide.category === selectedCategory
    const matchesSearch = searchQuery === '' || 
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })
  
  // Group guides by category for sectioned display
  const guidesByCategory = filteredGuides.reduce((acc, guide) => {
    if (!acc[guide.category]) {
      acc[guide.category] = []
    }
    acc[guide.category].push(guide)
    return acc
  }, {} as Record<string, typeof filteredGuides>)

  return (
    <>
      {/* Search Bar */}
      <div className="mb-4 sm:mb-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search guides..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none text-gray-900 placeholder-gray-400 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Category Filter - Scrollable on mobile */}
      <div className="mb-3 sm:mb-4 md:mb-6">
        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 -mx-4 sm:mx-0 px-4 sm:px-0 scrollbar-hide">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-3 sm:px-4 py-2 rounded-md font-medium text-sm transition-colors duration-200 whitespace-nowrap flex-shrink-0 ${
                selectedCategory === category
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Guides by Section */}
      {selectedCategory === 'All' ? (
        // Show guides grouped by section when "All" is selected
        <div className="space-y-6 sm:space-y-8 md:space-y-10 mb-4 sm:mb-8 md:mb-12">
          {categoryOrder.map(category => {
            const categoryGuides = guidesByCategory[category] || []
            if (categoryGuides.length === 0) return null
            
            return (
              <section key={category} className="scroll-mt-24">
                <div className="flex items-baseline gap-3 mt-10 mb-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 m-0">{category}</h2>
                  <span className="text-xs sm:text-sm text-gray-500">{categoryGuides.length} {categoryGuides.length === 1 ? 'guide' : 'guides'}</span>
                </div>
                {category === 'Basics' && (
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 md:mb-5 max-w-3xl">
                    Fundamentals for beginners.
                  </p>
                )}
                {category === 'Process' && (
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 md:mb-5 max-w-3xl">
                    Step-by-step preparation techniques.
                  </p>
                )}
                {category === 'Material-Specific' && (
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 md:mb-5 max-w-3xl">
                    Detailed guides for specific materials.
                  </p>
                )}
                {category === 'Application-Specific' && (
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 md:mb-5 max-w-3xl">
                    Advanced techniques for specialized applications.
                  </p>
                )}
                {category === 'Troubleshooting' && (
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 md:mb-5 max-w-3xl">
                    Solutions for common preparation issues.
                  </p>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {categoryGuides.map((guide) => (
                    <GuideCard key={guide.slug} guide={guide} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        // Show filtered guides in grid when a specific category is selected
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-8 md:mb-12">
          {filteredGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      )}

      {filteredGuides.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No guides found matching your search.</p>
        </div>
      )}
    </>
  )
}

function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      href={guide.slug === 'troubleshooting-common-issues' ? '/resources/troubleshooting-guide' : `/guides/${guide.slug}`}
      className="card group p-4 sm:p-5 flex gap-4"
    >
      {guide.category === 'Material-Specific' && guide.microstructureImage && (
        <div className="relative w-12 h-12 flex-shrink-0 rounded overflow-hidden bg-gray-100">
          <Image
            src={guide.microstructureImage}
            alt={`${guide.title} microstructure`}
            fill
            className="object-cover"
            loading="lazy"
            sizes="48px"
          />
        </div>
      )}
      <div className="min-w-0">
        <h3 className="text-lg font-semibold mt-0 mb-1 text-gray-900 group-hover:text-primary-600 transition-colors">
          {guide.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">{guide.description}</p>
        <p className="text-xs text-gray-500 mb-0">
          {[guide.difficulty, guide.readTime].filter(Boolean).join(' · ')}
        </p>
      </div>
    </Link>
  )
}
