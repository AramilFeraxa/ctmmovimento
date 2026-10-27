import Image from "next/image";
import Link from "next/link";
import styles from "./AboutPage.module.css";
import TheatreDetails from "../About/TheatreDetails";
import ctmImage from "../../assets/images/movimento.jpeg";
import bambiniImage from "../../assets/images/grupa_dziecieca.jpg";
import plusImage from "../../assets/images/movimento_plus.jpg";
import stageImage from "../../assets/images/joinus5.jpg";

const stats = [
    { value: "20+", label: "Lat działalności" },
    { value: "40+", label: "Członków zespołu" },
    { value: "100+", label: "Zagranych występów" },
    { value: "30+", label: "Nagród i wyróżnień" }
];

const features = [
    "Profesjonalne warsztaty wokalne i aktorskie",
    "Regularne występy i spektakle",
    "Przyjazna i wspierająca atmosfera",
    "Indywidualne podejście do każdego uczestnika",
    "Przygotowanie do studiów artystycznych",
    "Udział w konkursach krajowych i międzynarodowych"
];

const productions = [
    "Stabat Mater - G. B. Pergolesiego", "Pasja Janowa - G. F. Haendla",
    "West Side Story - L. Bernsteina", "My Fair Lady - A. J. Lernera",
    "Kiss Me, Kate - Cole'a Portera", "Bastien i Bastienne - W. A. Mozarta",
    "Zakonnica w przebraniu", "Skrzypek na dachu - J. Bocka",
    "Napój miłosny - G. Donizettiego", "Kraina Uśmiechu - F. Lehára",
    "Księżniczka czardasza - I. Kálmána", "Rodzina Addamsów - A. Lippa",
    "Babcia i wnuczek, czyli noc cudów - K.I. Gałczyńskiego"
];

export default function AboutPage() {
    return <main className={styles.page}>
        <section className={styles.hero} aria-labelledby="about-title">
            <div className={styles.heroCopy}>
                <span className={styles.eyebrow}>Poznaj nasz zespół</span>
                <h1 id="about-title">O nas</h1>
                <p>Czechowicki Teatr Muzyczny „Movimento" to wielopokoleniowa grupa artystyczna, działająca od 2005 roku przy Miejskim Domu Kultury w Czechowicach-Dziedzicach. Założony przez Barbarę Bielaczyc, teatr ten łączy pasję do muzyki i teatru z profesjonalnym przygotowaniem wokalnym i aktorskim.</p>
            </div>
            <div className={styles.heroImage}><Image src={stageImage} alt="CTM Movimento" fill priority sizes="(max-width: 800px) 100vw, 55vw" /></div>
        </section>

        <section className={`${styles.section} ${styles.story}`} aria-labelledby="story-title">
            <div className={styles.sectionHead}><h2 id="story-title">CTM <em>Movimento</em></h2></div>
            <div className={styles.storyText}>
                <p className={styles.lead}>W skład zespołu wchodzi około 40 osób w wieku od 10 do 24 lat, którzy regularnie występują w spektaklach musicalowych, operowych, operetkowych oraz koncertach o szerokim repertuarze.</p>
                <p>Celem Teatru jest nie tylko rozwój artystyczny jego członków, ale także przygotowanie ich do studiów artystycznych — wokalnych i aktorskich. Wielu członków „Movimento" odnosi sukcesy w ogólnopolskich i międzynarodowych konkursach, a także z powodzeniem kontynuuje karierę na scenach zawodowych teatrów dramatycznych i muzycznych w Polsce i za granicą.</p>
            </div>
        </section>

        <TheatreDetails facts={stats} />

        <section className={`${styles.section} ${styles.work}`} aria-labelledby="work-title">
            <div className={styles.workImage}><Image src={ctmImage} alt="CTM Movimento" fill sizes="(max-width: 850px) 100vw, 50vw" /></div>
            <div className={styles.workText}>
                <h2 id="work-title">Co nas <em>wyróżnia?</em></h2>
                <ul className={styles.plainList}>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
        </section>

        <section className={styles.videoSection} aria-label="Film o CTM Movimento">
            <div className={styles.videoFrame}><iframe src="https://www.youtube.com/embed/x62YoDsVW3M" title="CTM Movimento" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
        </section>

        <section className={styles.groups} id="grupy" aria-label="Grupy Movimento">
            <div className={styles.groupList}>
                <article className={styles.group}>
                    <div className={styles.groupImage}><Image src={bambiniImage} alt="Movimento Bambini" fill sizes="(max-width: 700px) 100vw, 240px" /></div>
                    <div className={styles.groupCopy}><h2>Movimento <em>Bambini</em></h2><p>Grupa dziecięca CTM Movimento to najmłodsi artyści. W jej skład wchodzą dzieci w wieku do 13 lat. Zajęcia odbywają się w dwóch grupach wiekowych: młodszej (do 9 lat) i starszej (10-13 lat).</p><p>Program obejmuje zajęcia wokalne, ruchowe oraz teatralne, które rozwijają zdolności muzyczne, kreatywność i pewność siebie najmłodszych artystów pod okiem doświadczonych instruktorów. Grupa dziecięca także regularnie prezentuje swoje umiejętności na scenie, biorąc udział w koncertach i spektaklach.</p></div>
                </article>
                <article className={styles.group}>
                    <div className={styles.groupImage}><Image src={plusImage} alt="Movimento Plus" fill sizes="(max-width: 700px) 100vw, 240px" /></div>
                    <div className={styles.groupCopy}><h2>Movimento <em>Plus</em></h2><p>„Movimento Plus" to grupa skierowana do osób powyżej 30. roku życia, które pragną rozwijać swoje pasje muzyczne i aktorskie. Grupa ta oferuje możliwość nauki śpiewu, dykcji oraz gry aktorskiej, a także udziału w projektach artystycznych i koncertach u boku głównego zespołu.</p><p>To doskonałe miejsce dla osób, które mimo wieku chcą zrealizować swoje marzenia sceniczne i dołączyć do artystycznej społeczności. Opiekę nad Movimento Plus sprawuje prof. Rafał Majzner.</p></div>
                </article>
            </div>
        </section>

        <section className={styles.archive} aria-labelledby="archive-title">
            <div className={styles.archiveIntro}><h2 id="archive-title">Nasze <em>realizacje</em></h2></div>
            <ul className={styles.productionList}>{productions.map((title, index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span>{title}</li>)}</ul>
        </section>

        <section className={styles.final}>
            <div><h2>Gotowy, aby dołączyć do nas?</h2><p>Niezależnie od wieku i doświadczenia - znajdziesz u nas swoje miejsce!</p></div>
            <Link href="/o-nas/dolacz" className={styles.finalLink}>Dołącz do nas <span aria-hidden="true">↗</span></Link>
        </section>
    </main>;
}
