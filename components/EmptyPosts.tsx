export default function EmptyPosts({
  message = 'サイトをリニューアル中です。新しい記事を準備しています。',
}: {
  message?: string
}) {
  return (
    <div className="rounded-lg border border-line bg-panel px-6 py-12 text-center">
      <p className="text-muted">{message}</p>
    </div>
  )
}
