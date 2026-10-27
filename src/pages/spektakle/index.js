import Link from 'next/link'
import Layout from '@/Components/Layout/Layout'
import PageHeader from '@/Components/PageHeader/PageHeader'
import { productions } from '@/data/productions'
import styles from './Spektakle.module.css'

export default function Productions() {
  return <Layout seo={{ title: 'Spektakle | CTM Movimento', description: 'Archiwum spektakli CTM Movimento od 2020 roku: obsady, muzycy i fotorelacje.' }}>
    <PageHeader title="Spektakle" subtitle="Nasze realizacje od 2020 roku" />
    <section className={styles.wrap}>
      <p className={styles.intro}>Odkryj przedstawienia, które zagraliśmy. Każda produkcja ma własną stronę z potwierdzonymi informacjami o wykonawcach i materiałach zdjęciowych.</p>
      <div className={styles.grid}>
        {productions.map((show) => <Link className={styles.card} href={`/spektakle/${show.slug}`} key={show.slug}>
          <div className={styles.cover}>
            {show.photos?.length || show.poster ? <img src={show.photos?.[0] || show.poster} alt={`Zdjęcie lub plakat: ${show.title}`} loading="lazy" /> : <span className={styles.noCover}>CTM<br />MOVIMENTO</span>}
          </div>
          <div className={styles.cardContent}>
            <span className={styles.meta}>{show.year} · {show.kind}</span>
            <h2>{show.title}</h2>
            <p>{show.description}</p>
            <span className={styles.more}>Poznaj spektakl <span aria-hidden="true">↗</span></span>
          </div>
        </Link>)}
      </div>
    </section>
  </Layout>
}
