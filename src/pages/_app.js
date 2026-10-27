import '../assets/styles/globals.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Preloader from '../Components/Layout/Preloader';

export default function App({ Component, pageProps }) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let showTimer;
        let hideTimer = window.setTimeout(() => setLoading(false), 550);
        let visibleSince = Date.now();

        const start = () => {
            window.clearTimeout(hideTimer);
            window.clearTimeout(showTimer);
            showTimer = window.setTimeout(() => {
                visibleSince = Date.now();
                setLoading(true);
            }, 140);
        };
        const finish = () => {
            window.clearTimeout(showTimer);
            window.clearTimeout(hideTimer);
            hideTimer = window.setTimeout(() => setLoading(false), Math.max(0, 350 - (Date.now() - visibleSince)));
        };

        router.events.on('routeChangeStart', start);
        router.events.on('routeChangeComplete', finish);
        router.events.on('routeChangeError', finish);
        return () => {
            window.clearTimeout(showTimer);
            window.clearTimeout(hideTimer);
            router.events.off('routeChangeStart', start);
            router.events.off('routeChangeComplete', finish);
            router.events.off('routeChangeError', finish);
        };
    }, [router.events]);

    return <><Preloader loading={loading} /><Component {...pageProps} /></>;
}
