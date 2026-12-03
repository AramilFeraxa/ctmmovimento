import Link from 'next/link'
import { parseEventDate } from '@/utils/formatDate'
import styles from '@/pages/spektakle/Spektakle.module.css'

function ProgramList({ entries, type }) {
  return <ul className={styles.programList}>
    {entries.map((entry, index) => {
      const separator = type === 'credits' ? ': ' : ' — '
      const splitAt = entry.indexOf(separator)
      const hasDetail = splitAt !== -1
      const first = hasDetail ? entry.slice(0, splitAt) : entry
      const second = hasDetail ? entry.slice(splitAt + separator.length) : null
      const label = type === 'musicians' ? second : first
      const name = type === 'musicians' ? first : second

      return <li className={styles.programRow} key={`${entry}-${index}`}>
        {hasDetail ? <>
          <span className={styles.programLabel}>{label}</span>
          <span className={styles.programName}>{name}</span>
        </> : <span className={styles.programName}>{entry}</span>}
      </li>
    })}
  </ul>
}

export default function ProductionContent({ show, eyebrow, showMissingCast = true, performances = [] }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return <>
    <div className={styles.detailGrid}>
      <div>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <p className={styles.lead}>{show.description}</p>
        {(show.cast?.length > 0 || showMissingCast) && <section className={styles.section}>
          <h2>Obsada i wykonawcy</h2>
          {show.cast?.length ? <ProgramList entries={show.cast} type="cast" /> : <p>Nie znaleźliśmy jeszcze wiarygodnej listy obsady tej produkcji.</p>}
        </section>}
        {show.musicians?.length > 0 && <section className={styles.section}>
          <h2>Zespół instrumentalny</h2>
          <ProgramList entries={show.musicians} type="musicians" />
        </section>}
        {show.credits?.length > 0 && <section className={styles.section}>
          <h2>Realizacja</h2>
          <ProgramList entries={show.credits} type="credits" />
        </section>}
      </div>
      <aside className={styles.visual}>
        {show.poster ? <img src={show.poster} alt={`Plakat spektaklu ${show.title}`} /> : show.photos?.length ? <img src={show.photos[0]} alt={`${show.title} na scenie`} /> : <div className={styles.emptyVisual}>CTM MOVIMENTO</div>}
        {performances.length > 0 && <div className={styles.schedule}>
          <h2>Terminy i bilety</h2>
          {performances.map((event) => <div className={styles.scheduleRow} key={`${event.date}-${event.id}`}>
            <time dateTime={`${event.date}T${event.time}`} className={styles.scheduleDate}>
              {new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }).format(parseEventDate(event.date))}, godz. {event.time}
            </time>
            <span className={styles.schedulePlace}>{event.location}</span>
            {parseEventDate(event.date) >= today && event.link?.startsWith('http') && <a className={styles.scheduleTicket} href={event.link} target="_blank" rel="noopener noreferrer">Kup bilet ↗</a>}
          </div>)}
        </div>}
      </aside>
    </div>
    {show.gallery && show.photos?.length > 0 && <section className={styles.section}>
      <h2>Zdjęcia ze spektaklu</h2>
      <div className={styles.photos}>
        {show.photos.map((photo, index) => <Link href={show.gallery} key={photo}>
          <img src={photo} alt={`${show.title} — zdjęcie ${index + 1}`} loading="lazy" />
        </Link>)}
      </div>
      <Link className={styles.galleryLink} href={show.gallery}>Zobacz całą galerię ↗</Link>
    </section>}
  </>
}
