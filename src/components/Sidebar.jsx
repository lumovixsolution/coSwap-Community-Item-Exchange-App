import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Home,
  Compass,
  LayoutGrid,
  Heart,
  MessageCircle,
  PlusCircle,
  Bell,
  LayoutDashboard,
  User,
  Settings,
  X,
  Leaf,
  LogOut,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cn } from '../utils/helpers'

const links = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/categories', label: 'Categories', icon: LayoutGrid },
  { to: '/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/chat', label: 'Messages', icon: MessageCircle },
  { to: '/add-item', label: 'Add Item', icon: PlusCircle },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, logout, user, unreadCount } = useApp()

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-eco-purple to-eco-emerald">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-bold">
            Eco<span className="gradient-text">Swap</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-2 text-eco-muted hover:bg-white/5 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="border-b border-white/5 px-5 py-4">
        <div className="flex items-center gap-3">
          <img src={user.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="truncate font-medium text-white">{user.name}</p>
            <p className="truncate text-xs text-eco-muted">@{user.username}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'bg-gradient-to-r from-eco-purple/30 to-eco-emerald/10 text-white'
                  : 'text-eco-muted hover:bg-white/5 hover:text-white'
              )
            }
          >
            <Icon className="h-4.5 w-4.5" />
            <span className="flex-1">{label}</span>
            {to === '/notifications' && unreadCount > 0 && (
              <span className="rounded-full bg-eco-purple px-2 py-0.5 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/5 p-3">
        <button
          type="button"
          onClick={() => {
            logout()
            setSidebarOpen(false)
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-300 hover:bg-red-500/10"
        >
          <LogOut className="h-4.5 w-4.5" />
          Log out
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="glass-strong sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-hidden rounded-none border-y-0 border-l-0 lg:block">
        {content}
      </aside>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="glass-strong fixed inset-y-0 left-0 z-50 w-72 overflow-hidden lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
