'use client'

import Link from 'next/link'
import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react'
import { normalizeSearch } from '@/lib/normalize-search'
import type { Term } from '@/lib/posts'

function TermLinks({
  kind,
  terms,
  onNavigate,
}: {
  kind: 'categories' | 'tags'
  terms: Term[]
  onNavigate?: () => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {terms.map((term) => (
        <Link
          key={term.slug}
          onNavigate={onNavigate}
          prefetch={onNavigate ? false : undefined}
          href={`/${kind}/${encodeURIComponent(term.slug)}`}
          className="rounded-full border bg-white px-3 py-1 text-sm text-gray-700 transition hover:border-orange-400 [overflow-wrap:anywhere]"
        >
          {term.name}
        </Link>
      ))}
    </div>
  )
}

type TagPickerHandle = { open: () => void }

function TagPicker({ tags, ref }: { tags: Term[]; ref: Ref<TagPickerHandle> }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const key = normalizeSearch(query)
  const matches = tags.filter(
    (tag) => normalizeSearch(tag.name).includes(key) || normalizeSearch(tag.slug).includes(key)
  )

  useImperativeHandle(
    ref,
    () => ({
      open() {
        dialog.current?.showModal()
        // Reset while the list has a layout, before the first frame is painted.
        results.current?.scrollTo(0, 0)
      },
    }),
    []
  )

  return (
    <dialog
      ref={dialog}
      aria-labelledby="tag-picker-title"
      className="mx-auto mt-[max(1rem,calc(50dvh-18rem))] w-[calc(100%-2rem)] max-w-2xl max-h-none rounded-xl bg-white p-0 text-gray-900 shadow-xl backdrop:bg-gray-950/45"
      onClose={() => setQuery('')}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <div className="flex max-h-[min(36rem,calc(100dvh-2rem))] flex-col">
        <div className="shrink-0 px-5 pt-4 pb-4 sm:px-7 sm:pt-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 id="tag-picker-title" className="text-xl font-bold">
              タグから記事を探す
            </h2>
            <button
              type="button"
              aria-label="閉じる"
              className="-mr-2 grid size-10 shrink-0 place-items-center rounded-full text-gray-600 hover:bg-gray-100"
              onClick={() => dialog.current?.close()}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="size-5"
              >
                <path d="M6 6l12 12M6 18 18 6" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="search"
              aria-label="タグ名で絞り込む"
              placeholder="タグ名で絞り込む"
              className="h-11 min-w-0 flex-1 rounded-lg border border-gray-300 px-3 text-base placeholder:text-gray-500"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                results.current?.scrollTo(0, 0)
              }}
            />
            <span role="status" className="text-sm tabular-nums text-gray-600">
              {matches.length}件
            </span>
          </div>
        </div>
        <div
          ref={results}
          className="overflow-y-auto overscroll-contain scroll-py-2 px-5 pt-1 pb-6 sm:px-7 sm:pb-7 [&_a]:py-2 [&_a:hover]:bg-amber-50"
        >
          {matches.length > 0 ? (
            <TermLinks kind="tags" terms={matches} onNavigate={() => dialog.current?.close()} />
          ) : (
            <p className="text-sm text-gray-600">一致するタグがありません。</p>
          )}
        </div>
      </div>
    </dialog>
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
  const picker = useRef<TagPickerHandle>(null)
  const openTags = () => picker.current?.open()
  const [limit, setLimit] = useState(8)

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

  return (
    <>
      <nav
        aria-label="記事を探す"
        className="order-first flex flex-wrap items-center gap-x-4 border-b pb-1 text-sm font-medium text-gray-700 lg:hidden"
      >
        {categories.map((term) => (
          <Link
            key={term.slug}
            href={`/categories/${term.slug}`}
            className="flex min-h-11 items-center hover:text-amber-800"
          >
            {term.name}
          </Link>
        ))}
        {tags.length > 0 && (
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={openTags}
            className="ml-auto flex min-h-11 items-center gap-1 font-semibold text-amber-800"
          >
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 3h9l10 10-9 9L3 12Z" />
              <circle cx="8" cy="8" r="1.25" />
            </svg>
            タグで探す
          </button>
        )}
      </nav>
      <aside>
        <div className="space-y-4 lg:sticky lg:top-4 lg:max-h-[calc(100dvh-2rem)] lg:overflow-y-auto lg:[@media(min-height:600px)]:top-8 lg:[@media(min-height:600px)]:max-h-[calc(100dvh-4rem)]">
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
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    className="mt-2 flex min-h-10 items-center gap-2 text-sm font-semibold text-amber-900 hover:underline underline-offset-4"
                    onClick={openTags}
                  >
                    すべてのタグを見る（{tags.length}）
                    <span
                      aria-hidden="true"
                      className="size-2 rotate-45 border-t-2 border-r-2 border-current"
                    />
                  </button>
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
                  className="text-amber-800 hover:underline"
                >
                  無料ニュースレターに登録
                </a>
              </div>
            )}
          </div>
        </div>
      </aside>
      {tags.length > 0 && <TagPicker tags={tags} ref={picker} />}
    </>
  )
}
