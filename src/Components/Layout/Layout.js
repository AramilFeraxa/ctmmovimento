import Head from "next/head";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { useRouter } from "next/router";

const Layout = ({ children, seo }) => {
    const defaultSeo = {
        title: "Czechowicki Teatr Muzyczny Movimento",
        description: "Oficjalna strona Czechowickiego Teatru Muzycznego Movimento"
    };
    const { title: pageTitle, description } = seo || defaultSeo;

    const site = "https://ctmmovimento.pl";
    const { asPath } = useRouter();
    const path = asPath.split(/[?#]/)[0];
    let canonicalPath = path.endsWith('/') ? path : path + '/';

    const canonicalURL = site + canonicalPath;

    return (
        <>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>{pageTitle}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={canonicalURL} />
                <meta property="og:url" content="https://ctmmovimento.pl" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Czechowicki Teatr Muzyczny Movimento - Muzyka | Sztuka | Pasja" />
                <meta property="og:description" content="Oficjalna strona Czechowickiego Teatru Muzycznego Movimento" />
                <meta property="og:image" content="https://ctmmovimento.pl/opengraph.jpeg" />
            </Head>
            <main className="main-layout">
                <Navbar />
                {children}
                <Footer />
            </main>
        </>
    );
}

export default Layout;
