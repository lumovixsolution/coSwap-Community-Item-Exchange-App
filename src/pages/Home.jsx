import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import CategoryCard from '../components/CategoryCard'
import ItemCard from '../components/ItemCard'
import { categories, enrichedItems, users } from '../data'

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const nearby = enrichedItems.filter((i) => i.nearby).slice(0, 8)
  const trending = enrichedItems.filter((i) => i.trending).slice(0, 8)
  const featuredUsers = users.slice(0, 6)

  const onSearch = (q) => {
    navigate(`/explore?q=${encodeURIComponent(q || query)}`)
  }

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-eco-purple/40 via-eco-card to-eco-emerald/20 p-8 sm:p-12">
        <motion.div
          className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-eco-emerald/30 blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <div className="relative max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-eco-emerald">
            <Sparkles className="h-3.5 w-3.5" />
            Community exchange, reimagined
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            Swap what you don&apos;t need for{' '}
            <span className="gradient-text">what you love</span>
          </h1>
          <p className="mt-4 text-sm text-eco-muted sm:text-base">
            Discover nearby treasures, reduce waste, and build a greener community — one swap at a time.
          </p>
          <div className="mt-6">
            <SearchBar value={query} onChange={setQuery} onSubmit={onSearch} />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/explore" className="gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold text-white">
              Explore items
            </Link>
            <Link
              to="/add-item"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              List an item
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Categories</h2>
          <Link to="/categories" className="flex items-center gap-1 text-sm text-eco-emerald hover:underline">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {categories.slice(0, 5).map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Nearby swaps</h2>
          <Link to="/explore?sort=nearest" className="flex items-center gap-1 text-sm text-eco-emerald hover:underline">
            See more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nearby.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
            <TrendingUp className="h-5 w-5 text-eco-purple-light" />
            Trending items
          </h2>
          <Link to="/explore?sort=popular" className="flex items-center gap-1 text-sm text-eco-emerald hover:underline">
            See more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Featured users</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {featuredUsers.map((u) => (
            <Link
              key={u.id}
              to="/profile"
              className="glass group rounded-2xl p-4 text-center transition hover:border-eco-purple/40"
            >
              <img
                src={u.avatar}
                alt={u.name}
                className="mx-auto h-16 w-16 rounded-full object-cover ring-2 ring-eco-purple/30 transition group-hover:ring-eco-emerald/50"
              />
              <p className="mt-3 truncate text-sm font-medium text-white">{u.name}</p>
              <p className="mt-1 text-xs text-eco-muted">{u.completedSwaps} swaps</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
