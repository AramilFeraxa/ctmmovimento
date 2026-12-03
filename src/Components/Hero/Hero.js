import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";
import heroImage from "../../assets/images/zakonnica.jpg";
import { events } from "../../data/events";
import { parseEventDate } from "@/utils/formatDate";
import { eventPath } from "@/data/eventMeta";

const formatDay = (date) => new Intl.DateTimeFormat("pl-PL", { day: "2-digit" }).format(parseEventDate(date));
const formatMonth = (date) => new Intl.DateTimeFormat("pl-PL", { month: "short" }).format(parseEventDate(date)).replace(".", "");

export default function Hero({ buildDate }) {
    const [today, setToday] = useState(() => parseEventDate(buildDate));
    useEffect(() => {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        setToday(now);
    }, []);

    const upcoming = events
        .filter((event) => parseEventDate(event.date) >= today)
        .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date))
        .slice(0, 2);

    return (
        <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.photo}>
                <Image src={heroImage} alt="Artyści CTM Movimento podczas spektaklu" fill priority sizes="100vw" />
            </div>
            <div className={styles.container}>
                <div className={styles.intro}>
                    <span className={styles.kicker}>Czechowicki Teatr Muzyczny</span>
                    <h1 id="hero-title">Movimento</h1>
                    <p>Z pasji do muzyki i teatru.</p>
                    <div className={styles.actions}>
                        <Link href="/kalendarz" className={styles.primaryLink}>Zobacz repertuar <span aria-hidden="true">↗</span></Link>
                        <Link href="/o-nas" className={styles.secondaryLink}>Poznaj teatr <span aria-hidden="true">→</span></Link>
                    </div>
                </div>
                <div className={styles.agenda}>
                    <div className={styles.agendaHeading}><span>Wkrótce zagramy</span>{upcoming.length > 0 && <Link href="/kalendarz">Pełny repertuar <span aria-hidden="true">↗</span></Link>}</div>
                    {upcoming.length > 0 ? <div className={styles.eventList}>{upcoming.map((event) => <article key={event.id} className={styles.event}>
                            <div className={styles.date}><strong>{formatDay(event.date)}</strong><span>{formatMonth(event.date)}</span></div>
                            <div className={styles.eventInfo}><h2>{event.title}</h2><p>{event.time} · {event.location}</p></div>
                            <div className={styles.eventActions}>
                                <Link href={eventPath(event)} className={styles.ticketLink}>Szczegóły <span aria-hidden="true">↗</span></Link>
                                {event.link?.startsWith('http') && <a href={event.link} target="_blank" rel="noopener noreferrer" className={styles.buyLink}>Kup bilet ↗</a>}
                            </div>
                    </article>)}</div> : <div className={styles.empty}>
                        <h2>Brak nadchodzących wydarzeń</h2>
                        <p>Nowe terminy ogłosimy wkrótce.</p>
                    </div>}
                </div>
            </div>
        </section>
    );
}
