import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import ItemCard from '../components/ItemCard'
import { categories, enrichedItems } from '../data'
import { cn } from '../utils/helpers'

export default function Categories() {
  const [params] = useSearchParams()
  const [active, setActive] = useState(params.get('cat') || 'all')

  const filtered = useMemo(() => {
    if (active === 'all') return enrichedItems
    return enrichedItems.filter((i) => i.category === active)
  }, [active])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Categories</h1>
        <p className="mt-1 text-sm text-eco-muted">Browse by what you&apos;re looking for</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {categories.map((c) => (
          <CategoryCard
            key={c.id}
            category={c}
            onClick={() => setActive(c.id)}
            className={active === c.id ? 'border-eco-emerald/50 ring-1 ring-eco-emerald/30' : ''}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive('all')}
          className={cn(
            'rounded-full border px-4 py-1.5 text-sm transition',
            active === 'all'
              ? 'border-eco-purple/50 bg-eco-purple/20 text-eco-purple-light'
              : 'border-white/10 text-eco-muted hover:border-white/20'
          )}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActive(c.id)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm transition',
              active === c.id
                ? 'border-eco-purple/50 bg-eco-purple/20 text-eco-purple-light'
                : 'border-white/10 text-eco-muted hover:border-white/20'
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
