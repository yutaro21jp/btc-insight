import Glossary from '@/components/Glossary'
import styles from '@/components/BitcoinReference.module.css'
import { bitcoinReference } from '@/lib/bitcoin-reference'
import { pageMetadata, siteName } from '@/lib/site'

const { title, description, path } = bitcoinReference.glossary

export const metadata = pageMetadata(`${title} | ${siteName}`, description, path, {
  path: bitcoinReference.glossary.image,
  width: 1200,
  height: 675,
  alt: '窓辺の机で開いた辞書に、虫眼鏡とビットコインのコインが置かれている',
})

export default function GlossaryPage() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.compactTitle}>
          <a href={path} className="cursor-pointer">
            {title}
          </a>
        </h1>
        <p>{description}</p>
      </header>
      <Glossary />
    </div>
  )
}
