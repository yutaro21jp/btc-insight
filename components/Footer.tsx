import Link from 'next/link'
import { bitcoinReference } from '@/lib/bitcoin-reference'

export default function Footer() {
  return (
    <footer className="mt-12">
      <p className="mx-auto max-w-7xl px-4 pb-6 text-center text-sm leading-relaxed text-gray-600">
        記事やサイトへのご指摘、テーマや企画のアイデアは、
        <Link
          href="https://github.com/yutaro21jp/btc-insight"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-amber-800 underline underline-offset-4"
        >
          GitHub
        </Link>
        にお寄せください。
      </p>
      <div className="border-t py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 sm:px-6 md:flex-row md:justify-between lg:px-8">
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6 order-1 md:order-2">
            <Link href="/" className="text-gray-500 hover:text-gray-900">
              ホーム
            </Link>
            <Link href="/blog" className="text-gray-500 hover:text-gray-900">
              記事
            </Link>
            <div className="flex gap-3 whitespace-nowrap">
              {Object.values(bitcoinReference).map(({ path, label }) => (
                <Link key={path} href={path} className="text-gray-500 hover:text-gray-900">
                  {label}
                </Link>
              ))}
            </div>
            <Link
              href="https://diamondhandscommunity.substack.com/about"
              className="text-gray-500 hover:text-gray-900"
              target="_blank"
              rel="noopener noreferrer"
            >
              後援
            </Link>
            <Link
              href="https://diamondhandscommunity.substack.com"
              className="text-gray-500 hover:text-gray-900"
              target="_blank"
              rel="noopener noreferrer"
            >
              ニュースレター
            </Link>
          </nav>
          <div className="text-sm text-gray-500 order-2 md:order-1 text-center md:text-left">
            &copy; {new Date().getFullYear()}{' '}
            <Link href="/" className="hover:underline">
              BTCインサイト
            </Link>
            . All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
