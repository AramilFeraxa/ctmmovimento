import Link from "next/link";
import Image from "next/image";
import styles from "./About.module.css";
import aboutImage from "../../assets/images/main.jpg";

const highlights = [
    "Warsztaty wokalne i aktorskie",
    "Regularne koncerty i spektakle",
    "Przyjazna i wspierająca atmosfera",
    "Indywidualne podejście do każdego uczestnika"
];

export default function About() {
    return <section className={styles.about} aria-labelledby="about-title">
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.label}>O nas</span>
                <h2 id="about-title">Działamy od <em>2005 roku.</em></h2>
            </div>
            <div className={styles.story}>
                <div className={styles.image}><Image src={aboutImage} alt="Zespół Czechowickiego Teatru Muzycznego Movimento na scenie" fill loading="eager" sizes="(max-width: 800px) 100vw, 52vw" /></div>
                <div className={styles.copy}>
                    <h3>Razem rozwińmy skrzydła!</h3>
                    <p>Od ponad 20 lat wspieramy rozwój talentów i pasjonatów sztuki scenicznej. U nas każdy może doskonalić swoje umiejętności, poznać ciekawych ludzi i przeżyć niezapomniane chwile, aby później mieć perspektywy wystąpienia na scenach na całym świecie.</p>
                    <ul className={styles.highlights}>
                        {highlights.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
                    </ul>
                    <Link href="/o-nas" className={styles.aboutLink}>Więcej o teatrze <span aria-hidden="true">↗</span></Link>
                </div>
            </div>
        </div>
    </section>;
}
