import React from 'react';
import styles from './Preloader.module.css';
import { FaTheaterMasks } from 'react-icons/fa';

const LoadingIndicator = ({ loading }) => {
    return (
        <div
            style={{ opacity: loading ? 1 : 0, zIndex: loading ? 9999 : -1 }}
            className={styles.preloader}
            role="status"
            aria-live="polite"
            aria-hidden={!loading}
        >
            <div className={styles.content}>
                <div className={styles.logoWrapper}>
                    <div className={styles.spinnerOuter}></div>
                    <div className={styles.spinnerMiddle}></div>
                    <div className={styles.logoIcon}>
                        <FaTheaterMasks />
                    </div>
                </div>
                <h2 className={styles.title}>
                    CTM Movimento
                </h2>
                <span className={styles.srOnly}>Ładowanie strony</span>
                <div className={styles.dots}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    );
};

export default LoadingIndicator;
