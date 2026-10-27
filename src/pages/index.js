import Hero from "../Components/Hero/Hero"
import About from "../Components/About/About"
import TheatreDetails from "../Components/About/TheatreDetails"
import Shows from "../Components/Shows/Shows"
import GallerySlider from "../Components/Gallery/GallerySlider"
import Layout from "../Components/Layout/Layout"

export async function getStaticProps() {
    return { props: { buildDate: new Date().toISOString().slice(0, 10) } }
}

export default function Home({ buildDate }) {
    const Seo = {
        title: "Czechowicki Teatr Muzyczny Movimento - Muzyka | Sztuka | Pasja",
        description: "Oficjalna strona Czechowickiego Teatru Muzycznego Movimento",
    }
    return (
        <Layout seo={Seo}>
            <Hero buildDate={buildDate} />
            <About />
            <TheatreDetails />
            <Shows />
            <GallerySlider />
        </Layout>
    )
}
