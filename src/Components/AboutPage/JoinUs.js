import Image from "next/image";
import Link from "next/link";
import styles from "./JoinUs.module.css";
import img2 from "../../assets/images/joinus2.jpg";
import img3 from "../../assets/images/joinus3.jpg";
import img4 from "../../assets/images/joinus4.jpg";
import img5 from "../../assets/images/joinus5.jpg";

const groups = [
    { title: "Movimento Bambini", description: "Dla dzieci - rozwijamy młode talenty", age: "do 13 lat" },
    { title: "Movimento", description: "Dla młodzieży i studentów - główny zespół", age: "14-24 lata" },
    { title: "Movimento Plus", description: "Dla dorosłych i seniorów - nigdy nie jest za późno", age: "30+ lat" }
];

const benefits = [
    { title: "Warsztaty teatralne", description: "Nauka aktorstwa i gry scenicznej" },
    { title: "Zajęcia wokalne", description: "Rozwój umiejętności śpiewu" },
    { title: "Występy na scenie", description: "Regularne spektakle i koncerty" },
    { title: "Wspaniała społeczność", description: "Przyjazna atmosfera i nowi znajomi" }
];

const classes = [
    { title: "Śpiew", description: "Klasyczny, estradowy, jazzowy, piosenka aktorska (indywidualne)" },
    { title: "Dykcja i recytacja", description: "Praca nad wymową i ekspresją (indywidualne)" },
    { title: "Gra aktorska", description: "Podstawy aktorstwa i improwizacji (grupowe)" },
    { title: "Umuzykalniające", description: "Teoria muzyki i rytmika (grupowe)" },
    { title: "Chór i zespoły", description: "Śpiew zespołowy i harmonia" },
    { title: "Przygotowanie do szkół", description: "Dla planujących studia artystyczne" }
];

export default function JoinUs() {
    return <main className={styles.page}>
        <section className={styles.opening} aria-labelledby="join-title">
            <div className={styles.openingCopy}>
                <blockquote className={styles.quote}><p>Chcesz śpiewać w chórze? Niech cię słyszą w górze!<br />Ufaj naturze, daj się ponieść jej.<br />Jeśli w duszy nagle wszystko się układa w rytm,<br />nie bądź egoistą i głośno podziel się tym!<br />Niech twój głos wzniesie się do nieba,<br />pokaż głos – przecież to nie wstyd!<br />Pokaż moc, pokaż styl, pokaż głos!</p></blockquote>
                <div className={styles.openingIntro}>
                    <span className={styles.eyebrow}>Dołącz do nas!</span>
                    <h1 id="join-title">Twoje miejsce na scenie</h1>
                    <p>Marzysz o scenie? Uwielbiasz śpiewać, tańczyć lub grać w teatrze? Niezależnie od wieku – CTM Movimento czeka właśnie na Ciebie!</p>
                    <div className={styles.heroActions}><a href="#kontakt" className={styles.primaryLink}>Zapytaj o zajęcia</a><a href="#grupy" className={styles.secondaryLink}>Poznaj grupy</a></div>
                </div>
            </div>
            <div className={styles.openingPhoto}><Image src={img2} alt="Zespół CTM Movimento na scenie" fill priority sizes="(max-width: 800px) 100vw, 52vw" /></div>
        </section>

        <section className={styles.groups} id="grupy" aria-labelledby="join-groups-title">
            <div className={styles.sectionHeader}><h2 id="join-groups-title">Dla <em>kogo?</em></h2><Link href="/o-nas#grupy" className={styles.groupLink}>Poznaj opisy grup <span aria-hidden="true">↗</span></Link></div>
            <div className={styles.groupLayout}>
                <div className={styles.groupImage}><Image src={img4} alt="Nasze grupy" fill sizes="(max-width: 700px) 100vw, 43vw" /></div>
                <div className={styles.groupGrid}>{groups.map((group, index) => <article className={styles.group} key={group.title}>
                    <span className={styles.groupAge}>{group.age}</span>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                </article>)}</div>
            </div>
        </section>

        <section className={styles.practice} aria-labelledby="practice-title">
            <div className={styles.practiceInner}>
                <div className={styles.practiceCopy}><h2 id="practice-title">Dlaczego <em>warto?</em></h2><p>Rozwijasz umiejętności i od początku stajesz się częścią zespołu.</p><ul>{benefits.map(benefit => <li key={benefit.title}><strong>{benefit.title}</strong><span>{benefit.description}</span></li>)}</ul></div>
                <div className={styles.practiceVisual}>
                    <div className={styles.videoFrame}><iframe src="https://www.youtube.com/embed/ZwMupm29ksA" title="Zobacz, jak wygląda CTM Movimento" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
                </div>
            </div>
        </section>

        <section className={styles.classes} aria-labelledby="classes-title">
            <div className={styles.sectionHeader}><h2 id="classes-title">Co Cię <em>czeka?</em></h2></div>
            <ol className={styles.classList}>{classes.map((item, index) => <li key={item.title}><span className={styles.classIndex}>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol>
        </section>

        <section className={styles.contact} id="kontakt" aria-labelledby="contact-title">
            <div className={styles.contactImage}><Image src={img3} alt="CTM Movimento" fill sizes="(max-width: 900px) 100vw, 30vw" /></div>
            <div className={styles.contactCopy}><h2 id="contact-title">Masz <em>pytania?</em></h2><p>Zapisy przyjmuje i szczegółowych informacji udziela sekretariat MDK Czechowice-Dziedzice.</p><div className={styles.phoneList}><a href="tel:+48322153285"><small>Sekretariat MDK</small><strong>32 215 32 85</strong><span aria-hidden="true">↗</span></a><a href="tel:+48691690816"><small>Zapisy i informacje</small><strong>691 690 816</strong><span aria-hidden="true">↗</span></a></div></div>
            <div className={styles.contactImage}><Image src={img5} alt="Zespół CTM Movimento" fill sizes="(max-width: 900px) 100vw, 30vw" /></div>
        </section>
    </main>;
}
