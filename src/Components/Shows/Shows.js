import { useState } from "react";
import Link from "next/link";
import ShowCard from "./ShowCard";
import styles from "./Shows.module.css";
import { events } from "../../data/events";
import { parseEventDate } from "@/utils/formatDate";
import {
    FaTheaterMasks,
    FaCalendarAlt,
    FaMusic,
    FaMicrophone,
    FaArrowRight,
    FaChevronDown,
    FaPlus
} from "react-icons/fa";

export default function Shows() {
    const [filter, setFilter] = useState("all");
    const [visibleCount, setVisibleCount] = useState(6);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const filteredShows = events.filter((show) => {
        if (filter === "all") return true;
        if (filter === "upcoming") {
            return parseEventDate(show.date) >= today;
        }
        if (filter === "past") {
            return parseEventDate(show.date) < today;
        }
        return show.category === filter;
    }).sort((a, b) => {
        const aDate = parseEventDate(a.date);
        const bDate = parseEventDate(b.date);
        const aUpcoming = aDate >= today;
        const bUpcoming = bDate >= today;

        if (aUpcoming !== bUpcoming) return aUpcoming ? -1 : 1;
        return aUpcoming ? aDate - bDate : bDate - aDate;
    });

    const visibleShows = filteredShows.slice(0, visibleCount);
    const hasMore = visibleCount < filteredShows.length;

    const loadMore = () => {
        setVisibleCount((prev) => prev + 6);
    };

    const filters = [
        { id: "all", label: "Wszystkie", icon: <FaTheaterMasks /> },
        { id: "upcoming", label: "Nadchodzące", icon: <FaCalendarAlt /> },
        { id: "musical", label: "Musicale", icon: <FaMusic /> },
        { id: "concert", label: "Koncerty", icon: <FaMicrophone /> },
        { id: "spectacle", label: "Spektakle", icon: <FaTheaterMasks /> },
        { id: "operetta", label: "Operetki", icon: <FaTheaterMasks /> },
    ];

    return (
        <section id="repertuar" className={styles.shows}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div className={styles.headerContent}>
                        <span className={styles.badge}>Na scenie</span>
                        <h2 className={styles.title}>
                            Nasz
                            <span className={styles.titleAccent}> repertuar</span>
                        </h2>
                        <p className={styles.subtitle}>
                            Najbliższe występy oraz wydarzenia archiwalne.
                        </p>
                    </div>
                    <Link href="/kalendarz" className={styles.viewAllButton}>
                        Zobacz wszystkie
                        <FaArrowRight />
                    </Link>
                </div>

                <div className={styles.filters}>
                    {filters.map((item) => (
                        <button
                            type="button"
                            key={item.id}
                            onClick={() => {
                                setFilter(item.id);
                                setVisibleCount(6);
                            }}
                            className={`${styles.filterButton} ${filter === item.id ? styles.filterActive : ""
                                }`}
                            aria-pressed={filter === item.id}
                        >
                            <span className={styles.filterIcon}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </div>

                {visibleShows.length > 0 ? (
                    <>
                        <div className={styles.grid}>
                            {visibleShows.map((show, index) => (
                                <ShowCard key={show.id || index} show={show} index={index} />
                            ))}
                        </div>

                        {hasMore && (
                            <div className={styles.loadMoreContainer}>
                                <button type="button" onClick={loadMore} className={styles.loadMoreButton}>
                                    Załaduj więcej
                                    <FaChevronDown />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className={styles.empty}>
                        <FaPlus className={styles.emptyIcon} />
                        <h3 className={styles.emptyTitle}>Brak wydarzeń</h3>
                        <p className={styles.emptyText}>
                            W tej kategorii nie ma jeszcze żadnych wydarzeń. Sprawdź inne zakładki!
                        </p>
                    </div>
                )}
            </div>

            <div className={styles.decorations}>
                <div className={styles.decoration1}></div>
                <div className={styles.decoration2}></div>
            </div>
        </section>
    );
}
