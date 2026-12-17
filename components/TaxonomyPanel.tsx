'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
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
  const [openOffset, setOpenOffset] = useState<number | null>(null)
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

  const expanded = openOffset !== null && tags.length > limit
  return (
    <aside>
      <div
        ref={panel}
        className={
          expanded
            ? 'space-y-4 lg:[@media(min-height:600px)]:mt-[var(--open-offset)]'
            : 'space-y-4 lg:[@media(min-height:600px)]:sticky top-8'
        }
        style={expanded ? ({ '--open-offset': `${openOffset}px` } as CSSProperties) : undefined}
      >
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
                <details
                  className="group mt-2"
                  onToggle={(event) => {
                    const box = panel.current
                    if (!event.currentTarget.open || !box) return setOpenOffset(null)
                    // Keep the opening position in document flow, without sticking in either direction.
                    setOpenOffset(
                      box.getBoundingClientRect().top -
                        box.parentElement!.getBoundingClientRect().top
                    )
                  }}
                >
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
