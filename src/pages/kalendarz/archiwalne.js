import PageHeader from '../../Components/PageHeader/PageHeader'
import CalendarPage from '../../Components/Calendar/CalendarPage'
import Layout from '../../Components/Layout/Layout'

export default function Archiwalne() {
    return <Layout seo={{ title: 'Wydarzenia archiwalne | CTM Movimento', description: 'Archiwum koncertów i spektakli Czechowickiego Teatru Muzycznego Movimento.' }}>
        <PageHeader title="Wydarzenia archiwalne" subtitle="Koncerty i spektakle z poprzednich lat" />
        <CalendarPage filter="past" />
    </Layout>
}
