import { Search, X } from 'lucide-react'
import { cn } from '../utils/helpers'

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search items, categories...',
  className = '',
  onSubmit,
}) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.(value)
  }

  return (
    <form onSubmit={handleSubmit} className={cn('relative w-full', className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-eco-muted" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-10 text-sm text-eco-text placeholder:text-eco-muted transition focus:border-eco-purple/50 focus:bg-white/[0.07]"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-eco-muted hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </form>
  )
}
