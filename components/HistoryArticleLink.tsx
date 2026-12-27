import Link from 'next/link'
import { getPostBySlug } from '@/lib/posts'

export default function HistoryArticleLink({ slug, title }: { slug?: string; title: string }) {
  if (!slug || !getPostBySlug(slug)) return null

  return (
    <Link
      href={`/blog/${slug}`}
      className="mt-2 inline-flex items-baseline gap-1 text-sm font-bold leading-relaxed text-accent underline-offset-4 hover:underline"
    >
      {title}の由来を読む <span aria-hidden="true">→</span>
    </Link>
  )
}
