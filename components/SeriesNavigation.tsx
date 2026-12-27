import Link from 'next/link'
import { bitcoinBeginnerSeries, getBitcoinBeginnerSeriesParts } from '@/lib/bitcoin-beginner-series'

export default function SeriesNavigation({ number }: { number: number }) {
  const episodes = getBitcoinBeginnerSeriesParts().flatMap((part) => part.articles)
  const previous = episodes.find((entry) => entry.number === number - 1)
  const next = episodes.find((entry) => entry.number === number + 1)

  return (
    <nav
      aria-label="入門シリーズを読み進める"
      className="mt-10 overflow-hidden rounded-lg border border-amber-200"
    >
      <Link
        href={bitcoinBeginnerSeries.path + '#episode-' + number}
        className="flex items-center justify-between gap-3 bg-amber-50 px-4 py-3 font-bold text-amber-900 hover:underline sm:px-5"
      >
        {bitcoinBeginnerSeries.title}
        <span className="shrink-0 text-sm font-medium">目次へ ↑</span>
      </Link>
      {(previous || next) && (
        <div className="grid auto-cols-fr divide-y sm:grid-flow-col sm:divide-x sm:divide-y-0">
          {[previous, next].map(
            (entry, index) =>
              entry && (
                <Link
                  href={'/blog/' + entry.post.slug}
                  key={entry.number}
                  className="group p-4 text-sm leading-relaxed hover:bg-amber-50 sm:p-5"
                >
                  <span className="font-bold text-amber-800">
                    {index === 0 ? '← 前の回' : '次の回 →'}　第{entry.number}回
                  </span>
                  <span className="mt-1 block font-semibold text-gray-900 group-hover:underline">
                    {entry.post.title}
                  </span>
                </Link>
              )
          )}
        </div>
      )}
    </nav>
  )
}
