import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp, { type OverlayOptions } from 'sharp'
import { getBitcoinBeginnerSeriesParts } from '../lib/bitcoin-beginner-series'

// Keep the same six references in the first two rows, regardless of publication order.
const references = [1, 2, 5, 9, 12, 13]
const width = 368
const height = 207
const gap = 12
const labelHeight = 26
const columns = 3

async function compareCovers() {
  const targets = process.argv.slice(2).map(Number)
  if (!targets.length || targets.some((n) => !Number.isSafeInteger(n) || n < 1)) {
    throw new Error('例: node --import tsx scripts/compare-beginner-covers.ts 36 37 39')
  }
  const covers = new Map(
    getBitcoinBeginnerSeriesParts().flatMap(({ articles }) =>
      articles.map(({ number, post }) => [number, post.image] as const)
    )
  )
  const numbers = [...references, ...targets]
  const tiles: OverlayOptions[] = []
  for (const [index, number] of numbers.entries()) {
    const image = covers.get(number)
    if (!image?.startsWith('/images/posts/')) {
      throw new Error(`第${number}回の公開対象記事とローカル画像を確認してください。`)
    }
    const left = gap + (index % columns) * (width + gap)
    const top = gap + Math.floor(index / columns) * (height + labelHeight + gap)
    const label = `<svg width="${width}" height="${labelHeight}" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="18" font-family="sans-serif" font-size="16" fill="#26303d">#${number}</text>
    </svg>`
    const input = await sharp(path.join('public', image)).resize(width, height).png().toBuffer()
    tiles.push({ input: Buffer.from(label), left, top }, { input, left, top: top + labelHeight })
  }

  await mkdir('output', { recursive: true })
  const file = path.resolve('output', `beginner-covers-${targets.join('-')}.png`)
  await sharp({
    create: {
      width: gap + columns * (width + gap),
      height: gap + Math.ceil(numbers.length / columns) * (height + labelHeight + gap),
      channels: 3,
      background: 'white',
    },
  })
    .composite(tiles)
    .png()
    .toFile(file)
  console.log(file)
}

compareCovers().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
