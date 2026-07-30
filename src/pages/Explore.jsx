import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, LayoutGrid } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import FilterPanel from '../components/FilterPanel'
import ItemCard from '../components/ItemCard'
import { enrichedItems } from '../data'
import { filterItems } from '../utils/helpers'
import { useDebounce } from '../hooks/useHelpers'

export default function Explore() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    category: params.get('cat') || 'all',
    condition: 'all',
    sort: params.get('sort') || 'newest',
    maxDistance: 50,
  })

  useEffect(() => {
    setQuery(params.get('q') || '')
    setFilters((prev) => ({
      ...prev,
      category: params.get('cat') || prev.category,
      sort: params.get('sort') || prev.sort,
    }))
  }, [params])

  const debouncedQuery = useDebounce(query)
  const results = useMemo(
    () => filterItems(enrichedItems, { ...filters, query: debouncedQuery }),
    [filters, debouncedQuery]
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Explore</h1>
          <p className="mt-1 text-sm text-eco-muted">
            {results.length} items ready to swap near you
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowFilters((s) => !s)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm lg:hidden"
        >
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      <SearchBar value={query} onChange={setQuery} placeholder="Search items..." />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          <FilterPanel filters={filters} onChange={setFilters} />
        </div>

        <div>
          <div className="mb-4 flex items-center gap-2 text-sm text-eco-muted">
            <LayoutGrid className="h-4 w-4" />
            Showing {results.length} results
          </div>
          {results.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center">
              <p className="text-eco-muted">No items match your filters. Try broadening your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
