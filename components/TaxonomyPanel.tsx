'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Term } from '@/lib/posts'

function TermLinks({ kind, terms }: { kind: 'categories' | 'tags'; terms: Term[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {terms.map((term) => (
        <Link
          key={term.slug}
          href={`/${kind}/${encodeURIComponent(term.slug)}`}
          className="rounded-full border bg-white px-3 py-1 text-sm text-gray-700 transition hover:border-orange-400 [overflow-wrap:anywhere]"
        >
          {term.name}
        </Link>
      ))}
    </div>
  )
}

export default function TaxonomyPanel({
  categories,
  tags,
  children,
}: {
  categories: Term[]
  tags: Term[]
  children: ReactNode
}) {
  const [limit, setLimit] = useState(8)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1280px) and (min-height: 680px)')
    const medium = window.matchMedia('(min-width: 1024px) and (min-height: 680px)')
    function updateLimit() {
      setLimit(wide.matches ? 16 : medium.matches ? 12 : 8)
    }
    updateLimit()
    for (const query of [wide, medium]) query.addEventListener('change', updateLimit)
    return () => {
      for (const query of [wide, medium]) query.removeEventListener('change', updateLimit)
    }
  }, [])

  useEffect(() => {
    const box = panel.current
    const column = box?.parentElement
    if (!box || !column) return

    const gap = parseFloat(getComputedStyle(box).top)
    let height = box.offsetHeight
    let previousY = window.scrollY
    let overflow = 0
    let offset = 0

    // Let a tall sidebar travel with the page until its leading or trailing edge
    // is visible. Sticky positioning still keeps it inside the article grid.
    const scroll = () => {
      const y = window.scrollY
      const next = Math.min(overflow, Math.max(0, offset + y - previousY))
      previousY = y
      if (next === offset) return
      offset = next
      box.style.top = offset ? `${gap - offset}px` : ''
    }

    const measure = () => {
      const sticky = getComputedStyle(box).position === 'sticky'
      const nextHeight = box.offsetHeight

      // Near the footer, grow the grid downwards rather than pushing the
      // toggle above the viewport when the extra tags appear.
      if (sticky && nextHeight > height) {
        const { top, bottom } = column.getBoundingClientRect()
        const previousTop = Math.min(gap - offset, bottom - height)
        if (previousTop + nextHeight > bottom) {
          column.style.minHeight = `${previousTop - top + nextHeight}px`
        }
      } else if (!sticky || nextHeight < height) {
        column.style.minHeight = ''
      }

      height = nextHeight
      overflow = sticky ? Math.max(0, height + 2 * gap - window.innerHeight) : 0
      previousY = window.scrollY
      scroll()
      if (overflow) window.addEventListener('scroll', scroll, { passive: true })
      else window.removeEventListener('scroll', scroll)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(box)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', scroll)
      box.style.top = ''
      column.style.minHeight = ''
    }
  }, [])

  return (
    <aside>
      <div ref={panel} className="space-y-4 lg:sticky top-8">
        {children}
        <div className="rounded-lg bg-gray-100 p-6 space-y-6">
          {categories.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3">カテゴリ</h2>
              <TermLinks kind="categories" terms={categories} />
            </div>
          )}
          {tags.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3">タグ</h2>
              <TermLinks kind="tags" terms={tags.slice(0, limit)} />
              {tags.length > limit && (
                <details className="group mt-2">
                  <summary className="flex min-h-10 w-fit cursor-pointer list-none items-center gap-2 text-sm font-semibold text-amber-900 hover:underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">すべてのタグを見る（{tags.length}）</span>
                    <span className="hidden group-open:inline">タグを折りたたむ</span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 -translate-y-0.5 rotate-45 border-b-2 border-r-2 group-open:translate-y-0.5 group-open:rotate-[225deg]"
                    />
                  </summary>
                  <TermLinks kind="tags" terms={tags.slice(limit)} />
                </details>
              )}
            </div>
          )}
          {!categories.length && !tags.length && (
            <div>
              <h2 className="text-xl font-bold mb-3">ニュースレター</h2>
              <a
                href="https://diamondhandscommunity.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 hover:underline"
              >
                無料ニュースレターに登録
              </a>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
