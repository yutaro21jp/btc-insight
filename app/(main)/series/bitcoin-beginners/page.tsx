import Link from 'next/link'
import styles from '@/components/BitcoinReference.module.css'
import SafeImage from '@/components/SafeImage'
import { bitcoinBeginnerSeries, getBitcoinBeginnerSeriesParts } from '@/lib/bitcoin-beginner-series'
import { pageMetadata, siteName } from '@/lib/site'

const { title, description, path } = bitcoinBeginnerSeries

export const metadata = pageMetadata(`${title} | ${siteName}`, description, path)

export default function BitcoinBeginnerSeriesPage() {
  const parts = getBitcoinBeginnerSeriesParts()

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.compactTitle}>{title}</h1>
        <p>{description}</p>
      </header>
      <nav
        aria-label="各部の目次"
        id="parts"
        className="mt-6 scroll-mt-4 rounded-lg bg-amber-50 p-2 sm:p-3"
      >
        <ul className="grid gap-1 sm:grid-cols-2">
          {parts
            .filter(({ articles }) => articles.length > 0)
            .map(({ part, title }) => (
              <li key={part}>
                <a
                  href={'#part-' + part}
                  className="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm leading-relaxed text-gray-800 hover:bg-amber-100"
                >
                  <span className="shrink-0 font-bold text-amber-800">第{part}部</span>
                  {title}
                </a>
              </li>
            ))}
        </ul>
      </nav>
      <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
        {parts.map(({ part, title, articles }) => (
          <section key={part} aria-labelledby={`part-${part}`} className="py-4 sm:py-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2
                id={`part-${part}`}
                className="scroll-mt-6 text-lg font-bold leading-snug text-amber-800 sm:text-xl"
              >
                第{part}部：{title}
              </h2>
              {articles.length === 0 ? (
                <p className="shrink-0 text-sm text-gray-600">準備中</p>
              ) : (
                <a
                  href="#parts"
                  className="shrink-0 py-2 text-sm text-gray-600 hover:text-amber-800 hover:underline"
                >
                  目次へ ↑
                </a>
              )}
            </div>
            {articles.length > 0 && (
              <ol className="mt-4 divide-y divide-gray-200">
                {articles.map(({ post, number }) => (
                  <li
                    key={post.slug}
                    id={`episode-${number}`}
                    value={number}
                    className="scroll-mt-4 py-4 first:pt-0 last:pb-0 sm:py-5"
                  >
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
                        <p className="text-sm font-semibold tabular-nums text-gray-600">
                          第{number}回
                        </p>
                        <h3 className="mt-1 text-lg sm:text-xl font-bold leading-snug [text-wrap:pretty] [word-break:auto-phrase] [overflow-wrap:anywhere] group-hover:underline group-hover:underline-offset-4">
                          {post.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600">
                          {post.description}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
