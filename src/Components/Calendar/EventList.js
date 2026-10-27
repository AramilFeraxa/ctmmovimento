import styles from './EventList.module.css'
import ShowCard from '../Shows/ShowCard'
import { FaCalendarTimes, FaClock, FaHistory } from 'react-icons/fa'
import { parseEventDate } from '@/utils/formatDate'
import { useState } from 'react'

const EventList = ({ events, filter }) => {
    const [visiblePastCount, setVisiblePastCount] = useState(6)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const upcomingEvents = events
        .filter(event => parseEventDate(event.date) >= today)
        .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date))
    const pastEvents = events
        .filter(event => parseEventDate(event.date) < today)
        .sort((a, b) => parseEventDate(b.date) - parseEventDate(a.date))

    if (events.length === 0) {
        return (
            <div className={styles.noEvents}>
                <FaCalendarTimes className={styles.noEventsIcon} />
                <h3 className={styles.noEventsTitle}>Brak wydarzeń</h3>
                <p className={styles.noEventsText}>
                    {filter === 'future'
                        ? 'Obecnie nie mamy zaplanowanych wydarzeń. Wkrótce pojawią się nowe!'
                        : 'Nie znaleziono wydarzeń w wybranej kategorii.'}
                </p>
            </div>
        )
    }

    return (
        <div className={styles.container}>
            {upcomingEvents.length > 0 && (
                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <div className={styles.sectionIcon}>
                            <FaClock />
                        </div>
                        <div className={styles.sectionTitleWrapper}>
                            <h3 className={styles.sectionTitle}>Nadchodzące wydarzenia</h3>
                            <p className={styles.sectionSubtitle}>Już wkrótce na naszej scenie</p>
                        </div>
                        <span className={styles.badge}>{upcomingEvents.length}</span>
                    </div>
                    <div className={styles.list}>
                        {upcomingEvents.map((event, index) => (
                            <div key={event.id ?? index} className={styles.cardWrapper}>
                                <ShowCard show={event} index={index} />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {pastEvents.length > 0 && (
                <section className={`${styles.section} ${styles.pastSection}`}>
                    <div className={styles.sectionHeader}>
                        <div className={`${styles.sectionIcon} ${styles.pastIcon}`}>
                            <FaHistory />
                        </div>
                        <div className={styles.sectionTitleWrapper}>
                            <h3 className={styles.sectionTitle}>Archiwum wydarzeń</h3>
                            <p className={styles.sectionSubtitle}>Nasze dotychczasowe występy</p>
                        </div>
                        <span className={`${styles.badge} ${styles.pastBadge}`}>{pastEvents.length}</span>
                    </div>
                    <div className={`${styles.list} ${styles.pastList}`}>
                        {pastEvents.slice(0, visiblePastCount).map((event, index) => (
                            <div key={event.id ?? index} className={styles.cardWrapper}>
                                <ShowCard show={event} index={index} />
                            </div>
                        ))}
                    </div>
                    {pastEvents.length > visiblePastCount && <button type="button" className={styles.loadMore} onClick={() => setVisiblePastCount((count) => count + 6)}>Pokaż więcej wydarzeń</button>}
                </section>
            )}
        </div>
    )
}

export default EventList
