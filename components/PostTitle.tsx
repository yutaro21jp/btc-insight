export default function PostTitle({ title }: { title: string }) {
  const subtitleStart = title.indexOf('──')

  if (subtitleStart === -1) return title

  return (
    <>
      <span className="inline-block max-w-full">{title.slice(0, subtitleStart)}</span>
      <wbr />
      <span className="inline-block max-w-full">{title.slice(subtitleStart)}</span>
    </>
  )
}
