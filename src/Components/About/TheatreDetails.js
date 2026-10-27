import { useEffect, useRef, useState } from "react";
import styles from "./TheatreDetails.module.css";

const homeFacts = [
    { value: "100+", label: "Spektakli i koncertów" },
    { value: "100+", label: "Uczestników" },
    { value: "5+", label: "Instruktorów" }
];

export default function TheatreDetails({ facts = homeFacts }) {
    const sectionRef = useRef(null);
    const [curtainOpen, setCurtainOpen] = useState(false);

    useEffect(() => {
        if (!window.IntersectionObserver) {
            setCurtainOpen(true);
            return;
        }
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setCurtainOpen(true);
                observer.disconnect();
            }
        }, { threshold: 0.2 });
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return <section ref={sectionRef} className={styles.section} aria-label="Movimento w liczbach">
        <div className={`${styles.stage} ${curtainOpen ? styles.open : ""}`} style={{ "--fact-count": facts.length, "--cycle-duration": `${facts.length * 3}s` }}>
            <div className={styles.lights} aria-hidden="true">
                {facts.map((fact, index) => <span key={fact.label} className={styles.beam} style={{ "--light-delay": `${1.3 + index * 3}s` }} />)}
            </div>
            <div className={styles.stageContent}>
                <div className={styles.facts}>
                    {facts.map((fact, index) => <div key={fact.label} className={styles.fact} style={{ "--light-delay": `${1.3 + index * 3}s` }}>
                        <strong>{fact.value}</strong><span>{fact.label}</span>
                    </div>)}
                </div>
            </div>
            <div className={styles.curtainLeft} aria-hidden="true" />
            <div className={styles.curtainRight} aria-hidden="true" />
            <div className={styles.valance} aria-hidden="true" />
            <div className={styles.apron} aria-hidden="true" />
        </div>
    </section>;
}
