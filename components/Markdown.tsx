import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { articleContents } from '@/lib/article-contents'
import XTweetEmbed from '@/components/XTweetEmbed'

function videoId(url: string) {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return null
    const id =
      parsed.hostname === 'youtu.be'
        ? parsed.pathname.slice(1)
        : ['youtube.com', 'www.youtube.com'].includes(parsed.hostname)
          ? parsed.searchParams.get('v') ||
            parsed.pathname.match(/^\/(?:embed|shorts)\/([^/]+)$/)?.[1]
          : null
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}

/** Plain Markdown only: no raw HTML, JSX, or executable article content. */
export default function Markdown({
  children,
  withContents = false,
}: {
  children: string
  withContents?: boolean
}) {
  return (
    <ReactMarkdown
      remarkPlugins={withContents ? [remarkGfm, articleContents] : [remarkGfm]}
      skipHtml
      components={{
        nav: ({ children }) => (
          <details className="my-8 rounded-lg border border-gray-200 bg-gray-50 text-base">
            <summary className="cursor-pointer px-4 py-3 font-bold text-gray-800 marker:text-amber-700">
              この記事の目次
            </summary>
            <nav aria-label="この記事の目次" className="px-5 pb-3">
              <ul className="list-disc pl-5 text-sm leading-relaxed marker:text-amber-700 [&_li]:mb-0">
                {children}
              </ul>
            </nav>
          </details>
        ),
        h1: ({ children }) => <h2 className="article-heading">{children}</h2>,
        h2: ({ children, id }) => (
          <h2 id={id} className="article-heading">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="mt-8 mb-4 text-lg font-bold leading-relaxed text-amber-900 sm:text-xl">
            {children}
          </h3>
        ),
        h4: ({ children }) => (
          <h4 className="text-xl font-bold text-orange-600 mt-6 mb-3">{children}</h4>
        ),
        h5: ({ children }) => <h5 className="text-lg font-semibold mt-3 mb-1">{children}</h5>,
        h6: ({ children }) => <h6 className="text-base font-semibold mt-2 mb-1">{children}</h6>,
        p: ({ children, node }) => {
          const child = node?.children.length === 1 ? node.children[0] : undefined
          if (child?.type === 'element' && child.tagName === 'a' && child.children.length === 1) {
            const label = child.children[0]
            const href = String(child.properties.href || '')
            if (label.type === 'text' && label.value === href) {
              const id = videoId(href)
              if (id)
                return (
                  <div className="aspect-video my-8">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${id}`}
                      title="YouTube動画"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )
              if (/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/[^/]+\/status\/\d+/.test(href))
                return (
                  <div className="flex justify-center my-8">
                    <XTweetEmbed url={href} />
                  </div>
                )
            }
          }
          return <p className="mb-5">{children}</p>
        },
        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-gray-300 pl-4 py-2 my-4 italic text-lg">
            {children}
          </blockquote>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-outside mb-5 pl-6 marker:text-amber-700">{children}</ul>
        ),
        ol: ({ children, start }) => (
          <ol start={start} className="list-decimal list-outside mb-5 pl-6 marker:text-amber-700">
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="mb-2">{children}</li>,
        hr: () => <hr className="my-10 border-t border-gray-300" />,
        pre: ({ children }) => (
          <pre className="my-6 bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
            {children}
          </pre>
        ),
        code: ({ children, className }) => (
          <code className={`font-mono ${className || ''}`}>{children}</code>
        ),
        a: ({ children, href }) => {
          if (href?.startsWith('#section-'))
            return (
              <a
                className="block py-1.5 text-gray-800 [text-wrap:pretty] [word-break:auto-phrase] hover:text-amber-800 hover:underline"
                href={href}
              >
                {children}
              </a>
            )
          const external = href?.startsWith('https://') || href?.startsWith('http://')
          return (
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="text-blue-800 underline decoration-blue-300 underline-offset-4 hover:decoration-current [overflow-wrap:anywhere]"
            >
              {children}
            </a>
          )
        },
        // Markdown images occur inside paragraphs, so use an inline element here.
        img: ({ src, alt, title }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt || ''}
            title={title}
            loading="lazy"
            className="rounded-lg max-w-full h-auto mx-auto my-8"
          />
        ),
        table: ({ children }) => (
          <div className="my-6 overflow-x-auto">
            <table className="w-full text-left text-sm leading-relaxed sm:text-base border-collapse [overflow-wrap:normal]">
              {children}
            </table>
          </div>
        ),
        th: ({ children, style }) => (
          <th
            style={style}
            className="border border-gray-200 bg-gray-100 px-3 py-2 font-semibold [word-break:keep-all]"
          >
            {children}
          </th>
        ),
        td: ({ children, style }) => (
          <td style={style} className="border border-gray-200 px-3 py-2 align-top">
            {children}
          </td>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  )
}
