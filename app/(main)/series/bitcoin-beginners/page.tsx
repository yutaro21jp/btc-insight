import Link from 'next/link'
import styles from '@/components/BitcoinReference.module.css'
import PostTitle from '@/components/PostTitle'
import SafeImage from '@/components/SafeImage'
import { bitcoinBeginnerSeries, getBitcoinBeginnerArticles } from '@/lib/bitcoin-beginner-series'
import { pageMetadata, siteName } from '@/lib/site'

const { title, description, path } = bitcoinBeginnerSeries

export const metadata = pageMetadata(`${title} | ${siteName}`, description, path)

export default function BitcoinBeginnerSeriesPage() {
  const articles = getBitcoinBeginnerArticles()

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.compactTitle}>{title}</h1>
        <p>{description}</p>
      </header>
      {articles.length > 0 ? (
        <ol className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
          {articles.map(({ post, number }) => (
            <li key={post.slug} value={number} className="py-5 sm:py-6">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid items-center gap-4 rounded-md sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6"
              >
                <SafeImage
                  src={post.image}
                  alt={post.imageAlt ?? ''}
                  width={800}
                  height={450}
                  sizes="(min-width: 928px) 350px, (min-width: 640px) 40vw, 100vw"
                  className="aspect-video w-full rounded-md bg-amber-50 object-cover"
                />
                <div>
                  <p className="text-sm font-semibold tabular-nums text-amber-800">第{number}回</p>
                  <h2 className="mt-1 text-xl font-bold leading-snug [word-break:auto-phrase] group-hover:underline group-hover:underline-offset-4">
                    <PostTitle title={post.title} />
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{post.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-8 text-gray-600">記事を準備しています。</p>
      )}
    </div>
  )
}
