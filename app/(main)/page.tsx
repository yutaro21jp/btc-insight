import Link from 'next/link'
import EmptyPosts from '@/components/EmptyPosts'
import { NewsletterLink } from '@/components/Newsletter'
import PostCard from '@/components/PostCard'
import SafeImage from '@/components/SafeImage'
import { bitcoinContentLinks } from '@/lib/bitcoin-content'
import { getPosts } from '@/lib/posts'

export const metadata = {
  verification: { google: 'QRnj2Gv4yubZrNyKGSpv1cD_-lPpqHKRk6nGtZjekvw' },
}

const bannerText = {
  glossary: 'ウォレットやUTXOなどの用語を日本語や英語で検索できます。',
  series: 'お金の歴史から始めて、ビットコインの仕組みを順に学べます。',
  timeline: '2008年の論文公開から、主な出来事を年ごとにたどります。',
  calendar: 'ピザデーなど、ビットコインの記念日を月別に探せます。',
}

export default function HomePage() {
  const posts = getPosts()
  const welcomePost = posts.find((post) => post.slug === 'welcome')
  const featured = (
    welcomePost ? [welcomePost, ...posts.filter((post) => post.slug !== 'welcome')] : posts
  ).slice(0, 12)
  const nextPost = posts.find((post) => !featured.includes(post))

  return (
    <>
      <div className="my-7 flex flex-col items-center gap-5 text-center sm:my-9 md:flex-row md:justify-between md:text-left">
        <h1 className="text-lg min-[360px]:text-xl font-bold leading-relaxed text-heading [text-wrap:balance] [word-break:auto-phrase] lg:text-2xl">
          <span className="inline-block">ビットコインの最新ニュースを、</span>
          <span className="inline-block">日本語で、わかりやすく。</span>
        </h1>
        <NewsletterLink />
      </div>
      {featured.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <EmptyPosts />
      )}
      <div className="text-center mt-8">
        <Link
          href={nextPost ? `/blog#post-${nextPost.slug}` : '/blog'}
          className="inline-block bg-heading text-canvas px-6 py-3 rounded-lg hover:bg-secondary transition"
        >
          {nextPost ? '記事をさらに見る →' : '記事一覧を見る →'}
        </Link>
      </div>
      <nav
        aria-label="ビットコインの特集と資料"
        className="mt-12 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {bitcoinContentLinks.map(({ kind, path, image, title, label }) => (
          <Link
            key={path}
            href={path}
            aria-label={title}
            className="group flex overflow-hidden rounded-lg border bg-surface transition-colors hover:border-amber-600 hover:bg-tint"
          >
            <span className="relative w-[30%] shrink-0 bg-inset lg:w-1/3">
              <SafeImage
                src={image}
                alt=""
                fill
                sizes="(min-width: 1280px) 200px, (min-width: 640px) 16vw, 30vw"
                className={
                  kind === 'timeline' ? 'object-cover object-[30%_center]' : 'object-cover'
                }
              />
            </span>
            <span className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 p-3.5 md:p-4 lg:min-h-32 lg:p-5">
              <span className="flex items-center justify-between gap-2 font-bold text-accent xl:text-lg">
                <span className="group-hover:underline group-hover:underline-offset-4">
                  <span className="lg:hidden">{label}</span>
                  <span className="hidden lg:inline">{title}</span>
                </span>
                <span aria-hidden="true">→</span>
              </span>
              <span className="text-balance text-sm leading-relaxed text-muted [overflow-wrap:anywhere] lg:[word-break:auto-phrase]">
                {bannerText[kind]}
              </span>
            </span>
          </Link>
        ))}
      </nav>
    </>
  )
}
