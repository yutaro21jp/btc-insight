import Link from 'next/link'
import EmptyPosts from '@/components/EmptyPosts'
import PostCard from '@/components/PostCard'
import { bitcoinBeginnerSeries } from '@/lib/bitcoin-beginner-series'
import { bitcoinReference } from '@/lib/bitcoin-reference'
import { getPosts } from '@/lib/posts'

export default function HomePage() {
  const posts = getPosts()
  const welcomePost = posts.find((post) => post.slug === 'welcome')
  const featured = (
    welcomePost ? [welcomePost, ...posts.filter((post) => post.slug !== 'welcome')] : posts
  ).slice(0, 12)

  return (
    <div className="max-w-7xl mx-auto px-4">
      <h1 className="text-xl text-center my-8">
        ビットコインの最新ニュースを、日本語で、わかりやすく。
      </h1>
      <div className="text-center mb-16">
        <a
          href="https://diamondhandscommunity.substack.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300"
        >
          無料ニュースレターに登録
        </a>
      </div>
      <Link
        href={bitcoinBeginnerSeries.path}
        className="group mb-8 flex items-center justify-between gap-4 rounded-lg border border-amber-200 bg-amber-50 p-5 hover:border-amber-600"
      >
        <span>
          <span className="block font-bold text-amber-900 group-hover:underline group-hover:underline-offset-4">
            {bitcoinBeginnerSeries.title}
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-gray-700">
            {bitcoinBeginnerSeries.description}
          </span>
        </span>
        <span aria-hidden="true" className="text-amber-800">
          →
        </span>
      </Link>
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
          href="/blog"
          className="inline-block bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
        >
          ▶︎ ブログ記事をさらに見る
        </Link>
      </div>
      <nav
        aria-label="ビットコインの年表と記念日"
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {Object.values(bitcoinReference).map(({ path, title, description }) => (
          <Link
            key={path}
            href={path}
            className="group block rounded-lg border border-gray-200 p-5 hover:border-amber-600 hover:bg-amber-50"
          >
            <span className="flex items-start justify-between gap-3 font-bold text-amber-800 group-hover:underline group-hover:underline-offset-4">
              {title}
              <span aria-hidden="true">→</span>
            </span>
            <span className="mt-1.5 block text-sm leading-relaxed text-gray-600">
              {description}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
