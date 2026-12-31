'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, BookOpen, ExternalLink, Filter, X, ChevronDown } from 'lucide-react'
import type { Standard } from '@/lib/content-types'

export default function StandardsClient({ standards }: { standards: Standard[] }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedOrganization, setSelectedOrganization] = useState<string>('All')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const categories = useMemo(
    () => Array.from(new Set(standards.map(s => s.category))).sort(),
    [standards]
  )

  const organizations = useMemo(
    () =>
      Array.from(
        new Set(standards.map(s => s.organization).filter((org): org is string => Boolean(org)))
      ).sort(),
    [standards]
  )

  const filteredStandards = useMemo(() => {
    const term = searchQuery.trim().toLowerCase()
    return standards.filter(
      s =>
        (selectedOrganization === 'All' || s.organization === selectedOrganization) &&
        (selectedCategory === 'All' || s.category === selectedCategory) &&
        (!term || [s.standard, s.title, s.description].some(field => field?.toLowerCase().includes(term)))
    )
  }, [standards, searchQuery, selectedCategory, selectedOrganization])

  return (
    <div className="py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-4 md:mb-8">
          <h1 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">Standards Database</h1>
          <p className="text-sm md:text-xl text-gray-600">
            Metallography and materials-testing standards from ASTM, ISO, SAE, and ASME.
            {standards.length > 0 && (
              <>
                {' '}Currently <span className="font-semibold text-gray-900">{standards.length}</span> published
                standard{standards.length === 1 ? '' : 's'}
                {organizations.length > 0 && (
                  <> from <span className="font-semibold text-gray-900">{organizations.length}</span> organization{organizations.length === 1 ? '' : 's'}</>
                )}.
              </>
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <Link href="/resources/astm-standards-reference" className="text-primary-600 hover:underline">
              ASTM standards quick reference →
            </Link>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search standards by number, title, or description..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none text-base md:text-sm"
              style={{ fontSize: '16px' }}
            />
          </div>

          {/* Desktop Filters */}
          <div className="hidden md:block space-y-4">
            {/* Organization Filter Section */}
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filter by Organization</span>
                {(selectedOrganization !== 'All') && (
                  <button
                    onClick={() => setSelectedOrganization('All')}
                    className="ml-auto text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedOrganization('All')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    selectedOrganization === 'All'
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  All
                </button>
                {organizations.map(org => (
                  <button
                    key={org}
                    onClick={() => setSelectedOrganization(org)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      selectedOrganization === org
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                    }`}
                  >
                    {org}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter Section */}
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filter by Category</span>
                {(selectedCategory !== 'All') && (
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className="ml-auto text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('All')}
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
                    onClick={() => setSelectedCategory(category)}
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
                {((selectedOrganization !== 'All') || (selectedCategory !== 'All')) && (
                  <span className="px-2 py-0.5 bg-primary-600 text-white text-xs font-semibold rounded">
                    {[selectedOrganization !== 'All' ? 1 : 0, selectedCategory !== 'All' ? 1 : 0].reduce((a, b) => a + b, 0)}
                  </span>
                )}
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`} />
            </button>

            {mobileFiltersOpen && (
              <div className="mt-3 space-y-4 bg-white border border-gray-200 rounded-lg p-4">
                {/* Organization Filter */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Organization</span>
                    {selectedOrganization !== 'All' && (
                      <button
                        onClick={() => setSelectedOrganization('All')}
                        className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedOrganization('All')}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                        selectedOrganization === 'All'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      All
                    </button>
                    {organizations.map(org => (
                      <button
                        key={org}
                        onClick={() => setSelectedOrganization(org)}
                        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                          selectedOrganization === org
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {org}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Filter */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Category</span>
                    {selectedCategory !== 'All' && (
                      <button
                        onClick={() => setSelectedCategory('All')}
                        className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCategory('All')}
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
                        onClick={() => setSelectedCategory(category)}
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
          {((selectedOrganization !== 'All') || (selectedCategory !== 'All')) && (
            <div className="md:hidden flex flex-wrap gap-2">
              {selectedOrganization !== 'All' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded text-sm font-medium">
                  {selectedOrganization}
                  <button
                    onClick={() => setSelectedOrganization('All')}
                    className="ml-1 hover:text-primary-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded text-sm font-medium">
                  {selectedCategory}
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className="ml-1 hover:text-primary-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredStandards.length}</span> standard{filteredStandards.length !== 1 ? 's' : ''}
            </p>
        </div>

        {/* Standards Grid */}
        {filteredStandards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredStandards.map(standard => (
              <article
                key={standard.id}
                className="relative bg-white border border-gray-200 rounded-md p-4 md:p-5 hover:border-gray-400 transition-colors group flex flex-col"
              >
                <h3 className="text-lg font-semibold mb-1">
                  {/* The link covers the whole card; the official-page link sits above it */}
                  <Link
                    href={`/standards/${standard.slug || standard.id}`}
                    className="text-gray-900 group-hover:text-primary-600 transition-colors after:absolute after:inset-0"
                  >
                    {standard.standard}
                  </Link>
                </h3>
                <p className="text-sm font-medium text-gray-700 mb-2 line-clamp-2">{standard.title}</p>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2 md:line-clamp-3">{standard.description}</p>
                <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
                  <span>{[standard.organization, standard.category].filter(Boolean).join(' · ')}</span>
                  {standard.official_url && (
                    <a
                      href={standard.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 text-gray-500 hover:text-primary-600 transition-colors inline-flex items-center gap-1"
                    >
                      Official page
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No standards found matching your search.</p>
            <p className="text-gray-400 mt-2">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

