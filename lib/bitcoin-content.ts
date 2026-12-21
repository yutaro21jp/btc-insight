import { bitcoinReference } from '@/lib/bitcoin-reference'

export const bitcoinBeginnerSeries = {
  slug: 'bitcoin-beginners',
  path: '/series/bitcoin-beginners',
  title: 'ビットコイン入門シリーズ',
  description: 'お金の役割や歴史から始め、金融の仕組みとビットコインが生まれた背景をたどります。',
}

export const bitcoinContentLinks = [
  bitcoinReference.glossary,
  { ...bitcoinBeginnerSeries, label: '入門シリーズ' },
  bitcoinReference.timeline,
  bitcoinReference.calendar,
]
