import Link from 'next/link'
import Image from 'next/image'
import styles from './ShowCard.module.css'
import { parseEventDate } from '@/utils/formatDate'
import { eventCategoryLabel, eventPath } from '@/data/eventMeta'

export default function ShowCard({ show, compact = false }) {
    const date = parseEventDate(show.date)
    const formattedDay = new Intl.DateTimeFormat('pl-PL', { day: '2-digit' }).format(date)
    const formattedMonth = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' }).format(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const ticketHref = date >= today && show.link?.startsWith('http') ? show.link : null

    return <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
        <Link href={eventPath(show)} className={styles.poster} aria-label={`Szczegóły: ${show.title}`}>
            {show.image && <Image src={show.image} alt={`Plakat wydarzenia ${show.title}`} fill sizes="(max-width: 420px) 100vw, 380px" />}
        </Link>
        <div className={styles.content}>
            <div className={styles.categoryRow}>
                <span className={styles.category}>{eventCategoryLabel(show.category)}</span>
                {date >= today && <span className={styles.featuredLabel}>Nadchodzące</span>}
            </div>
            <div className={styles.mainInfo}>
                <div className={styles.when}>
                    <time className={styles.date} dateTime={show.date}><strong>{formattedDay}</strong><span>{formattedMonth}</span></time>
                    <span className={styles.time}><span>Godzina</span><strong>{show.time}</strong></span>
                </div>
                <h3 className={styles.title}><Link href={eventPath(show)}>{show.title}</Link></h3>
                {show.description && <p className={styles.description}>{show.description}</p>}
            </div>
            <div className={styles.footer}>
                <span className={styles.location}>{show.location}</span>
                <div className={styles.footerActions}>
                    <Link href={eventPath(show)} className={styles.button}>Szczegóły <span aria-hidden="true">↗</span></Link>
                    {ticketHref && <a href={ticketHref} target="_blank" rel="noopener noreferrer" className={styles.ticketButton}>Kup bilet ↗</a>}
                </div>
            </div>
        </div>
    </article>
}
