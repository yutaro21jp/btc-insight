import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AuthorBio from '@/components/AuthorBio'
import BitcoinBeginnerSeriesBanner from '@/components/BitcoinBeginnerSeriesBanner'
import Markdown from '@/components/Markdown'
import Newsletter from '@/components/Newsletter'
import PostCard from '@/components/PostCard'
import SafeImage from '@/components/SafeImage'
import ShareButtons from '@/components/ShareButtons'
import { bitcoinBeginnerSeries } from '@/lib/bitcoin-beginner-series'
import { getPostBySlug, getPosts, getRelatedPosts } from '@/lib/posts'
import { absoluteUrl, defaultOgImage, formatDate, serializeJsonLd, siteName } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }))
}

function getPost(slug: string) {
  return getPostBySlug(slug) ?? notFound()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const post = getPost((await params).slug)
  const title = `${post.title} | ${siteName}`
  const image = post.image ? absoluteUrl(post.image) : defaultOgImage
  const images = post.image && post.imageAlt ? [{ url: image, alt: post.imageAlt }] : [image]
  return {
    title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description: post.description,
      type: 'article',
      siteName,
      url: absoluteUrl(`/blog/${post.slug}`),
      images,
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
    },
    twitter: { card: 'summary_large_image', title, description: post.description, images },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  const { author } = post
  const beginnerEpisode = post.series?.slug === bitcoinBeginnerSeries.slug ? post.series : undefined
  const pageUrl = absoluteUrl(`/blog/${post.slug}`)
  const relatedPosts = getRelatedPosts(post)
  const authorTitle = [author?.title, author?.organization].filter(Boolean).join(' / ')
  const breadcrumbs = [
    { name: 'ホーム', href: '/' },
    { name: 'ブログ', href: '/blog' },
    ...post.categories
      .slice(0, 1)
      .map((term) => ({ name: term.name, href: `/categories/${encodeURIComponent(term.slug)}` })),
    { name: post.title, href: `/blog/${post.slug}` },
  ]
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      image: post.image ? absoluteUrl(post.image) : defaultOgImage,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      mainEntityOfPage: pageUrl,
      articleSection: post.categories[0]?.name,
      keywords: post.tags.map((term) => term.name),
      author: author
        ? {
            '@type': 'Person',
            name: author.name,
            url: absoluteUrl(`/authors/${author.slug}`),
          }
        : undefined,
      publisher: {
        '@type': 'Organization',
        name: siteName,
        logo: { '@type': 'ImageObject', url: absoluteUrl('/images/common/btc-insight-logo.webp') },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.href),
      })),
    },
    ...(post.faq.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faq.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]
      : []),
  ]
  const publicationDates = (
    <div className="text-sm text-gray-500">
      <p>
        公開日：<time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      {post.updated && (
        <p>
          更新日：<time dateTime={post.updated}>{formatDate(post.updated)}</time>
        </p>
      )}
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto py-10 sm:px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <nav aria-label="パンくずリスト" className="text-sm text-gray-500 mb-4 flex flex-wrap gap-1">
        {breadcrumbs.map((item, index) => (
          <span key={item.href} className="flex items-center gap-1">
            {index === breadcrumbs.length - 1 ? (
              <span className="inline-flex w-2 h-2 rounded-full bg-gray-400" aria-label="現在地" />
            ) : (
              <Link href={item.href} className="hover:underline">
                {item.name}
              </Link>
            )}
            {index < breadcrumbs.length - 1 && <span aria-hidden="true">/</span>}
          </span>
        ))}
      </nav>
      {beginnerEpisode && (
        <p className="mb-2 flex flex-wrap items-center gap-x-3 text-sm text-gray-600">
          <Link
            href={bitcoinBeginnerSeries.path}
            className="font-semibold text-amber-800 underline underline-offset-4"
          >
            {bitcoinBeginnerSeries.title}
          </Link>
          <span>第{beginnerEpisode.number}回</span>
        </p>
      )}
      <h1 className="mb-4 text-2xl font-bold leading-snug [word-break:auto-phrase] sm:text-3xl">
        {post.title}
      </h1>
      {post.showImage && post.image && (
        <SafeImage
          src={post.image}
          alt={post.imageAlt ?? post.title}
          width={800}
          height={450}
          sizes="(min-width: 768px) 768px, 100vw"
          className="rounded w-full h-auto mb-6"
        />
      )}
      <article className="text-gray-800 leading-relaxed break-words [overflow-wrap:anywhere]">
        <Markdown>{post.body}</Markdown>
      </article>
      {beginnerEpisode && <BitcoinBeginnerSeriesBanner className="mt-8" />}

      <div className="mt-10">
        {author ? (
          <section
            aria-labelledby="post-author-heading"
            className="relative rounded-lg border border-gray-200 px-3 pb-4 pt-5 max-[359px]:px-2 sm:px-5 sm:pb-5"
          >
            <h2
              id="post-author-heading"
              className="absolute -top-2.5 left-3 bg-white px-2 text-sm font-semibold leading-5 text-gray-700 sm:left-4"
            >
              執筆者
            </h2>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2">
              <Link href={`/authors/${author.slug}`} className="self-start">
                <SafeImage
                  src={author.image}
                  alt={author.name}
                  width={60}
                  height={60}
                  sizes="60px"
                  className="size-[60px] rounded-full object-cover"
                />
              </Link>
              <div className="contents sm:block">
                <div className="self-center">
                  <Link
                    href={`/authors/${author.slug}`}
                    className="text-sm font-semibold text-gray-800 hover:underline"
                  >
                    {author.name}
                  </Link>
                  {authorTitle && <p className="text-xs text-gray-500">{authorTitle}</p>}
                  {publicationDates}
                </div>
                {author.bio && (
                  <div className="col-span-full sm:mt-2">
                    <AuthorBio bio={author.bio} />
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : (
          publicationDates
        )}
      </div>

      {post.faq.length > 0 && (
        <section className="mt-10 bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">よくある質問</h2>
          <div className="space-y-4">
            {post.faq.map((faq) => (
              <div
                key={faq.question}
                className="p-4 bg-white rounded border border-gray-200 shadow-sm"
              >
                <p className="font-semibold text-gray-900">Q. {faq.question}</p>
                <p className="mt-2 text-gray-700 leading-relaxed">A. {faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {post.categories.length > 0 && (
        <div className="mt-10 flex items-center flex-wrap gap-2">
          <span className="text-lg font-semibold mr-2">カテゴリ：</span>
          {post.categories.map((term) => (
            <Link
              key={term.slug}
              href={`/categories/${encodeURIComponent(term.slug)}`}
              className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-300 transition"
            >
              {term.name}
            </Link>
          ))}
        </div>
      )}
      {post.tags.length > 0 && (
        <div className="mt-4 flex items-center flex-wrap gap-2">
          <span className="text-lg font-semibold mr-2">タグ：</span>
          {post.tags.map((term) => (
            <Link
              key={term.slug}
              href={`/tags/${encodeURIComponent(term.slug)}`}
              className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm hover:bg-pink-200 transition"
            >
              {term.name}
            </Link>
          ))}
        </div>
      )}
      <ShareButtons key={post.slug} pageUrl={pageUrl} title={post.title} />
      {relatedPosts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPosts.map((related) => (
              <PostCard key={related.slug} post={related} compact />
            ))}
          </div>
        </section>
      )}
      <Newsletter />
    </div>
  )
}
