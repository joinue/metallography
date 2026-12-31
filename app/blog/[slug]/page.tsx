import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog'
import { formatPostDate } from '@/lib/format-date'
import RelatedPosts from '@/components/RelatedPosts'

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} | Metallography.org Blog`,
    description: post.excerpt,
    keywords: [
      'metallography',
      'sample preparation',
      'metallographic analysis',
      post.category.toLowerCase(),
      ...(post.tags || []),
    ],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://metallography.org/blog/${slug}`,
      siteName: 'Metallography.org',
      images: [
        {
          url: post.image || '/logo.png',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: 'en_US',
      type: 'article',
      publishedTime: post.published_at,
      authors: post.author ? [post.author] : undefined,
      tags: post.tags.length > 0 ? post.tags : [post.category],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image || '/logo.png'],
    },
    alternates: {
      canonical: `https://metallography.org/blog/${slug}`,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post, 3)

  const postUrl = encodeURIComponent(`https://metallography.org/blog/${post.slug}`)
  const postTitle = encodeURIComponent(post.title)
  const shareLinks = [
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${postUrl}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${postUrl}` },
    { label: 'X', href: `https://twitter.com/intent/tweet?text=${postTitle}&url=${postUrl}` },
    { label: 'Email', href: `mailto:?subject=${postTitle}&body=${encodeURIComponent('Check out this article: ')}${postUrl}` },
  ]

  // Article structured data
  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `https://metallography.org${post.image || '/logo.png'}`,
    datePublished: post.published_at,
    dateModified: post.published_at,
    author: {
      '@type': 'Organization',
      name: post.author || 'Metallography.org',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Metallography.org',
      logo: {
        '@type': 'ImageObject',
        url: 'https://metallography.org/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://metallography.org/blog/${slug}`,
    },
    articleSection: post.category,
  }

  // Breadcrumb structured data
  const breadcrumbStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://metallography.org',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://metallography.org/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://metallography.org/blog/${slug}`,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />
      <div className="container-custom py-8 md:py-14">
        <article className="max-w-[46rem] mx-auto">
          <header className="mb-8 md:mb-10">
            <p className="text-sm text-gray-500 mb-4">
              <Link href="/blog" className="text-gray-600 hover:text-primary-600">
                Blog
              </Link>
              {' / '}
              <Link href={`/blog?category=${encodeURIComponent(post.category)}`} className="text-gray-600 hover:text-primary-600">
                {post.category}
              </Link>
            </p>
            <h1 className="text-3xl md:text-[2.625rem] font-bold mb-4 text-gray-900 leading-tight">{post.title}</h1>
            <p className="text-sm md:text-base text-gray-500 mb-0">
              {post.author && <>{post.author} · </>}
              <time dateTime={post.published_at}>{formatPostDate(post.published_at)}</time>
              {' · '}
              {post.read_time || '2 min read'}
            </p>
          </header>

          {post.image && (
            <div className="relative aspect-[16/9] mb-8 md:mb-10 rounded overflow-hidden bg-gray-100">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 736px"
                priority
              />
            </div>
          )}

          <div
            className="markdown-content blog-content prose max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <footer className="mt-10 md:mt-12 pt-6 border-t border-gray-200 text-sm text-gray-600 space-y-3">
            {post.tags.length > 0 && (
              <p className="mb-0">
                Filed under{' '}
                {post.tags.map((tag, index) => (
                  <span key={tag}>
                    {index > 0 && ', '}
                    <Link href={`/blog?tag=${encodeURIComponent(tag)}`} className="text-primary-600 hover:text-primary-700">
                      {tag}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            <p className="mb-0">
              Share:{' '}
              {shareLinks.map((link, index) => (
                <span key={link.label}>
                  {index > 0 && ', '}
                  <a
                    href={link.href}
                    {...(link.label === 'Email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="text-primary-600 hover:text-primary-700"
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </p>
            <p className="mb-0">
              For full step-by-step procedures, see the{' '}
              <Link href="/guides" className="text-primary-600 hover:text-primary-700">
                preparation guides
              </Link>
              .
            </p>
          </footer>

          <RelatedPosts posts={relatedPosts} />
        </article>
      </div>
    </>
  )
}
