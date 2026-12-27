import Link from 'next/link'
import EmptyPosts from '@/components/EmptyPosts'
import { NewsletterLink } from '@/components/Newsletter'
import PostCard from '@/components/PostCard'
import { bitcoinContentLinks } from '@/lib/bitcoin-content'
import { getPosts } from '@/lib/posts'

export default function HomePage() {
  const posts = getPosts()
  const welcomePost = posts.find((post) => post.slug === 'welcome')
  const featured = (
    welcomePost ? [welcomePost, ...posts.filter((post) => post.slug !== 'welcome')] : posts
  ).slice(0, 12)
  const nextPost = posts.find((post) => !featured.includes(post))

  return (
    <>
      <div className="my-7 flex flex-col items-center gap-5 text-center sm:my-9 md:flex-row md:justify-between md:text-left">
        <h1 className="text-lg min-[360px]:text-xl font-bold leading-relaxed text-gray-900 [text-wrap:balance] [word-break:auto-phrase] lg:text-2xl">
          <span className="inline-block">ビットコインの最新ニュースを、</span>
          <span className="inline-block">日本語で、わかりやすく。</span>
        </h1>
        <NewsletterLink />
      </div>
      {featured.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <EmptyPosts />
      )}
      <div className="text-center mt-8">
        <Link
          href={nextPost ? `/blog#post-${nextPost.slug}` : '/blog'}
          className="inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          {nextPost ? '記事をさらに見る →' : '記事一覧を見る →'}
        </Link>
      </div>
      <nav
        aria-label="ビットコインの特集と資料"
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {bitcoinContentLinks.map(({ path, title, description }) => (
          <Link
            key={path}
            href={path}
            className="group block rounded-lg border border-gray-200 p-5 hover:border-amber-600 hover:bg-amber-50"
          >
            <span className="flex items-start justify-between gap-3 font-bold [word-break:auto-phrase] text-amber-800 group-hover:underline group-hover:underline-offset-4">
              {title}
              <span aria-hidden="true" className="shrink-0">
                →
              </span>
            </span>
            <span className="mt-1.5 block text-sm leading-relaxed text-gray-600">
              {description}
            </span>
          </Link>
        ))}
      </nav>
    </>
  )
}
