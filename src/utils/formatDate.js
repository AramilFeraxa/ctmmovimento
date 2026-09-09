export function parseEventDate(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number)
    return new Date(year, month - 1, day)
}

function formatDate(dateStr, options = {}) {
    return parseEventDate(dateStr).toLocaleDateString('pl-PL', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        ...options,
    })
}

export default formatDate
