import styles from './CalendarPage.module.css'
import EventList from './EventList'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import { events } from '../../data/events'
import { FaList, FaCalendarAlt } from 'react-icons/fa'
import { parseEventDate } from '@/utils/formatDate'

const EventCalendar = dynamic(() => import('./EventCalendar'), { ssr: false })

const CalendarPage = ({ filter = 'all' }) => {
    const [view, setView] = useState('list')

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const filteredEvents = events.filter(event => {
        const eventDate = parseEventDate(event.date)
        if (filter === 'past') return eventDate < today
        if (filter === 'future') return eventDate >= today
        return true
    })

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.switcher} aria-label="Sposób wyświetlania wydarzeń">
                    <button
                        type="button"
                        className={`${styles.switchButton} ${view === 'list' ? styles.active : ''}`}
                        onClick={() => setView('list')}
                        aria-pressed={view === 'list'}
                    >
                        <FaList />
                        <span>Lista</span>
                    </button>
                    <button
                        type="button"
                        className={`${styles.switchButton} ${view === 'calendar' ? styles.active : ''}`}
                        onClick={() => setView('calendar')}
                        aria-pressed={view === 'calendar'}
                    >
                        <FaCalendarAlt />
                        <span>Kalendarz</span>
                    </button>
                </div>
            </div>

            <div className={styles.content}>
                {view === 'list' ? (
                    <EventList events={filteredEvents} filter={filter} />
                ) : (
                    <EventCalendar events={filteredEvents} filter={filter} />
                )}
            </div>
        </div>
    )
}

export default CalendarPage
