import EmptyPosts from '@/components/EmptyPosts'
import PostCard from '@/components/PostCard'
import TaxonomySidebar from '@/components/TaxonomySidebar'
import { getPosts } from '@/lib/posts'
import { absoluteUrl, pageMetadata, serializeJsonLd } from '@/lib/site'

export const metadata = pageMetadata(
  'ブログ | BTCインサイト',
  'BTCインサイトの最新ブログ記事一覧',
  '/blog'
)

export default function BlogPage() {
  const posts = getPosts()
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'ブログ', item: absoluteUrl('/blog') },
    ],
  }

  return (
    <div className="pt-6 sm:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      <h1 className="mb-2 flex items-baseline gap-3 text-2xl font-bold text-gray-900 sm:text-3xl lg:mb-6">
        記事一覧<span className="text-sm font-normal text-gray-600">{posts.length}件</span>
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
        <div className="lg:col-span-2">
          {posts.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} id={`post-${post.slug}`} />
              ))}
            </div>
          ) : (
            <EmptyPosts />
          )}
        </div>
        <TaxonomySidebar />
      </div>
    </div>
  )
}
