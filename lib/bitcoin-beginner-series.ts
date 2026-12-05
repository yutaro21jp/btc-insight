import { getPosts } from '@/lib/posts'

export const bitcoinBeginnerSeries = {
  slug: 'bitcoin-beginners',
  path: '/series/bitcoin-beginners',
  title: 'ビットコイン入門シリーズ',
  description: 'お金の役割や歴史から始め、金融の仕組みとビットコインが生まれた背景をたどります。',
}

const partDefinitions = [
  { firstNumber: 1, title: 'そもそも、お金とは何か' },
  { firstNumber: 10, title: 'インフレと現代の金融システム' },
  { firstNumber: 21, title: 'オーストリア経済学を学ぶ' },
  { firstNumber: 33, title: 'ビットコインの本質を理解する' },
  { firstNumber: 45, title: 'ビットコインと社会・自由・人生' },
]

export function getBitcoinBeginnerSeriesParts() {
  const articles = getPosts()
    .flatMap((post) =>
      post.series?.slug === bitcoinBeginnerSeries.slug ? [{ post, number: post.series.number }] : []
    )
    .sort((a, b) => a.number - b.number)

  return partDefinitions.map(({ firstNumber, title }, index) => ({
    part: index + 1,
    title,
    articles: articles.filter(
      ({ number }) =>
        number >= firstNumber && number < (partDefinitions[index + 1]?.firstNumber ?? Infinity)
    ),
  }))
}
