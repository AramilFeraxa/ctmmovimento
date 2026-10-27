import Link from "next/link";
import Image from "next/image";
import styles from "./ShowCard.module.css";
import { parseEventDate } from "@/utils/formatDate";

const categories = { musical: "Musical", concert: "Koncert", workshop: "Warsztaty", spectacle: "Spektakl" };

export default function ShowCard({ show, compact = false }) {
    const date = parseEventDate(show.date);
    const formattedDay = new Intl.DateTimeFormat("pl-PL", { day: "2-digit" }).format(date);
    const formattedMonth = new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric" }).format(date);
    const ticketHref = show.link;
    const isExternalLink = ticketHref?.startsWith("http");
    const isUpcoming = date >= new Date(new Date().setHours(0, 0, 0, 0));

    return <article className={`${styles.card} ${compact ? styles.compact : ""}`}>
        <div className={styles.poster}>
            {show.image && <Image src={show.image} alt={`Plakat wydarzenia ${show.title}`} fill sizes="(max-width: 420px) 100vw, 380px" />}
        </div>
        <div className={styles.content}>
            <span className={styles.category}>{categories[show.category] || "Wydarzenie"}</span>
            <div className={styles.mainInfo}>
                <div className={styles.when}>
                    <time className={styles.date} dateTime={show.date}><strong>{formattedDay}</strong><span>{formattedMonth}</span></time>
                    <span className={styles.time}><span>Godzina</span><strong>{show.time}</strong></span>
                </div>
                <h3 className={styles.title}>{show.title}</h3>
                {show.description && <p className={styles.description}>{show.description}</p>}
            </div>
            <div className={styles.footer}>
                <span className={styles.location}>{show.location}</span>
                {isUpcoming && ticketHref ? <Link href={ticketHref} target={isExternalLink ? "_blank" : undefined} rel={isExternalLink ? "noopener noreferrer" : undefined} className={styles.button}>{isExternalLink ? "Kup bilety" : "Szczegóły"}<span aria-hidden="true">↗</span></Link> : <span className={styles.archive}>Archiwum</span>}
            </div>
        </div>
    </article>;
}
