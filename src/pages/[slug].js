import Link from 'next/link'
import Layout from '@/Components/Layout/Layout'
import PageHeader from '@/Components/PageHeader/PageHeader'
import ProductionContent from '@/Components/Shows/ProductionContent'
import { concerts } from '@/data/concerts'
import { events } from '@/data/events'
import { eventPath } from '@/data/eventMeta'
import { productions } from '@/data/productions'
import { parseEventDate } from '@/utils/formatDate'
import styles from '@/pages/spektakle/Spektakle.module.css'

export async function getStaticPaths() {
  return {
    paths: [...productions.filter((show) => show.detail !== false), ...concerts]
      .map((show) => ({ params: { slug: show.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const concert = concerts.find((item) => item.slug === params.slug)
  const show = concert || productions.find((item) => item.slug === params.slug && item.detail !== false)
  if (!show) return { notFound: true }
  const performances = concert?.performances || events.filter((event) => eventPath(event) === `/${params.slug}`)
  return { props: { show, performances, isConcert: Boolean(concert) } }
}

export default function Detail({ show, performances, isConcert }) {
  const section = isConcert ? 'Wydarzenia' : 'Spektakle'
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const back = isConcert ? (performances.some((event) => parseEventDate(event.date) >= today) ? '/kalendarz' : '/kalendarz/archiwalne') : '/spektakle'

  return <Layout seo={{ title: `${show.title} | ${section} CTM Movimento`, description: show.description }}>
    <PageHeader title={show.title} subtitle={show.kind} />
    <article className={styles.wrap}>
      <Link href={back} className={styles.back}>← {section}</Link>
      <ProductionContent show={show} eyebrow={show.kind} performances={performances} />
    </article>
  </Layout>
}
