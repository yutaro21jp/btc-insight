import Timeline from '@/components/Timeline'
import styles from '@/components/BitcoinReference.module.css'
import { bitcoinReference } from '@/lib/bitcoin-reference'
import { pageMetadata, siteName } from '@/lib/site'

const { title, description, path } = bitcoinReference.timeline

export const metadata = pageMetadata(`${title} | ${siteName}`, description, path, {
  path: bitcoinReference.timeline.image,
  width: 1200,
  height: 675,
  alt: '古いコンピュータから琥珀色のブロックが連なるアニメ風のイラスト',
})

export default function TimelinePage() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1>
          <a href={path} className="cursor-pointer">
            {title}
          </a>
        </h1>
        <p>{description}</p>
      </header>
      <Timeline />
    </div>
  )
}
