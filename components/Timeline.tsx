import { timelineData } from '@/content/bitcoin-history'
import styles from './BitcoinReference.module.css'

const monthDayFormat = new Intl.DateTimeFormat('ja-JP', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

export default function Timeline() {
  return (
    <>
      <nav aria-label="年別の目次" className={styles.jumpNav}>
        <ul>
          {timelineData.map(({ year }) => (
            <li key={year}>
              <a href={`#timeline-${year}`}>{year}</a>
            </li>
          ))}
        </ul>
      </nav>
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
                    event.dateLabel && <span className={styles.historyDate}>{event.dateLabel}</span>
                  )}
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </li>
              )
            })}
          </ul>
        </details>
      ))}
      <p className={styles.closing}>
        年表への追記や修正は、
        <a
          href="https://github.com/yutaro21jp/btc-insight"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        でご提案ください。
      </p>
    </>
  )
}
