import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Bell,
  Heart,
  Menu,
  MessageCircle,
  Plus,
  Search,
  Leaf,
  X,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { enrichedItems } from '../data'
import { cn } from '../utils/helpers'

const links = [
  { to: '/home', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/categories', label: 'Categories' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Navbar() {
  const { user, unreadCount, setSidebarOpen, wishlist } = useApp()
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(t)
    }
  }, [searchOpen])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = query.trim()
    ? enrichedItems
        .filter((i) => i.name.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 6)
    : []

  const goSearch = (e) => {
    e?.preventDefault()
    const q = query.trim()
    setSearchOpen(false)
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore')
    setQuery('')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-eco-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-xl p-2 text-white/80 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/home" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-eco-purple to-eco-emerald">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              Eco<span className="gradient-text">Swap</span>
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-3.5 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-eco-muted hover:bg-white/5 hover:text-white'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="rounded-xl p-2 text-white/90 transition hover:bg-white/5 hover:text-white"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <Link
            to="/wishlist"
            className="relative rounded-xl p-2 text-white/90 transition hover:bg-white/5 hover:text-white"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-eco-emerald ring-2 ring-eco-bg" />
            )}
          </Link>

          <Link
            to="/chat"
            className="rounded-xl p-2 text-white/90 transition hover:bg-white/5 hover:text-white"
            aria-label="Messages"
          >
            <MessageCircle className="h-5 w-5" />
          </Link>

          <Link
            to="/notifications"
            className="relative rounded-xl p-2 text-white/90 transition hover:bg-white/5 hover:text-white"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-eco-purple px-1 text-[10px] font-bold leading-none text-white">
                {unreadCount}
              </span>
            )}
          </Link>

          <Link
            to="/add-item"
            className="gradient-btn ml-1 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-eco-purple/20"
            aria-label="Add item"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add</span>
          </Link>

          <Link to="/profile" className="ml-1 shrink-0" aria-label="Profile">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-eco-purple"
            />
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="absolute inset-x-0 top-full z-50 border-b border-white/10 bg-eco-bg/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <form onSubmit={goSearch} className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-eco-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items, categories..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-12 text-sm text-white placeholder:text-eco-muted focus:border-eco-purple/50"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false)
                  setQuery('')
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-eco-muted hover:bg-white/10 hover:text-white"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            {results.length > 0 && (
              <div className="mt-3 space-y-1">
                {results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false)
                      setQuery('')
                      navigate(`/items/${item.id}`)
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/5"
                  >
                    <img
                      src={item.images[0]}
                      alt=""
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">{item.name}</p>
                      <p className="truncate text-xs text-eco-muted">{item.condition}</p>
                    </div>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={goSearch}
                  className="w-full rounded-xl px-3 py-2.5 text-left text-sm text-eco-emerald hover:bg-white/5"
                >
                  See all results for “{query}”
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
