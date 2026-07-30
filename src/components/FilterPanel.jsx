import { SlidersHorizontal } from 'lucide-react'
import { categories } from '../data'
import { cn } from '../utils/helpers'

export default function FilterPanel({
  filters,
  onChange,
  className = '',
  compact = false,
}) {
  const set = (key, value) => onChange({ ...filters, [key]: value })

  return (
    <aside className={cn('glass rounded-2xl p-5', className)}>
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 text-eco-purple-light" />
        <h3 className="font-display text-sm font-semibold text-white">Filters</h3>
      </div>

      <div className={cn('space-y-5', compact && 'space-y-4')}>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-eco-muted">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => set('category', e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-eco-muted">
            Condition
          </label>
          <div className="flex flex-wrap gap-2">
            {['all', 'Like New', 'Good', 'Fair'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => set('condition', c)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs transition',
                  filters.condition === c
                    ? 'border-eco-emerald/50 bg-eco-emerald/20 text-eco-emerald'
                    : 'border-white/10 bg-white/5 text-eco-muted hover:border-white/20'
                )}
              >
                {c === 'all' ? 'Any' : c}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-eco-muted">
            Max distance: {filters.maxDistance} km
          </label>
          <input
            type="range"
            min={1}
            max={50}
            value={filters.maxDistance}
            onChange={(e) => set('maxDistance', Number(e.target.value))}
            className="w-full accent-eco-purple"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-eco-muted">
            Sort by
          </label>
          <select
            value={filters.sort}
            onChange={(e) => set('sort', e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white"
          >
            <option value="newest">Newest</option>
            <option value="nearest">Nearest</option>
            <option value="popular">Most popular</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>
    </aside>
  )
}
