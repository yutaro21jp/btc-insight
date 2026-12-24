import Image from 'next/image'
import Link from 'next/link'
import styles from './NotFoundContent.module.css'

// bitcoin-cli getblockhash 404
const blockHash = '00000000e1c14f433f188468b2bb6e634fb5381d2c8c1e98e1f87a90842073e8'

function Pixel404() {
  return (
    <svg aria-hidden="true" viewBox="0 0 29 12" className={styles.digits} fill="currentColor">
      <path d="M5 0h3v6h1v2H8v3H5V8H0V5h1V4h1V3h1V2h1V1h1zm0 4H4v1H3v1h2z" fillRule="evenodd" />
      <path d="M12 0h5v1h1v1h1v7h-1v1h-1v1h-5v-1h-1V9h-1V2h1V1h1zm1 2v7h3V2z" fillRule="evenodd" />
      <path
        d="M25 0h3v6h1v2h-1v3h-3V8h-5V5h1V4h1V3h1V2h1V1h1zm0 4h-1v1h-1v1h2z"
        fillRule="evenodd"
      />
    </svg>
  )
}

export default function NotFoundContent() {
  return (
    <section className={styles.scene}>
      <Image
        src="/images/common/block-404.webp"
        width={1774}
        height={887}
        alt=""
        className={styles.art}
        loading="eager"
      />
      <div className={styles.message}>
        <h1>
          <span className="sr-only">404　</span>
          <Pixel404 />
          ページが見つかりません
        </h1>
        <nav aria-label="ページを探す" className={styles.links}>
          <Link href="/">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
              <path d="M8 1h2v2H8v2H6v2H4v1h13v2H4v1h2v2h2v2h2v2H8v-2H6v-2H4v-2H2V7h2V5h2V3h2z" />
            </svg>
            ホームへ戻る
          </Link>
          <Link href="/blog">記事一覧を見る</Link>
        </nav>
        <a
          className={styles.block}
          href={`https://blockstream.info/block/${blockHash}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            aria-hidden="true"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="m16 2 13 7v14l-13 7-13-7V9zM3 9l13 7 13-7M16 16v14" />
          </svg>
          <span>
            ブロック #404 は見つかりました
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="ml-2 inline-block align-middle"
            >
              <path d="M6 3H3v10h10v-3M8 1.5h6.5V8M14 2 7 9" />
            </svg>
            <time dateTime="2009-01-14T03:43:12Z">2009-01-14 03:43:12 UTC</time>
            <span className="sr-only">Blockstreamでブロックの記録を確認（新しいタブで開く）</span>
          </span>
        </a>
      </div>
    </section>
  )
}
