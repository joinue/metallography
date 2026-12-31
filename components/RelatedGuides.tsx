import Link from 'next/link'
import { guides, type Guide } from '@/data/guides'
import { getRelatedGuides } from '@/lib/guide-seo'

interface RelatedGuidesProps {
  currentGuide: Guide
  limit?: number
}

export default function RelatedGuides({ currentGuide, limit = 3 }: RelatedGuidesProps) {
  const related = getRelatedGuides(currentGuide, limit)

  if (related.length === 0) return null

  return (
    <section className="mt-12 pt-8 border-t border-gray-200">
      <h2 className="text-2xl font-bold mt-0 mb-6 text-gray-900">Related Guides</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="card group p-5"
          >
            <p className="text-xs text-gray-500 mb-1">
              {guide.category} · {guide.readTime}
            </p>
            <h3 className="text-lg font-semibold mt-0 mb-1 text-gray-900 group-hover:text-primary-600 transition-colors">
              {guide.title}
            </h3>
            <p className="text-sm text-gray-600 mb-0 leading-relaxed">{guide.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

