import { Leaf, Share2, Globe, Link2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-eco-surface/50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-eco-purple to-eco-emerald">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-lg font-bold">
              Eco<span className="gradient-text">Swap</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-eco-muted">
            A premium community marketplace for sustainable item exchange. Swap what you don&apos;t need,
            discover what you love, and shrink your carbon footprint.
          </p>
          <div className="mt-5 flex gap-3">
            {[Share2, Globe, Link2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="rounded-xl border border-white/10 p-2 text-eco-muted transition hover:border-eco-purple/40 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-eco-muted">
            <li><Link to="/explore" className="hover:text-eco-emerald">Browse items</Link></li>
            <li><Link to="/categories" className="hover:text-eco-emerald">Categories</Link></li>
            <li><Link to="/add-item" className="hover:text-eco-emerald">List an item</Link></li>
            <li><Link to="/dashboard" className="hover:text-eco-emerald">Impact dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-white">Account</h4>
          <ul className="mt-4 space-y-2 text-sm text-eco-muted">
            <li><Link to="/profile" className="hover:text-eco-emerald">Profile</Link></li>
            <li><Link to="/wishlist" className="hover:text-eco-emerald">Wishlist</Link></li>
            <li><Link to="/settings" className="hover:text-eco-emerald">Settings</Link></li>
            <li><Link to="/notifications" className="hover:text-eco-emerald">Notifications</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-eco-muted">
        © {new Date().getFullYear()} EcoSwap by Lumovix Solution. Built for a greener tomorrow.
      </div>
    </footer>
  )
}
