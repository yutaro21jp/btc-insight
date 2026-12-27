import Image from 'next/image'
import Link from 'next/link'
import { bitcoinContentLinks } from '@/lib/bitcoin-content'

const footerLinkClass =
  'inline-flex min-h-9 items-center rounded-sm hover:text-amber-800 hover:underline hover:underline-offset-4'

export default function Footer() {
  return (
    <footer className="mt-12">
      <div className="mx-auto mb-12 max-w-7xl px-4 text-center">
        <p className="mb-4 text-[13px] leading-relaxed text-gray-600">
          いいなと思ったら応援しよう！
        </p>
        <a
          href="https://satssupport.app/t/WnluRoWMMJSw"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full items-center justify-center gap-2.5 rounded-xl border border-gray-200 bg-white px-[17px] py-3.5 text-sm font-bold text-gray-800 shadow-sm hover:border-amber-600 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-800"
        >
          <Image
            src="/images/common/sats-support-bitcoin.svg"
            alt=""
            width={24}
            height={24}
            className="shrink-0"
          />
          <span>ビットコインで応援する</span>
        </a>
      </div>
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
      <div className="border-t py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 sm:px-6 md:flex-row md:justify-between lg:px-8">
          <nav
            aria-label="フッター"
            className="order-1 flex flex-col items-center gap-3 text-sm text-gray-600 md:order-2 md:items-end lg:flex-row lg:items-center lg:gap-6"
          >
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-end">
              <li>
                <Link href="/" className={footerLinkClass}>
                  ホーム
                </Link>
              </li>
              <li>
                <Link href="/blog" className={footerLinkClass}>
                  記事
                </Link>
              </li>
              <li>
                <Link
                  href="https://diamondhandscommunity.substack.com/about"
                  className={footerLinkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  後援
                </Link>
              </li>
              <li>
                <Link
                  href="https://diamondhandscommunity.substack.com"
                  className={footerLinkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ニュースレター
                </Link>
              </li>
            </ul>
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
              <span
                id="footer-content-label"
                className="whitespace-nowrap font-semibold text-gray-700"
              >
                コンテンツ
              </span>
              <ul
                aria-labelledby="footer-content-label"
                className="flex flex-wrap justify-center gap-x-3 gap-y-1 sm:gap-x-4"
              >
                {bitcoinContentLinks.map(({ path, label }) => (
                  <li key={path}>
                    <Link href={path} className={footerLinkClass + ' whitespace-nowrap'}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="order-2 text-center text-sm text-gray-600 md:order-1 md:text-left">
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
