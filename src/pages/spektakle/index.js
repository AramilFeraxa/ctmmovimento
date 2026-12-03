import Link from 'next/link'
import { useState } from 'react'
import Layout from '@/Components/Layout/Layout'
import PageHeader from '@/Components/PageHeader/PageHeader'
import { productions } from '@/data/productions'
import styles from './Spektakle.module.css'

export default function Productions() {
  const [filter, setFilter] = useState('wszystkie')
  const category = (show) => show.group || (show.kind === 'Operetka' ? 'operetki' : show.kind === 'Musical' ? 'musicale' : 'inne')
  const filters = [
    { id: 'wszystkie', label: 'Wszystkie' },
    { id: 'operetki', label: 'Operetki' },
    { id: 'musicale', label: 'Musicale' },
    { id: 'inne', label: 'Inne' },
  ]
  const visible = filter === 'wszystkie' ? productions : productions.filter((show) => category(show) === filter)

  return <Layout seo={{ title: 'Spektakle | CTM Movimento', description: 'Spektakle CTM Movimento: musicale, operetki i przedstawienia teatralne z różnych lat działalności zespołu.' }}>
    <PageHeader title="Spektakle" subtitle="Nasze realizacje na przestrzeni lat" />
    <section className={styles.wrap}>
      <div className={styles.filterBar} aria-label="Filtruj spektakle">
        {filters.map((item) => <button key={item.id} type="button" className={`${styles.filterButton} ${filter === item.id ? styles.filterActive : ''}`} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}>{item.label}</button>)}
      </div>
      <div className={styles.grid}>
        {visible.map((show) => {
          const content = <>
            <div className={styles.cardInfo}>
              <span className={styles.meta}>{show.kind}</span>
              <h2>{show.title}</h2>
              <p>{show.description}</p>
            </div>
            {show.detail !== false && <span className={styles.cardArrow} aria-hidden="true">↗</span>}
          </>

          return show.detail === false
            ? <article className={`${styles.card} ${styles.cardStatic}`} key={show.slug}>{content}</article>
            : <Link className={`${styles.card} ${styles.cardLink}`} href={`/${show.slug}`} key={show.slug}>{content}</Link>
        })}
      </div>
    </section>
  </Layout>
}
