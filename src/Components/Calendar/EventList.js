import styles from './EventList.module.css'
import ShowCard from '../Shows/ShowCard'
import { FaCalendarTimes, FaClock } from 'react-icons/fa'
import { parseEventDate } from '@/utils/formatDate'

export default function EventList({ events, filter = 'future' }) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const sortedEvents = [...events].sort((a, b) => {
        const aDate = parseEventDate(a.date)
        const bDate = parseEventDate(b.date)
        if (filter === 'past') return bDate - aDate
        if (filter === 'future') return aDate - bDate
        const aUpcoming = aDate >= today
        const bUpcoming = bDate >= today
        if (aUpcoming !== bUpcoming) return aUpcoming ? -1 : 1
        return aUpcoming ? aDate - bDate : bDate - aDate
    })

    if (sortedEvents.length === 0) return <div className={styles.noEvents}>
        <FaCalendarTimes className={styles.noEventsIcon} />
        <h3 className={styles.noEventsTitle}>Brak zaplanowanych wydarzeń</h3>
        <p className={styles.noEventsText}>Nowe terminy pojawią się wkrótce.</p>
    </div>

    return <section className={styles.section}>
        <div className={styles.sectionHeader}>
            <div className={styles.sectionIcon}><FaClock /></div>
            <div className={styles.sectionTitleWrapper}>
                <h3 className={styles.sectionTitle}>{filter === 'past' ? 'Wydarzenia archiwalne' : filter === 'future' ? 'Nadchodzące wydarzenia' : 'Wszystkie wydarzenia'}</h3>
                <p className={styles.sectionSubtitle}>{filter === 'past' ? 'Koncerty i spektakle z poprzednich lat' : filter === 'future' ? 'Najbliższe terminy CTM Movimento' : 'Nadchodzące i wcześniejsze występy CTM Movimento'}</p>
            </div>
            <span className={styles.badge}>{sortedEvents.length}</span>
        </div>
        <div className={styles.list}>
            {sortedEvents.map((event) => <div key={`${event.date}-${event.id}`} className={styles.cardWrapper}>
                <ShowCard show={event} />
            </div>)}
        </div>
    </section>
}
