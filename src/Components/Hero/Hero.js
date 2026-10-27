import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";
import heroImage from "../../assets/images/zakonnica.jpg";
import { events } from "../../data/events";
import { parseEventDate } from "@/utils/formatDate";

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
                        <Link href="/kalendarz/aktualne" className={styles.primaryLink}>Zobacz repertuar <span aria-hidden="true">↗</span></Link>
                        <Link href="/o-nas" className={styles.secondaryLink}>Poznaj teatr <span aria-hidden="true">→</span></Link>
                    </div>
                </div>
                {upcoming.length > 0 &&
                    <div className={styles.agenda}>
                        <div className={styles.agendaHeading}><span>Wkrótce zagramy</span><Link href="/kalendarz/aktualne">Pełny repertuar <span aria-hidden="true">↗</span></Link></div>
                        <div className={styles.eventList}>{upcoming.map((event) => <article key={event.id} className={styles.event}>
                            <div className={styles.date}><strong>{formatDay(event.date)}</strong><span>{formatMonth(event.date)}</span></div>
                            <div className={styles.eventInfo}><h2>{event.title}</h2><p>{event.time} · {event.location}</p></div>
                            <Link href={event.link || "/kalendarz"} target={event.link?.startsWith("http") ? "_blank" : undefined} rel={event.link?.startsWith("http") ? "noopener noreferrer" : undefined} className={styles.ticketLink}>{event.link?.startsWith("http") ? "Bilety" : "Szczegóły"} <span aria-hidden="true">↗</span></Link>
                        </article>)}</div>
                    </div>
                }
            </div>
        </section>
    );
}
