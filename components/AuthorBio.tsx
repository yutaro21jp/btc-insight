import Markdown from '@/components/Markdown'

export default function AuthorBio({ bio }: { bio: string }) {
  return (
    <div className="[overflow-wrap:anywhere] text-gray-800 [&_p:last-child]:mb-0 [&_p]:text-sm max-[359px]:[&_p]:text-[0.8125rem] sm:[&_p]:text-base">
      <Markdown>{bio}</Markdown>
    </div>
  )
}
