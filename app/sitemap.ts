import type { MetadataRoute } from 'next'
import { bitcoinBeginnerSeries } from '@/lib/bitcoin-beginner-series'
import { bitcoinReference } from '@/lib/bitcoin-reference'
import { getAllAuthors, getAllTerms, getPosts } from '@/lib/posts'
import { absoluteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/') },
    { url: absoluteUrl('/blog') },
    { url: absoluteUrl(bitcoinBeginnerSeries.path) },
    ...Object.values(bitcoinReference).map(({ path }) => ({ url: absoluteUrl(path) })),
    ...getPosts().map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated || post.date,
    })),
    ...getAllTerms('categories').map((term) => ({
      url: absoluteUrl(`/categories/${encodeURIComponent(term.slug)}`),
    })),
    ...getAllTerms('tags').map((term) => ({
      url: absoluteUrl(`/tags/${encodeURIComponent(term.slug)}`),
    })),
    ...getAllAuthors().map((author) => ({ url: absoluteUrl(`/authors/${author.slug}`) })),
  ]
}
