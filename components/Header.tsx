'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { bitcoinContentLinks } from '@/lib/bitcoin-content'

const headerLinkClass =
  'flex min-h-11 items-center rounded px-3 hover:bg-amber-50 hover:text-amber-900 md:px-0 md:hover:bg-transparent aria-[current=page]:text-amber-800 aria-[current=page]:font-bold'

export default function Header() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<'mobile' | 'contents' | null>(null)
  const header = useRef<HTMLElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const contentsToggle = useRef<HTMLButtonElement>(null)
  const isMobileOpen = openMenu === 'mobile'
  const isContentsOpen = openMenu === 'contents'

  function closeAfterNavigation() {
    setOpenMenu(null)
  }

  useEffect(() => {
    if (!openMenu) return

    const desktopWidth = window.matchMedia('(min-width: 768px)')
    function closeMenu() {
      setOpenMenu(null)
    }
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenu()
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (header.current?.contains(document.activeElement)) {
        const toggle = openMenu === 'mobile' ? mobileToggle.current : contentsToggle.current
        toggle?.focus()
      }
      closeMenu()
    }

    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    desktopWidth.addEventListener('change', closeMenu)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
      desktopWidth.removeEventListener('change', closeMenu)
    }
  }, [openMenu])

  return (
    <header ref={header} className="w-full border-b">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 sm:px-6 lg:px-8 py-2 md:flex-nowrap">
        <Link href="/" className="flex cursor-pointer items-center" onClick={closeAfterNavigation}>
          <Image
            src="/images/common/btc-insight-header.webp"
            alt="BTCインサイト"
            width={2048}
            height={300}
            className="h-auto w-48"
            priority
          />
        </Link>

        <button
          ref={mobileToggle}
          type="button"
          aria-label={isMobileOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={isMobileOpen}
          aria-controls="site-navigation"
          className="grid size-11 place-items-center rounded border border-gray-200 text-gray-800 hover:bg-amber-50 md:hidden"
          onClick={() => setOpenMenu(isMobileOpen ? null : 'mobile')}
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={isMobileOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>

        <nav
          id="site-navigation"
          aria-label="メイン"
          className={
            (isMobileOpen ? 'block' : 'hidden') +
            ' mt-2 w-full border-t border-gray-100 pt-2 text-base font-medium text-gray-700 md:mt-0 md:block md:w-auto md:border-0 md:pt-0'
          }
        >
          <ul className="flex flex-col md:flex-row md:items-center md:gap-6">
            <li>
              <Link
                href="/"
                aria-current={pathname === '/' ? 'page' : undefined}
                className={headerLinkClass}
                onClick={closeAfterNavigation}
              >
                ホーム
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                aria-current={pathname === '/blog' ? 'page' : undefined}
                className={headerLinkClass}
                onClick={closeAfterNavigation}
              >
                記事
              </Link>
            </li>
            <li className="relative my-1 border-y border-gray-100 py-1 md:my-0 md:border-0 md:py-0">
              <button
                ref={contentsToggle}
                type="button"
                aria-expanded={isContentsOpen}
                aria-controls="site-content-navigation"
                className="hidden min-h-11 cursor-pointer items-center gap-2 rounded hover:text-amber-900 aria-expanded:text-amber-800 md:flex"
                onClick={() => setOpenMenu(isContentsOpen ? null : 'contents')}
              >
                コンテンツ
                <span
                  aria-hidden="true"
                  className={
                    'size-1.5 border-b border-r border-current ' +
                    (isContentsOpen ? 'rotate-[225deg]' : '-translate-y-0.5 rotate-45')
                  }
                />
              </button>
              <p className="px-3 pb-1 pt-2 text-xs font-semibold text-gray-600 md:hidden">
                コンテンツ
              </p>
              <ul
                id="site-content-navigation"
                aria-label="コンテンツ"
                className={
                  (isContentsOpen ? 'md:block' : 'md:hidden') +
                  ' md:absolute md:left-0 md:top-full md:z-30 md:mt-2 md:w-48 md:rounded-lg md:border md:border-gray-200 md:bg-white md:p-1.5 md:shadow-sm'
                }
              >
                {bitcoinContentLinks.map(({ path, label }) => (
                  <li key={path}>
                    <Link
                      href={path}
                      aria-current={pathname === path ? 'page' : undefined}
                      className="flex min-h-11 items-center rounded px-3 pl-6 hover:bg-amber-50 hover:text-amber-900 aria-[current=page]:bg-amber-50 aria-[current=page]:font-bold aria-[current=page]:text-amber-900 md:pl-3"
                      onClick={closeAfterNavigation}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link
                href="https://diamondhandscommunity.substack.com/about"
                target="_blank"
                rel="noopener noreferrer"
                className={headerLinkClass}
                onClick={closeAfterNavigation}
              >
                後援
              </Link>
            </li>
            <li>
              <Link
                href="https://diamondhandscommunity.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className={headerLinkClass}
                onClick={closeAfterNavigation}
              >
                ニュースレター
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
