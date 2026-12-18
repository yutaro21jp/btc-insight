import Link from 'next/link'
import { getPostBySlug } from '@/lib/posts'
import styles from '@/components/BitcoinReference.module.css'
import { timelineData } from '@/content/bitcoin-history'
import { bitcoinReference, blockDateNote } from '@/lib/bitcoin-reference'
import { pageMetadata, siteName } from '@/lib/site'

const { title, description, path } = bitcoinReference.calendar

export const metadata = pageMetadata(`${title} | ${siteName}`, description, path, {
  path: '/images/og/bitcoin-calendar.jpg',
  width: 1200,
  height: 675,
  alt: '窓辺にピザと卓上カレンダーが並ぶアニメ風のイラスト',
})

const anniversaries = timelineData
  .flatMap(({ year, events }) =>
    events.flatMap(({ monthDay, includeInCalendar, title, description, relatedPostSlug }) =>
      monthDay && includeInCalendar ? [{ year, monthDay, title, description, relatedPostSlug }] : []
    )
  )
  .sort((a, b) => a.monthDay.localeCompare(b.monthDay) || a.year.localeCompare(b.year))

const months = new Map<number, typeof anniversaries>()

for (const event of anniversaries) {
  const month = Number(event.monthDay.slice(0, 2))
  const monthEvents = months.get(month) ?? []
  monthEvents.push(event)
  months.set(month, monthEvents)
}

export default function CalendarPage() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.compactTitle}>
          <span className="whitespace-nowrap">ビットコイン</span>
          <wbr />
          <span className="whitespace-nowrap">記念日カレンダー</span>
        </h1>
        <p>{description}</p>
      </header>
      <nav aria-label="月別の目次" className={`${styles.jumpNav} ${styles.monthNav}`}>
        <ul>
          {Array.from(months.keys(), (month) => (
            <li key={month}>
              <a href={`#month-${month}`}>{month}月</a>
            </li>
          ))}
        </ul>
      </nav>
      {Array.from(months, ([month, events]) => (
        <section key={month} id={`month-${month}`} className={styles.period}>
          <h2 className={styles.periodHeading}>
            {month}
            <span className={styles.periodUnit}>月</span>
          </h2>
          <ul className={styles.periodBody}>
            {events.map(({ monthDay, year, title, description, relatedPostSlug }) => {
              const post = relatedPostSlug && getPostBySlug(relatedPostSlug)
              const date = `${year}-${monthDay}`

              return (
                <li key={`${date}-${title}`} className={`${styles.event} ${styles.calendarEvent}`}>
                  <time dateTime={date} className={styles.calendarDate}>
                    <span>{Number(monthDay.slice(3))}日</span>
                    <span className={styles.eventYear}>{year}年</span>
                  </time>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    {post && (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-amber-800 hover:underline underline-offset-4"
                      >
                        {title}の由来を読む <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      <p className={styles.closing}>{blockDateNote}</p>
    </div>
  )
}
