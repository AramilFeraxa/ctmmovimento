import Link from 'next/link'
import Layout from '@/Components/Layout/Layout'
import PageHeader from '@/Components/PageHeader/PageHeader'
import ProductionContent from '@/Components/Shows/ProductionContent'
import { events } from '@/data/events'
import { eventPath } from '@/data/eventMeta'
import { productions } from '@/data/productions'
import styles from './Spektakle.module.css'

export async function getStaticPaths() {
  return { paths: productions.filter((show) => show.detail !== false).map((show) => ({ params: { slug: show.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  const show = productions.find((item) => item.slug === params.slug && item.detail !== false)
  if (!show) return { notFound: true }
  const performances = events.filter((event) => eventPath(event) === `/${show.slug}` || (show.slug === 'upior-opery' && event.title.startsWith('Upiór Opery')))
  return { props: { show, performances } }
}

export default function Production({ show, performances }) {
  return <Layout seo={{ title: `${show.title} | Spektakle CTM Movimento`, description: show.description }}>
    <PageHeader title={show.title} subtitle={show.year ? `${show.kind} · ${show.year}` : show.kind} />
    <article className={styles.wrap}>
      <Link href="/spektakle" className={styles.back}>← Spektakle</Link>
      <ProductionContent show={show} eyebrow={show.dates} performances={performances} />
    </article>
  </Layout>
}
