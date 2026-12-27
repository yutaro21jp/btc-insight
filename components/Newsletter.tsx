export function NewsletterLink() {
  return (
    <a
      href="https://diamondhandscommunity.substack.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#f7931a] px-3 py-3 font-bold text-gray-950 transition hover:bg-amber-400 min-[360px]:px-5"
    >
      無料ニュースレターに登録
      <svg
        aria-hidden="true"
        className="size-4"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 13 13 3M4 3h9v9" />
      </svg>
    </a>
  )
}

export default function Newsletter() {
  return (
    <div className="mt-10 rounded-lg bg-panel p-5 text-center sm:p-8">
      <h2 className="text-lg font-bold leading-snug text-heading min-[360px]:text-xl sm:text-2xl">
        <span className="inline-block">ビットコインのニュースを</span>
        <span className="inline-block">メールで受け取る</span>
      </h2>
      <p className="my-4 text-secondary leading-relaxed [text-wrap:balance] [word-break:auto-phrase]">
        ビットコインの基礎から開発の最新動向まで、毎週日本語でお届けします。
      </p>
      <NewsletterLink />
    </div>
  )
}
