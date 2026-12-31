'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import type { BlogPost } from '@/lib/blog'
import { formatPostDate } from '@/lib/format-date'

interface BlogClientProps {
  initialPosts: BlogPost[]
}

const ITEMS_PER_PAGE = 12
const MAX_TOPICS = 12

export default function BlogClient({ initialPosts }: BlogClientProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const categoryParam = searchParams.get('category') || 'All'
  const tagParam = searchParams.get('tag') || ''
  const pageParam = parseInt(searchParams.get('page') || '1', 10)
  
  const [selectedCategory, setSelectedCategory] = useState(categoryParam)
  const [selectedTag, setSelectedTag] = useState(tagParam)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(pageParam)

  // Sync state with URL when it changes externally
  useEffect(() => {
    const category = searchParams.get('category') || 'All'
    const tag = searchParams.get('tag') || ''
    const page = parseInt(searchParams.get('page') || '1', 10)
    setSelectedCategory(category)
    setSelectedTag(tag)
    setCurrentPage(page)
  }, [searchParams])

  // Get unique categories and tags from posts
  const categories = useMemo(() => {
    const cats = new Set(initialPosts.map(post => post.category).filter(Boolean))
    return ['All', ...Array.from(cats).sort()]
  }, [initialPosts])

  // Most-used tags first
  const topics = useMemo(() => {
    const counts = new Map<string, number>()
    initialPosts.forEach(post => {
      post.tags?.forEach(tag => counts.set(tag, (counts.get(tag) || 0) + 1))
    })
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, MAX_TOPICS)
      .map(([tag]) => tag)
  }, [initialPosts])

  // Filter posts
  const filteredPosts = useMemo(() => {
    let filtered = [...initialPosts]

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory)
    }

    // Filter by tag
    if (selectedTag) {
      filtered = filtered.filter(post => 
        post.tags && Array.isArray(post.tags) && post.tags.includes(selectedTag)
      )
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query) ||
        (post.tags && post.tags.some(tag => tag.toLowerCase().includes(query)))
      )
    }

    return filtered
  }, [initialPosts, selectedCategory, selectedTag, searchQuery])

  const hasActiveFilters = selectedCategory !== 'All' || selectedTag !== '' || searchQuery.trim() !== ''

  // The unfiltered index opens with one lead story and up to three more
  // featured posts. Those are left out of the list below so nothing repeats.
  const { lead, highlights, listPosts } = useMemo(() => {
    if (hasActiveFilters) return { lead: undefined, highlights: [], listPosts: filteredPosts }
    const flagged = filteredPosts.filter(post => post.featured)
    const pool = flagged.length > 0 ? flagged : filteredPosts
    const lead = pool.find(post => post.image) || pool[0]
    const highlights = pool.filter(post => post !== lead).slice(0, 3)
    const shown = new Set([lead, ...highlights])
    return { lead, highlights, listPosts: filteredPosts.filter(post => !shown.has(post)) }
  }, [filteredPosts, hasActiveFilters])

  // Pagination
  const totalPages = Math.max(1, Math.ceil(listPosts.length / ITEMS_PER_PAGE))
  const page = Math.min(Math.max(currentPage || 1, 1), totalPages)
  const startIndex = (page - 1) * ITEMS_PER_PAGE
  const paginatedPosts = listPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  // Reset to page 1 when filters change (but not on initial mount)
  useEffect(() => {
    // Only reset if filters actually changed (not on initial mount)
    const category = searchParams.get('category') || 'All'
    const tag = searchParams.get('tag') || ''
    
    if (selectedCategory !== category || selectedTag !== tag) {
      setCurrentPage(1)
    }
  }, [selectedCategory, selectedTag, searchParams])

  const updateURL = (category: string, tag: string, page: number) => {
    const params = new URLSearchParams()
    if (category !== 'All') params.set('category', category)
    if (tag) params.set('tag', tag)
    if (page > 1) params.set('page', page.toString())
    
    const queryString = params.toString()
    router.push(`/blog${queryString ? `?${queryString}` : ''}`, { scroll: false })
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    updateURL(category, selectedTag, 1)
  }

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
      setSelectedTag('')
      updateURL(selectedCategory, '', 1)
    } else {
      setSelectedTag(tag)
      updateURL(selectedCategory, tag, 1)
    }
  }

  const clearFilters = () => {
    setSelectedCategory('All')
    setSelectedTag('')
    setSearchQuery('')
    setCurrentPage(1)
    router.push('/blog', { scroll: false })
  }

  const goToPage = (page: number) => {
    setCurrentPage(page)
    updateURL(selectedCategory, selectedTag, page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Categories and search */}
      <div className="flex flex-col-reverse md:flex-row md:items-end md:justify-between gap-4 md:gap-8 border-b border-gray-200 mb-8 md:mb-10">
        <div className="flex gap-6 overflow-x-auto scrollbar-hide">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              aria-pressed={selectedCategory === category}
              className={`py-3 -mb-px border-b-2 text-sm whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'border-gray-900 text-gray-900 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64 md:mb-2 flex-shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search posts..."
            aria-label="Search posts"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            className="w-full pl-9 pr-9 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none text-gray-900 placeholder-gray-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Lead story */}
      {page === 1 && lead && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 pb-10 md:pb-12 mb-10 md:mb-12 border-b border-gray-200">
          <LeadPost post={lead} className={highlights.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'} />
          {highlights.length > 0 && (
            <div className="divide-y divide-gray-200 border-t border-gray-200 lg:border-t-0">
              {highlights.map(post => (
                <article key={post.slug} className="py-5 lg:first:pt-0 last:pb-0">
                  <PostMeta post={post} />
                  <h2 className="text-lg font-semibold leading-snug mt-0 mb-0">
                    <Link href={`/blog/${post.slug}`} className="text-gray-900 hover:text-primary-600 transition-colors">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mt-2 mb-0">{post.excerpt}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
        <div className="lg:col-span-2">
          {hasActiveFilters && (
            <p className="text-sm text-gray-600 mb-6" aria-live="polite">
              {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
              {selectedCategory !== 'All' && <> in {selectedCategory}</>}
              {selectedTag && <> tagged “{selectedTag}”</>}
              {searchQuery.trim() && <> matching “{searchQuery.trim()}”</>}
              {' · '}
              <button onClick={clearFilters} className="text-primary-600 hover:text-primary-700 underline underline-offset-2">
                Show all posts
              </button>
            </p>
          )}

          {paginatedPosts.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {paginatedPosts.map(post => (
                <PostRow key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            hasActiveFilters && <p className="text-gray-600">Nothing matches yet. Try a different word or category.</p>
          )}

          {totalPages > 1 && (
            <nav className="flex items-center justify-between border-t border-gray-200 mt-8 pt-6 text-sm" aria-label="Blog pages">
              <button
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
                className="font-medium text-primary-600 hover:text-primary-700 disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                Newer posts
              </button>
              <span className="text-gray-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
                className="font-medium text-primary-600 hover:text-primary-700 disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                Older posts
              </button>
            </nav>
          )}
        </div>

        <aside className="space-y-10">
          {topics.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold mt-0 mb-3 text-gray-900">Topics</h2>
              <ul className="ml-0 mb-0">
                {topics.map(tag => (
                  <li key={tag} className="mb-0">
                    <button
                      onClick={() => handleTagClick(tag)}
                      aria-pressed={selectedTag === tag}
                      className={`py-1 text-sm text-left transition-colors ${
                        selectedTag === tag
                          ? 'text-gray-900 font-semibold'
                          : 'text-gray-600 hover:text-primary-600'
                      }`}
                    >
                      {tag}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-sm font-semibold mt-0 mb-2 text-gray-900">Contribute</h2>
            <p className="text-sm text-gray-600 mb-0">
              Have a metallography tip, case study, or technique to share?{' '}
              <Link href="/contact" className="text-primary-600 hover:text-primary-700 underline underline-offset-2">
                Contact us
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <p className="text-sm text-gray-500 mb-1.5">
      {post.category} · <time dateTime={post.published_at}>{formatPostDate(post.published_at)}</time>
    </p>
  )
}

function LeadPost({ post, className }: { post: BlogPost; className: string }) {
  return (
    <article className={className}>
      {post.image && (
        <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] mb-5 rounded overflow-hidden bg-gray-100">
          <Image src={post.image} alt="" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 800px" />
        </Link>
      )}
      <PostMeta post={post} />
      <h2 className="text-2xl md:text-3xl font-bold leading-tight mt-0 mb-3">
        <Link href={`/blog/${post.slug}`} className="text-gray-900 hover:text-primary-600 transition-colors">
          {post.title}
        </Link>
      </h2>
      <p className="text-gray-600 leading-relaxed mb-0">{post.excerpt}</p>
    </article>
  )
}

function PostRow({ post }: { post: BlogPost }) {
  return (
    <article className="flex gap-5 sm:gap-8 py-6 first:pt-0">
      <div className="flex-1 min-w-0">
        <PostMeta post={post} />
        <h2 className="text-lg md:text-xl font-semibold leading-snug mt-0 mb-2">
          <Link href={`/blog/${post.slug}`} className="text-gray-900 hover:text-primary-600 transition-colors">
            {post.title}
          </Link>
        </h2>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed line-clamp-2 mb-0">{post.excerpt}</p>
      </div>
      {post.image && (
        <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="relative block w-24 sm:w-40 aspect-[4/3] self-start flex-shrink-0 rounded overflow-hidden bg-gray-100">
          <Image src={post.image} alt="" fill className="object-cover" sizes="160px" />
        </Link>
      )}
    </article>
  )
}
