import PostCard from '@/components/PostCard'
import TaxonomySidebar from '@/components/TaxonomySidebar'
import type { Post, Term } from '@/lib/posts'
import { absoluteUrl, serializeJsonLd } from '@/lib/site'

export default function TermPosts({
  term,
  kind,
  posts,
}: {
  term: Term
  kind: 'categories' | 'tags'
  posts: Post[]
}) {
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'ホーム', path: '/' },
      { name: 'ブログ', path: '/blog' },
      { name: term.name, path: `/${kind}/${encodeURIComponent(term.slug)}` },
    ].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }

  return (
    <div className="pt-6 sm:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      <h1 className="mb-2 flex flex-wrap items-baseline gap-x-3 text-2xl font-bold text-gray-900 sm:text-3xl lg:mb-6">
        {term.name}
        <span className="text-sm font-normal text-gray-600">{posts.length}件</span>
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <TaxonomySidebar />
      </div>
    </div>
  )
}
