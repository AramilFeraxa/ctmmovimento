import styles from './CalendarPage.module.css'
import EventList from './EventList'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import { events } from '../../data/events'
import { FaList, FaCalendarAlt } from 'react-icons/fa'
import { parseEventDate } from '@/utils/formatDate'
import { eventCategoryLabel } from '@/data/eventMeta'

const EventCalendar = dynamic(() => import('./EventCalendar'), { ssr: false })

const categories = ['concert', 'musical', 'operetta', 'opera', 'spectacle']

const CalendarPage = ({ filter = 'all' }) => {
    const [view, setView] = useState('list')
    const [category, setCategory] = useState('all')

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const filteredEvents = events
        .filter(event => filter === 'past' ? parseEventDate(event.date) < today : filter === 'future' ? parseEventDate(event.date) >= today : true)
        .filter(event => category === 'all' || event.category === category)
    const isArchive = filter === 'past'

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
            {isArchive && <div className={styles.categoryFilters} aria-label="Filtruj wydarzenia archiwalne">
                <button type="button" className={`${styles.categoryButton} ${category === 'all' ? styles.categoryActive : ''}`} onClick={() => setCategory('all')} aria-pressed={category === 'all'}>Wszystkie</button>
                {categories.map((item) => <button key={item} type="button" className={`${styles.categoryButton} ${category === item ? styles.categoryActive : ''}`} onClick={() => setCategory(item)} aria-pressed={category === item}>{eventCategoryLabel(item)}</button>)}
            </div>}

            <div className={styles.content}>
                {filteredEvents.length === 0 ? (
                    <div className={styles.emptyState}>
                        <h2>{isArchive ? 'Brak wydarzeń w tej kategorii' : filter === 'future' ? 'Brak nadchodzących wydarzeń' : 'Brak wydarzeń'}</h2>
                        <p>{isArchive ? 'Wybierz inną kategorię, aby zobaczyć archiwalne wydarzenia.' : filter === 'future' ? 'Nowe terminy ogłosimy wkrótce. Zobacz, co graliśmy wcześniej.' : 'Zajrzyj ponownie wkrótce.'}</p>
                    </div>
                ) : view === 'list' ? (
                    <EventList events={filteredEvents} filter={filter} />
                ) : (
                    <EventCalendar key={`${filter}-${category}`} events={filteredEvents} filter={filter} />
                )}
            </div>
        </div>
    )
}

export default CalendarPage
