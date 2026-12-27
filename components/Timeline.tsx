import { timelineData } from '@/content/bitcoin-history'
import { blockDateNote } from '@/lib/bitcoin-reference'
import ReferenceIndex from './ReferenceIndex'
import HistoryArticleLink from './HistoryArticleLink'
import styles from './BitcoinReference.module.css'

const monthDayFormat = new Intl.DateTimeFormat('ja-JP', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

export default function Timeline() {
  return (
    <div className={styles.indexLayout}>
      <ReferenceIndex
        kind="timeline"
        items={timelineData.map(({ year }) => ({ id: 'timeline-' + year, label: year }))}
      />
      <div className="min-w-0">
        {timelineData.map(({ year, events }) => (
          <details key={year} id={`timeline-${year}`} className={styles.period} open>
            <summary className={styles.periodHeading}>
              <h2>
                <span>
                  {year}
                  <span className={styles.periodUnit}>年</span>
                </span>
                <span className={styles.toggleIcon} aria-hidden="true" />
              </h2>
            </summary>
            <ul className={styles.periodBody}>
              {events.map((event) => {
                const date = event.monthDay ? `${year}-${event.monthDay}` : null

                return (
                  <li key={event.title} className={styles.event}>
                    {date ? (
                      <time className={styles.historyDate} dateTime={date}>
                        {monthDayFormat.format(new Date(date))}
                      </time>
                    ) : (
                      event.dateLabel && (
                        <span className={styles.historyDate}>{event.dateLabel}</span>
                      )
                    )}
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                    <HistoryArticleLink slug={event.relatedPostSlug} title={event.title} />
                  </li>
                )
              })}
            </ul>
          </details>
        ))}
        <p className={styles.closing}>{blockDateNote}</p>
      </div>
    </div>
  )
}
