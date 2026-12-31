'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, Filter, X, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { filterMaterials } from '@/lib/materials-client'
import type { MaterialSummary } from '@/lib/content-types'

const ITEMS_PER_PAGE = 24

// Color mapping for material categories based on microstructure/appearance
export default function MaterialsClient({ materials }: { materials: MaterialSummary[] }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const categories = useMemo(
    () => Array.from(new Set(materials.map(m => m.category))).sort(),
    [materials]
  )

  const filteredMaterials = useMemo(
    () =>
      filterMaterials(materials, searchQuery).filter(
        m => selectedCategory === 'All' || m.category === selectedCategory
      ),
    [materials, searchQuery, selectedCategory]
  )

  // Changing a filter returns to the first page
  const updateSearch = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const updateCategory = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  // Calculate pagination
  const totalPages = Math.ceil(filteredMaterials.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedMaterials = filteredMaterials.slice(startIndex, endIndex)

  // Pagination handlers
  const goToPage = (page: number) => {
    setCurrentPage(page)
    // Scroll to top of results
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1)
    }
  }

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1)
    }
  }

  return (
    <div className="py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-4 md:mb-8">
          <h1 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">Materials Database</h1>
          <p className="text-sm md:text-xl text-gray-600">
            Searchable database of material properties and preparation information for metallographic analysis.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => updateSearch(e.target.value)}
              placeholder="Search materials by name, composition, or properties..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none text-base md:text-sm"
              style={{ fontSize: '16px' }}
            />
          </div>

          {/* Desktop Filters */}
          <div className="hidden md:block">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filter by Category</span>
                {selectedCategory !== 'All' && (
                  <button
                    onClick={() => updateCategory('All')}
                    className="ml-auto text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => updateCategory('All')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    selectedCategory === 'All'
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  All
                </button>
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => updateCategory(category)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Filters - Collapsible */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-gray-700">Filters</span>
                {selectedCategory !== 'All' && (
                  <span className="px-2 py-0.5 bg-primary-600 text-white text-xs font-semibold rounded">
                    1
                  </span>
                )}
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`} />
            </button>

            {mobileFiltersOpen && (
              <div className="mt-3 bg-white border border-gray-200 rounded-lg p-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Category</span>
                    {selectedCategory !== 'All' && (
                      <button
                        onClick={() => updateCategory('All')}
                        className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => updateCategory('All')}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                        selectedCategory === 'All'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      All
                    </button>
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => updateCategory(category)}
                        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                          selectedCategory === category
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Active Filters Summary - Mobile */}
          {selectedCategory !== 'All' && (
            <div className="md:hidden flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded text-sm font-medium">
                {selectedCategory}
                <button
                  onClick={() => updateCategory('All')}
                  className="ml-1 hover:text-primary-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-2">
            <>
              <p className="text-gray-600">
                Showing <span className="font-semibold">{filteredMaterials.length === 0 ? 0 : startIndex + 1}</span>-
                <span className="font-semibold">{Math.min(endIndex, filteredMaterials.length)}</span> of{' '}
                <span className="font-semibold">{filteredMaterials.length}</span> material{filteredMaterials.length !== 1 ? 's' : ''}
              </p>
              {totalPages > 1 && (
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={goToPreviousPage}
                    disabled={currentPage === 1}
                    className={`inline-flex items-center justify-center w-5 h-5 rounded transition-colors ${
                      currentPage === 1
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-100'
                    }`}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm text-gray-500">
                    Page <span className="font-semibold mx-0.5">{currentPage}</span> of{' '}
                    <span className="font-semibold mx-0.5">{totalPages}</span>
                  </span>
                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className={`inline-flex items-center justify-center w-5 h-5 rounded transition-colors ${
                      currentPage === totalPages
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-100'
                    }`}
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
        </div>

        {/* Materials Grid */}
        {filteredMaterials.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {paginatedMaterials.map(material => (
                <Link
                  key={material.id}
                  href={`/materials/${material.slug || material.id}`}
                  className="bg-white border border-gray-200 rounded-md p-4 md:p-5 hover:border-gray-400 transition-colors group"
                >
                  <p className="text-xs text-gray-500 mb-1">{material.category}</p>
                  <h3 className="text-lg font-semibold mt-0 mb-3 text-gray-900 group-hover:text-primary-600 transition-colors">
                    {material.name}
                  </h3>
                  
                  <div className="space-y-2 text-sm">
                    {material.hardness && (
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-gray-500 flex items-center gap-1.5">
                          Hardness:
                        </span>
                        <span className="font-medium text-gray-900">{material.hardness}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-gray-500 flex items-center gap-1.5 flex-shrink-0">
                        Microstructure:
                      </span>
                      <span className="font-medium text-gray-900 text-right">{material.microstructure}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
                <button
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg border transition-colors flex items-center gap-1 ${
                    currentPage === 1
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                <div className="flex items-center gap-1">
                  {(() => {
                    const pages: (number | 'ellipsis')[] = []
                    
                    // Always show first page
                    pages.push(1)
                    
                    // Determine which pages to show
                    if (totalPages <= 7) {
                      // Show all pages if 7 or fewer
                      for (let i = 2; i <= totalPages; i++) {
                        pages.push(i)
                      }
                    } else {
                      // Show ellipsis and selected pages
                      if (currentPage <= 3) {
                        // Near the start: 1 2 3 4 ... last
                        for (let i = 2; i <= 4; i++) {
                          pages.push(i)
                        }
                        pages.push('ellipsis')
                        pages.push(totalPages)
                      } else if (currentPage >= totalPages - 2) {
                        // Near the end: 1 ... (last-3) (last-2) (last-1) last
                        pages.push('ellipsis')
                        for (let i = totalPages - 3; i <= totalPages; i++) {
                          pages.push(i)
                        }
                      } else {
                        // In the middle: 1 ... (current-1) current (current+1) ... last
                        pages.push('ellipsis')
                        pages.push(currentPage - 1)
                        pages.push(currentPage)
                        pages.push(currentPage + 1)
                        pages.push('ellipsis')
                        pages.push(totalPages)
                      }
                    }
                    
                    return pages.map((page, index) => {
                      if (page === 'ellipsis') {
                        return (
                          <span key={`ellipsis-${index}`} className="px-2 text-gray-400">
                            ...
                          </span>
                        )
                      }
                      
                      return (
                        <button
                          key={page}
                          onClick={() => goToPage(page)}
                          className={`px-4 py-2 rounded-lg border transition-colors ${
                            currentPage === page
                              ? 'bg-primary-600 text-white border-primary-600 font-semibold'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    })
                  })()}
                </div>

                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg border transition-colors flex items-center gap-1 ${
                    currentPage === totalPages
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                  }`}
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No materials found matching your search.</p>
            <p className="text-gray-400 mt-2">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

