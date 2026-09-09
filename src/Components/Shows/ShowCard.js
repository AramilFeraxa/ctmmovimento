import Link from "next/link";
import Image from "next/image";
import styles from "./ShowCard.module.css";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import { parseEventDate } from "@/utils/formatDate";

export default function ShowCard({ show, index = 0 }) {
    const isExternalLink = show.link?.startsWith("http");
    const formatDate = (dateString) => {
        return new Intl.DateTimeFormat("pl-PL", {
            day: "numeric",
            month: "short",
            year: "numeric",
        }).format(parseEventDate(dateString));
    };

    const formattedDate = formatDate(show.date);

    const getCategoryColor = (category) => {
        const colors = {
            musical: "var(--accent-yellow)",
            concert: "var(--info)",
            workshop: "var(--success)",
            spectacle: "var(--warning)",
            default: "var(--primary-navy)",
        };
        return colors[category] || colors.default;
    };

    return (
        <article
            className={styles.card}
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            <div className={styles.imageContainer}>
                {show.image && (
                    <Image
                        src={show.image}
                        alt={show.title}
                        fill
                        sizes="(max-width: 640px) 100%, (max-width: 1024px) 100%, 100%"
                        style={{ objectFit: "contain" }}
                    />
                )}
                <div className={styles.imageOverlay}></div>

                <div className={styles.dateBadge}>
                    <FaCalendarAlt aria-hidden="true" />
                    <time dateTime={show.date}>{formattedDate}</time>
                </div>

                {show.category && (
                    <div
                        className={styles.categoryBadge}
                        style={{ backgroundColor: getCategoryColor(show.category) }}
                    >
                        {show.category === "musical" && "Musical"}
                        {show.category === "concert" && "Koncert"}
                        {show.category === "workshop" && "Warsztat"}
                        {show.category === "spectacle" && "Spektakl"}
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{show.title}</h3>

                {show.description && (
                    <p className={styles.description}>{show.description}</p>
                )}

                <div className={styles.meta}>
                    {show.time && (
                        <div className={styles.metaItem}>
                            <FaClock />
                            <time dateTime={`${show.date}T${show.time}`}>{show.time}</time>
                        </div>
                    )}

                    {show.location && (
                        <div className={styles.metaItem}>
                            <FaMapMarkerAlt />
                            <span>{show.location}</span>
                        </div>
                    )}
                </div>

                {show.link ? (
                    <Link
                        href={show.link}
                        className={styles.button}
                        target={isExternalLink ? "_blank" : undefined}
                        rel={isExternalLink ? "noopener noreferrer" : undefined}
                    >
                        {isExternalLink ? "Kup bilety" : "Zobacz szczegóły"}
                        <FaArrowRight />
                    </Link>
                ) : (
                    <span className={styles.unavailable}>Szczegóły wkrótce</span>
                )}
            </div>
        </article>
    );
}
