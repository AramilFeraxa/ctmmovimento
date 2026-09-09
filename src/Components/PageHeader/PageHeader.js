import styles from './PageHeader.module.css'
import { FaStar } from 'react-icons/fa'

export default function PageHeader({ title, subtitle, backgroundImage }) {
    return (
        <section className={styles.hero}>
            <div className={styles.heroOverlay}></div>
            <div className={styles.container}>
                <div className={styles.heroContent}>
                    <span className={styles.badge}>
                        <FaStar />
                        Czechowicki Teatr Muzyczny Movimento
                    </span>
                    <h1 className={styles.heroTitle}>{title}</h1>
                    {subtitle && <p className={styles.heroSubtitle}>{subtitle}</p>}
                </div>
            </div>
        </section>
    )
}
