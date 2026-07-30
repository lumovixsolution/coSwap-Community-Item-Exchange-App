export const conditionColors = {
  'Like New': 'bg-eco-emerald/20 text-eco-emerald border-eco-emerald/30',
  Good: 'bg-eco-purple/20 text-eco-purple-light border-eco-purple/30',
  Fair: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
}

export const formatDistance = (km) => {
  if (km < 1) return `${Math.round(km * 1000)} m`
  return `${km.toFixed(1)} km`
}

export const filterItems = (items, { query = '', category = 'all', condition = 'all', sort = 'newest', maxDistance = 50 } = {}) => {
  let result = [...items]

  if (query.trim()) {
    const q = query.toLowerCase()
    result = result.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    )
  }

  if (category && category !== 'all') {
    result = result.filter((i) => i.category === category)
  }

  if (condition && condition !== 'all') {
    result = result.filter((i) => i.condition === condition)
  }

  result = result.filter((i) => i.distance <= maxDistance)

  switch (sort) {
    case 'nearest':
      result.sort((a, b) => a.distance - b.distance)
      break
    case 'popular':
      result.sort((a, b) => b.views - a.views)
      break
    case 'oldest':
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      break
    default:
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  return result
}

export const cn = (...classes) => classes.filter(Boolean).join(' ')
