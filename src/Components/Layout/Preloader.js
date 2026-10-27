import styles from './Preloader.module.css';

export default function Preloader({ loading }) {
    return <div className={`${styles.preloader} ${loading ? styles.visible : styles.hidden}`} role="status" aria-live="polite" aria-hidden={!loading}>
        <div className={styles.content}>
            <span className={styles.brand}>CTM <strong>Movimento</strong></span>
            <div className={styles.track} aria-hidden="true"><span /></div>
        </div>
    </div>;
}
