import PageHeader from '../../Components/PageHeader/PageHeader'
import CalendarPage from '../../Components/Calendar/CalendarPage'
import Layout from '../../Components/Layout/Layout'

export default function Kalendarz() {
    const Seo = {
        title: 'Kalendarz | Czechowicki Teatr Muzyczny Movimento',
        description:
            'Sprawdź wszystkie wydarzenia CTM Movimento',
    }
    return (
        <Layout seo={Seo}>
            <PageHeader
                title="Kalendarz"
                subtitle="Wszystkie wydarzenia CTM Movimento"
            />
            <CalendarPage filter="all" />
        </Layout>
    )
}
