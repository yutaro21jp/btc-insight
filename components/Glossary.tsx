'use client'

import Link from 'next/link'
import { useState } from 'react'
import { glossary } from '@/content/bitcoin-glossary'

function normalize(text: string) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96))
    .replace(/[\s・-]/g, '')
}

export default function Glossary() {
  const [query, setQuery] = useState('')
  const key = normalize(query)
  const groups = Object.entries(glossary)
    .map(([label, entries]) => ({
      label,
      entries: entries.filter(([name, english, reading]) =>
        [name, english, reading].some((value) => normalize(value).includes(key))
      ),
    }))
    .filter((group) => group.entries.length)
  const count = groups.reduce((sum, g) => sum + g.entries.length, 0)
  return (
    <div id="index" className="mt-6 scroll-mt-6">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="absolute left-4 top-3.5 size-5 text-gray-500"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="用語を検索"
            placeholder="例：秘密鍵、UTXO"
            className="h-12 w-full rounded-lg border border-gray-300 pl-11 pr-3"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <span role="status" className="text-sm text-gray-600">
          {count}語
        </span>
      </div>
      {groups.length > 0 ? (
        <>
          <nav aria-label="五十音索引" className="my-5 rounded-lg bg-amber-50 p-2">
            <ul className="grid grid-cols-6 gap-y-1 sm:flex">
              {groups.map(({ label }) => (
                <li
                  key={label}
                  className={label === '英数字' ? 'col-span-2 sm:flex-[1.5]' : 'sm:flex-1'}
                >
                  <a
                    className="grid min-h-11 place-items-center rounded font-bold text-amber-800 hover:bg-amber-100"
                    href={'#row-' + label}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {groups.map(({ label, entries }) => (
            <section
              key={label}
              id={'row-' + label}
              className="scroll-mt-4 border-t border-gray-200 pb-6"
            >
              <div className="flex items-center justify-between pt-3">
                <h2 className="text-2xl font-bold text-amber-800">{label}</h2>
                <a className="py-3 text-sm text-gray-600 hover:underline" href="#index">
                  索引に戻る ↑
                </a>
              </div>
              <dl className="divide-y divide-gray-100">
                {entries.map(([name, english, , definition, article]) => (
                  <div key={name} className="grid gap-2 py-5 sm:grid-cols-[30%_1fr] sm:gap-6">
                    <dt className="font-bold text-lg">
                      {name}
                      <span lang="en" className="block text-sm font-normal text-gray-500">
                        {english}
                      </span>
                    </dt>
                    <dd className="leading-7 text-gray-700">
                      {definition}
                      {article && (
                        <Link
                          className="mt-1 block w-fit text-sm font-semibold text-amber-800 hover:underline underline-offset-4"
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
        </>
      ) : (
        <p className="my-10 text-center">
          該当する用語がありません。
          <button className="p-2 text-amber-800 underline" onClick={() => setQuery('')}>
            すべて表示
          </button>
        </p>
      )}
    </div>
  )
}
