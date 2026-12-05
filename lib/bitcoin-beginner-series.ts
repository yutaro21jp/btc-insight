import { getPosts } from '@/lib/posts'

export const bitcoinBeginnerSeries = {
  slug: 'bitcoin-beginners',
  path: '/series/bitcoin-beginners',
  title: 'ビットコイン入門シリーズ',
  description: 'お金の役割や歴史から始め、金融の仕組みとビットコインが生まれた背景をたどります。',
}

export function getBitcoinBeginnerArticles() {
  return getPosts()
    .flatMap((post) =>
      post.series?.slug === bitcoinBeginnerSeries.slug ? [{ post, number: post.series.number }] : []
    )
    .sort((a, b) => a.number - b.number)
}
