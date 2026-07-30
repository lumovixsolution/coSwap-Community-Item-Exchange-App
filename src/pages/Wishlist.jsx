import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import ItemCard from '../components/ItemCard'
import { enrichedItems } from '../data'
import { useApp } from '../context/AppContext'

export default function Wishlist() {
  const { wishlist } = useApp()
  const items = enrichedItems.filter((i) => wishlist.includes(i.id))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Wishlist</h1>
        <p className="mt-1 text-sm text-eco-muted">{items.length} saved items</p>
      </div>

      {items.length === 0 ? (
        <div className="glass flex flex-col items-center rounded-3xl px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-eco-purple/20 text-eco-purple-light">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold">Nothing saved yet</h2>
          <p className="mt-2 max-w-sm text-sm text-eco-muted">
            Tap the heart on any item to save it here for later.
          </p>
          <Link to="/explore" className="gradient-btn mt-6 rounded-xl px-5 py-2.5 text-sm font-semibold text-white">
            Explore items
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}
