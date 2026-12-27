'use client'

import Link from 'next/link'
import { useState } from 'react'
import ReferenceIndex from '@/components/ReferenceIndex'
import styles from '@/components/BitcoinReference.module.css'
import { glossary } from '@/content/bitcoin-glossary'
import { normalizeSearch } from '@/lib/normalize-search'

export default function Glossary() {
  const [query, setQuery] = useState('')
  const key = normalizeSearch(query)
  const groups = Object.entries(glossary)
    .map(([label, entries]) => ({
      label,
      entries: entries.filter(([name, english, reading]) =>
        [name, english, reading].some((value) => normalizeSearch(value).includes(key))
      ),
    }))
    .filter((group) => group.entries.length)
  const count = groups.reduce((sum, g) => sum + g.entries.length, 0)
  return (
    <div id="index" className={`${styles.indexLayout} scroll-mt-6 lg:grid-rows-[max-content_1fr]`}>
      <div className="flex min-w-0 items-center gap-3 lg:col-start-1">
        <div className="relative min-w-0 flex-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="absolute left-4 top-3.5 size-5 text-muted"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            id="glossary-search"
            aria-label="用語を検索"
            placeholder="例：秘密鍵、UTXO"
            className="h-12 w-full scroll-mt-6 rounded-lg border border-control pl-11 pr-3"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <span role="status" className="text-sm text-muted">
          {count}語
        </span>
      </div>
      <ReferenceIndex
        kind="glossary"
        items={groups.map(({ label }) => ({ id: 'row-' + label, label }))}
      />
      {groups.length > 0 ? (
        <div className="min-w-0 lg:col-start-1">
          {groups.map(({ label, entries }) => (
            <section
              key={label}
              id={'row-' + label}
              className="scroll-mt-4 border-t border-line pb-6"
            >
              <div className="flex items-center justify-between pt-3">
                <h2 className="text-2xl font-bold text-accent">{label}</h2>
                <a className="py-3 text-sm text-muted hover:underline lg:hidden" href="#index">
                  索引に戻る ↑
                </a>
              </div>
              <dl className="divide-y divide-line">
                {entries.map(([name, english, , definition, article]) => (
                  <div key={name} className="grid gap-2 py-5 sm:grid-cols-[30%_1fr] sm:gap-6">
                    <dt className="font-bold text-lg">
                      {name}
                      <span lang="en" className="block text-sm font-normal text-muted">
                        {english}
                      </span>
                    </dt>
                    <dd className="leading-7 text-secondary">
                      {definition}
                      {article && (
                        <Link
                          className="mt-1 block w-fit text-sm font-semibold text-accent hover:underline underline-offset-4"
                          aria-label={name + 'の関連記事を読む'}
                          href={'/blog/' + article}
                        >
                          関連記事を読む →
                        </Link>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      ) : (
        <p className="my-10 text-center lg:col-start-1">
          該当する用語がありません。
          <button className="p-2 text-accent underline" onClick={() => setQuery('')}>
            すべて表示
          </button>
        </p>
      )}
    </div>
  )
}
