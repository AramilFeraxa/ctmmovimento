export const eventCategoryLabel = (category) => ({
  concert: 'Koncert', musical: 'Musical', operetta: 'Operetka', opera: 'Opera', spectacle: 'Spektakl',
})[category] || 'Wydarzenie'

export const slugifyTitle = (title) => title.toLowerCase()
  .replace(/ł/g, 'l')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const stageSlugOverrides = {
  'Babcia i wnuczek, czyli noc cudów': 'babcia-i-wnuczek',
  'Upiór Opery - koncert performatywny': 'upior-opery',
}

export const eventPath = (event) => `/${stageSlugOverrides[event.title] || slugifyTitle(event.title)}`
