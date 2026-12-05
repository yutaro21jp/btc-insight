'use client'

import Image from 'next/image'
import { useState } from 'react'

const shareButtonClassName =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-md border border-gray-200 bg-white px-1.5 text-xs font-semibold text-gray-700 hover:border-amber-600 hover:bg-amber-50 min-[375px]:gap-2 min-[375px]:px-2.5 min-[375px]:text-sm md:min-h-10'

export default function ShareButtons({ pageUrl, title }: { pageUrl: string; title: string }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const encodedUrl = encodeURIComponent(pageUrl)
  const encodedTitle = encodeURIComponent(title)
  const shareLinks = [
    {
      name: 'Blogstr',
      href: 'https://blogstr.net/post',
      label: '記事のURLをコピーしてBlogstrの投稿画面を開く',
      onClick: copyUrl,
      logo: (
        <Image
          src="/images/common/blogstr-share-icon.png"
          alt=""
          width={20}
          height={20}
          className="size-5 shrink-0"
        />
      ),
    },
    {
      name: 'X',
      href: 'https://twitter.com/intent/tweet?url=' + encodedUrl + '&text=' + encodedTitle,
      logo: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-4 shrink-0 text-gray-900"
          aria-hidden="true"
        >
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.84-6.317-6.109 6.317H.727l8.49-9.71L0 1.154h7.594l4.95 5.359L18.901 1.153zm-.742 19.14L6.67 3.08H4.41l13.17 17.19h2.26z"></path>
        </svg>
      ),
    },
    {
      name: 'Bluesky',
      href: 'https://bsky.app/intent/compose?text=' + encodeURIComponent(title + ' ' + pageUrl),
      logo: (
        <svg
          viewBox="-50 -70 430 390"
          fill="currentColor"
          className="size-5 shrink-0 text-blue-500"
          aria-hidden="true"
        >
          <path d="M180 141.964C163.699 110.262 119.308 51.1817 78.0347 22.044C38.4971 -5.86834 23.414 -1.03207 13.526 3.43594C2.08093 8.60755 0 26.1785 0 36.5164C0 46.8542 5.66748 121.272 9.36416 133.694C21.5786 174.738 65.0603 188.607 105.104 184.156C107.151 183.852 109.227 183.572 111.329 183.312C109.267 183.642 107.19 183.924 105.104 184.156C46.4204 192.847 -5.69621 214.233 62.6582 290.33C137.848 368.18 165.705 273.637 180 225.702C194.295 273.637 210.76 364.771 295.995 290.33C360 225.702 313.58 192.85 254.896 184.158C252.81 183.926 250.733 183.645 248.671 183.315C250.773 183.574 252.849 183.855 254.896 184.158C294.94 188.61 338.421 174.74 350.636 133.697C354.333 121.275 360 46.8568 360 36.519C360 26.1811 357.919 8.61012 346.474 3.43851C336.586 -1.02949 321.503 -5.86576 281.965 22.0466C240.692 51.1843 196.301 110.262 180 141.964Z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/sharer/sharer.php?u=' + encodedUrl,
      logo: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-4 shrink-0 text-blue-700"
          aria-hidden="true"
        >
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.815c-3.238 0-5.185 1.237-5.185 5.007v2.993z" />
        </svg>
      ),
    },
    {
      name: 'LINE',
      href:
        'https://social-plugins.line.me/lineit/share?url=' + encodedUrl + '&text=' + encodedTitle,
      logo: (
        <Image
          src="/images/common/line-brand-icon.png"
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 md:size-5"
        />
      ),
    },
  ]

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(pageUrl)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('manual')
    }
  }

  return (
    <div className="mt-6">
      <div role="group" aria-label="記事をシェア" className="grid max-w-sm grid-cols-3 gap-2">
        {shareLinks.map(({ name, href, logo, label, onClick }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={shareButtonClassName}
            aria-label={label ?? name + 'で共有'}
            title={label}
            onClick={onClick}
          >
            {logo}
            {name}
          </a>
        ))}
        <button
          type="button"
          onClick={copyUrl}
          className={shareButtonClassName + ' cursor-pointer'}
        >
          {copyStatus === 'copied' ? 'コピー済み' : 'URLをコピー'}
        </button>
      </div>
      <span role="status" className="sr-only">
        {copyStatus === 'copied' && '記事のURLをコピーしました。'}
        {copyStatus === 'manual' && 'URL欄からコピーできます。'}
      </span>
      {copyStatus === 'manual' && (
        <label className="mt-2 block text-sm text-gray-700">
          URLを選択してコピー
          <input
            type="text"
            readOnly
            value={pageUrl}
            onFocus={(event) => event.currentTarget.select()}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </label>
      )}
    </div>
  )
}
