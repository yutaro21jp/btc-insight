import Link from 'next/link'
import { bitcoinBeginnerSeries } from '@/lib/bitcoin-beginner-series'

export default function BitcoinBeginnerSeriesBanner({ className = '' }: { className?: string }) {
  const { path, title, description } = bitcoinBeginnerSeries

  return (
    <Link
      href={path}
      className={`group flex items-center justify-between gap-4 rounded-lg border border-accent-line bg-tint p-5 hover:border-amber-600 ${className}`}
    >
      <span>
        <span className="block font-bold text-emphasis group-hover:underline group-hover:underline-offset-4">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-secondary [word-break:auto-phrase]">
          {description}
        </span>
      </span>
      <span aria-hidden="true" className="shrink-0 text-accent">
        →
      </span>
    </Link>
  )
}
