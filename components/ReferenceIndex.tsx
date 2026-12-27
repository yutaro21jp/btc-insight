'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { bitcoinContentLinks } from '@/lib/bitcoin-content'
import SafeImage from './SafeImage'
import styles from './BitcoinReference.module.css'

type Destination = { id: string; label: string; title?: string }
type IndexKind = (typeof bitcoinContentLinks)[number]['kind']

const indexes = {
  series: { heading: '各部の目次', grid: 'gap-1 sm:grid-cols-2 lg:grid-cols-1' },
  glossary: {
    heading: '五十音索引',
    grid: 'grid-cols-6 gap-y-1 sm:flex lg:grid lg:grid-cols-5 lg:gap-1',
  },
  timeline: {
    heading: '年別の目次',
    grid: 'grid-cols-6 gap-0.5 text-sm tabular-nums min-[360px]:grid-cols-7 sm:grid-cols-10 lg:grid-cols-4 lg:gap-1',
  },
  calendar: {
    heading: '月別の目次',
    grid: 'grid-cols-4 gap-1 text-sm tabular-nums sm:grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))] lg:grid-cols-4',
  },
}

function ReferenceBanners({ current }: { current: IndexKind }) {
  return (
    <nav aria-label="その他のコンテンツ" className={styles.banners}>
      {bitcoinContentLinks
        .filter(({ kind }) => kind !== current)
        .map(({ path, label, title, image }) => (
          <Link
            key={path}
            href={path}
            aria-label={title}
            className="group flex items-center gap-3 overflow-hidden rounded-lg border bg-surface pr-3 text-sm font-bold text-heading transition-colors hover:border-amber-600 hover:bg-tint"
          >
            <SafeImage
              src={image}
              alt=""
              width={80}
              height={52}
              className="h-[3.25rem] w-20 shrink-0 object-cover md:w-16 lg:w-20"
            />
            <span className="group-hover:underline group-hover:underline-offset-4">{label}</span>
            <span aria-hidden="true" className="ml-auto text-accent">
              →
            </span>
          </Link>
        ))}
    </nav>
  )
}

export default function ReferenceIndex({ kind, items }: { kind: IndexKind; items: Destination[] }) {
  const series = kind === 'series'
  const glossary = kind === 'glossary'
  const { heading, grid } = indexes[kind]
  const [active, setActive] = useState('')

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null)
    function update() {
      if (!desktop.matches) {
        setActive('')
        return
      }
      // Use the reading position, including when the URL points to an episode within a part.
      const top = Math.max(40, window.innerHeight * 0.15)
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= top)
      // Short final months and years cannot always reach the top of the viewport.
      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
      ) {
        const target = sections.find((section) => section.matches(':target'))
        setActive(
          target && target.getBoundingClientRect().top >= 0
            ? target.id
            : (sections.at(-1)?.id ?? '')
        )
        return
      }
      setActive(current?.id ?? sections[0]?.id ?? '')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [items])

  return (
    <div className={styles.sidebar} data-kind={kind}>
      {items.length > 0 && (
        <div className={styles.indexTrack}>
          <nav
            aria-label={heading}
            id={series ? 'parts' : undefined}
            className={`${styles.indexNav} scroll-mt-4 rounded-lg bg-tint p-2 sm:p-3 lg:border lg:bg-panel lg:p-4`}
          >
            <div className="mb-3 hidden items-center justify-between px-2 lg:flex">
              <h2 className="font-bold text-heading">{heading}</h2>
              {glossary && (
                <a
                  className="text-sm text-muted hover:text-accent hover:underline"
                  href="#glossary-search"
                >
                  検索へ ↑
                </a>
              )}
            </div>
            <ul className={`grid ${grid}`}>
              {items.map(({ id, label, title }) => (
                <li
                  key={id}
                  className={
                    !glossary
                      ? undefined
                      : label === '英数字'
                        ? 'col-span-2 sm:flex-[1.5] lg:col-span-full'
                        : 'sm:flex-1'
                  }
                >
                  <a
                    href={'#' + id}
                    onClick={() => {
                      const section = document.getElementById(id)
                      if (section instanceof HTMLDetailsElement) section.open = true
                    }}
                    aria-current={active === id ? 'location' : undefined}
                    className={`flex min-h-11 items-center rounded-md hover:bg-highlight lg:aria-[current=location]:bg-highlight lg:aria-[current=location]:font-bold ${
                      series
                        ? 'gap-3 px-3 py-2 text-sm leading-relaxed lg:flex-col lg:items-start lg:gap-0.5 lg:py-2.5'
                        : 'justify-center'
                    }`}
                  >
                    <span className="shrink-0 font-bold text-accent">{label}</span>
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
      <ReferenceBanners current={kind} />
    </div>
  )
}
