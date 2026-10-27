import Link from 'next/link'
import Layout from '@/Components/Layout/Layout'
import PageHeader from '@/Components/PageHeader/PageHeader'
import { productions } from '@/data/productions'
import styles from './Spektakle.module.css'

export async function getStaticPaths() {
  return { paths: productions.map((show) => ({ params: { slug: show.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  return { props: { show: productions.find((item) => item.slug === params.slug) } }
}

function ProgramList({ entries, type }) {
  return <ul className={styles.programList}>
    {entries.map((entry, index) => {
      const separator = type === 'credits' ? ': ' : ' — '
      const splitAt = entry.indexOf(separator)
      const hasDetail = splitAt !== -1
      const first = hasDetail ? entry.slice(0, splitAt) : entry
      const second = hasDetail ? entry.slice(splitAt + separator.length) : null
      const label = type === 'musicians' ? second : first
      const name = type === 'musicians' ? first : second

      return <li className={styles.programRow} key={`${entry}-${index}`}>
        {hasDetail ? <>
          <span className={styles.programLabel}>{label}</span>
          <span className={styles.programName}>{name}</span>
        </> : <span className={styles.programName}>{entry}</span>}
      </li>
    })}
  </ul>
}

export default function Production({ show }) {
  return <Layout seo={{ title: `${show.title} | Spektakle CTM Movimento`, description: show.description }}>
    <PageHeader title={show.title} subtitle={`${show.kind} · ${show.year}`} />
    <article className={styles.wrap}>
      <Link href="/spektakle" className={styles.back}>← Wszystkie spektakle</Link>
      <div className={styles.detailGrid}>
        <div>
          <p className={styles.eyebrow}>{show.dates}</p>
          <p className={styles.lead}>{show.description}</p>
          <section className={styles.section}>
            <h2>Obsada i wykonawcy</h2>
            {show.cast?.length ? <ProgramList entries={show.cast} type="cast" /> : <p>Nie znaleźliśmy jeszcze wiarygodnej listy obsady tej produkcji.</p>}
          </section>
          {show.musicians?.length > 0 && <section className={styles.section}>
            <h2>Zespół instrumentalny</h2>
            <ProgramList entries={show.musicians} type="musicians" />
          </section>}
          {show.credits?.length > 0 && <section className={styles.section}>
            <h2>Realizacja</h2>
            <ProgramList entries={show.credits} type="credits" />
          </section>}
        </div>
        <aside className={styles.visual}>
          {show.poster ? <img src={show.poster} alt={`Plakat spektaklu ${show.title}`} /> : show.photos?.length ? <img src={show.photos[0]} alt={`${show.title} na scenie`} /> : <div className={styles.emptyVisual}>CTM MOVIMENTO</div>}
        </aside>
      </div>
      {/*<section className={styles.section}>
        <h2>Zdjęcia ze spektaklu</h2>
        {show.photos?.length ? <>
          <div className={styles.photos}>{show.photos.map((photo, index) => <a href={show.report} target="_blank" rel="noopener noreferrer" key={photo}><img src={photo} alt={`${show.title} — zdjęcie ${index + 1}`} loading="lazy" /></a>)}</div>
          <p className={styles.credit}>Fot. {show.photoCredit}</p>
          <a className={styles.report} href={show.report} target="_blank" rel="noopener noreferrer">Zobacz pełną fotorelację ↗</a>
        </> : <p>Nie znaleźliśmy jeszcze potwierdzonej fotorelacji z tej produkcji. {show.poster && 'Plakat spektaklu znajduje się powyżej.'}</p>}
      </section>
      <section className={styles.sources}>
        <h2>Źródła informacji</h2>
        <ul>{show.sources.map((source, index) => <li key={source}><a href={source} target="_blank" rel="noopener noreferrer">Źródło {index + 1} ↗</a></li>)}</ul>
      </section>*/}
    </article>
  </Layout>
}
