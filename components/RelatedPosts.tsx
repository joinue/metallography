import Link from 'next/link'
import type { BlogPost } from '@/lib/blog'
import { formatPostDate } from '@/lib/format-date'

interface RelatedPostsProps {
  /** Related posts computed server-side via lib/blog getRelatedPosts() */
  posts: BlogPost[]
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null

  return (
    <section className="mt-12 md:mt-16">
      <h2 className="text-2xl font-bold mt-0 mb-2 text-gray-900">Related posts</h2>
      <div className="divide-y divide-gray-200">
        {posts.map((post) => (
          <article key={post.slug} className="py-5">
            <h3 className="text-lg font-semibold leading-snug mt-0 mb-1">
              <Link href={`/blog/${post.slug}`} className="text-gray-900 hover:text-primary-600 transition-colors">
                {post.title}
              </Link>
            </h3>
            <p className="text-sm text-gray-500 mb-0">
              {post.category} · <time dateTime={post.published_at}>{formatPostDate(post.published_at)}</time>
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
