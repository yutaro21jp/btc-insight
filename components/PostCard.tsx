import Link from 'next/link'
import SafeImage from '@/components/SafeImage'
import type { Post } from '@/lib/posts'
import { formatDate } from '@/lib/site'

export default function PostCard({
  post,
  id,
  compact = false,
}: {
  post: Post
  id?: string
  compact?: boolean
}) {
  const Heading = compact ? 'h3' : 'h2'
  return (
    <Link
      id={id}
      href={`/blog/${post.slug}`}
      className="group block scroll-mt-4 overflow-hidden rounded-lg border border-gray-200 shadow-sm transition hover:border-amber-400 hover:shadow-md"
    >
      <SafeImage
        src={post.image}
        alt={post.imageAlt ?? post.title}
        width={800}
        height={450}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-video w-full bg-gray-100 object-cover"
      />
      <div className="p-4">
        <p className="mb-1.5 flex flex-wrap items-center gap-x-3 text-sm text-gray-600">
          <span className="font-semibold text-amber-800">
            {post.series ? `入門シリーズ 第${post.series.number}回` : post.categories[0]?.name}
          </span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <Heading
          className={`${compact ? 'text-base' : 'text-lg'} font-bold leading-relaxed text-gray-900 [text-wrap:balance] [word-break:auto-phrase] [overflow-wrap:anywhere] group-hover:text-amber-900`}
        >
          {post.title}
        </Heading>
        {compact && <p className="text-sm text-gray-600 mt-2 line-clamp-2">{post.description}</p>}
      </div>
    </Link>
  )
}
