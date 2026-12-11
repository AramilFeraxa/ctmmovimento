import { events } from './events'
import { productions } from './productions'
import { slugifyTitle } from './eventMeta'

const concertDetails = {
  'koledowanie-na-ludowa-nute': {
    description: 'Koncert polskich kolęd i pastorałek w tradycyjnej, ludowej aranżacji. Na scenie spotkają się zespoły i artyści, których połączy muzyka, świąteczna tradycja oraz zamiłowanie do wspólnego muzykowania. Publiczność będzie mogła usłyszeć znane i lubiane melodie bożonarodzeniowe w wykonaniu:',
    cast: ['CTM Movimento', 'Chór im. Stanisława Moniuszki', 'Zespół Pieśni i Tańca Bestwina', 'Zespół Słońca Wstanie', 'Zespół Skrzypcowy Preludium'],
    credits: ['Przygotowanie artystyczne: Barbara Bielaczyc, Ewelina Stanclik-Najwer, Natalia Firlej, Rafał Majzner, Kamil Krzanowski, Mariusz Misdzioł'],
  },
  'koncert-andrzejkowy-niech-zyje-bal': {
    description: 'Popołudnie największych polskich przebojów w wykonaniu CTM Movimento z zespołem instrumentalnym na żywo.',
    cast: ['Teatr Muzyczny Movimento', 'Grupa taneczna Kontrast'],
    musicians: ['Marek Polakowski — gitara', 'Krzysztof Dziergas — gitara basowa', 'Łukasz Daniel — perkusja', 'Ewelina Stanclik-Najwer — fortepian'],
    credits: ['Kierownictwo muzyczne: Ewelina Stanclik-Najwer'],
  },
  'magia-operetki-gala-noworoczna': {
    cast: ['Rafał Majzner', 'Faustyna Mercik-Krysa', 'Sebastian Gabryś', 'Roksana Wiercigroch', 'Mateusz Kopeć'],
    musicians: ['Natalia Firlej — fortepian', 'Małgorzata Koba — skrzypce'],
    credits: ['Kierownictwo artystyczne: Barbara Bielaczyc'],
  },
  'koncert-charytatywny-dla-wiktora-i-ignasia': {
    cast: ['Jacek Stachurski', 'Urszula Wawrzecka', 'Marian Błachut', 'Damian Żelazny', 'Artyści Movimento'],
    musicians: ['Sławomir Błachut', 'Łukasz Nowok', 'Grzybowski Band'],
    credits: ['Prowadzenie koncertu: Nina Nocoń'],
  },
  'koncert-swiateczny': {
    cast: ['CTM Movimento', 'Chór Moniuszko', 'Orkiestra Skrzypcowa Preludium'],
  },
  'dzieciaki-czuja-rocka': {
    cast: ['Grupa dziecięca CTM Movimento'],
    musicians: ['Tomasz Madzia — gitara', 'Krzysztof Dziergas — gitara basowa', 'Łukasz Daniel — perkusja', 'Ewelina Stanclik-Najwer — fortepian'],
    credits: ['Przygotowanie: Ewelina Stanclik-Najwer'],
  },
  'koncert-muzyki-filmowej': {
    cast: ['Młodzieżowa Orkiestra Dęta MDK Czechowice-Dziedzice', 'Soliści CTM Movimento', 'Gościnnie — Zuzanna Kłapocz'],
    credits: ['Kierownictwo muzyczne: Ewelina Stanclik-Najwer i Tomasz Janusz'],
  },
  'gala-jubileuszu-100-lecia-mdk': {
    cast: ['CTM Movimento', 'Grupa taneczna White Souls', 'Chór im. Stanisława Moniuszki', 'Julia Polaczek', 'Kornelia Szczypta', 'Zuzanna Kłapocz', 'Sebastian Gabryś', 'Piotr Brożek'],
    musicians: ['Ewelina Stanclik-Najwer — fortepian', 'Natalia Firlej — fortepian', 'Małgorzata Koba — skrzypce', 'Marek Polakowski — gitara', 'Krzysztof Dziergas — gitara basowa', 'Łukasz Daniel — perkusja'],
  },
  'raduj-sie-swiecie-pozegnanie-z-koleda': {
    cast: ['CTM Movimento', 'Chór Moniuszko', 'Bielska Szkoła Suzuki', 'Viola Dance'],
    musicians: ['Natalia Firlej — fortepian', 'Ewelina Stanclik-Najwer — fortepian', 'Małgorzata Koba — skrzypce'],
    credits: ['Przygotowanie: Barbara Bielaczyc, Ewelina Stanclik-Najwer i Rafał Majzner'],
  },
  'obywatelka-rozspiewana': {
    cast: ['Soliści CTM Movimento', 'Grupa taneczna White Souls'],
    musicians: ['Marek Polakowski', 'Tomasz Madzia', 'Krzysztof Dziergas', 'Łukasz Daniel', 'Paweł Stępień', 'Ewelina Stanclik-Najwer'],
    credits: ['Choreografia: Sylwia Rataj'],
  },
  'dawnej-milosci-czar': {
    cast: ['CTM Movimento', 'Chór im. Stanisława Moniuszki'],
    musicians: ['Natalia Firlej — fortepian', 'Ewelina Stanclik-Najwer — fortepian', 'Hanna Krzanowska — skrzypce'],
    credits: ['Przygotowanie: Ewelina Stanclik-Najwer, Rafał Majzner i Sebastian Gabryś'],
  },
}

const grouped = new Map()
events.filter((event) => event.category === 'concert').forEach((event) => {
  const slug = slugifyTitle(event.title)
  grouped.set(slug, [...(grouped.get(slug) || []), event])
})

export const concerts = [...grouped.entries()].map(([slug, performances]) => {
  const sorted = [...performances].sort((a, b) => b.date.localeCompare(a.date))
  const latest = sorted[0]
  const production = slug === 'upior-opery-koncert-performatywny'
    ? productions.find((item) => item.slug === 'upior-opery')
    : null

  return {
    ...production,
    slug,
    title: latest.title,
    kind: production?.kind || 'Koncert',
    year: Number(latest.date.slice(0, 4)),
    description: latest.description,
    poster: latest.image,
    cast: ['Artyści CTM Movimento'],
    ...concertDetails[slug],
    ...(production ? { cast: production.cast, musicians: production.musicians, credits: production.credits, gallery: production.gallery, photos: production.photos } : {}),
    performances: sorted,
  }
}).sort((a, b) => b.performances[0].date.localeCompare(a.performances[0].date))
