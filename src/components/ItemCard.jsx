import { Heart, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Badge from './Badge'
import SafeImage from './SafeImage'
import { useApp } from '../context/AppContext'
import { conditionColors, formatDistance, cn } from '../utils/helpers'
import { getUserById } from '../data'

export default function ItemCard({ item, className = '' }) {
  const { toggleWishlist, isWishlisted } = useApp()
  const owner = item.owner || getUserById(item.ownerId)
  const liked = isWishlisted(item.id)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={cn('group glass overflow-hidden rounded-2xl', className)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-eco-card">
        <Link to={`/items/${item.id}`} className="block h-full w-full">
          <SafeImage
            src={item.images[0]}
            alt={item.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(item.id)}
          className={cn(
            'absolute right-3 top-3 rounded-full p-2 backdrop-blur-md transition',
            liked ? 'bg-eco-emerald/90 text-white' : 'bg-black/40 text-white hover:bg-black/60'
          )}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={cn('h-4 w-4', liked && 'fill-current')} />
        </button>
        <div className="absolute left-3 top-3">
          <Badge className={conditionColors[item.condition]}>{item.condition}</Badge>
        </div>
      </div>

      <div className="space-y-2 p-4">
        <Link to={`/items/${item.id}`} className="block">
          <h3 className="line-clamp-1 font-display text-base font-semibold text-white transition group-hover:text-eco-purple-light">
            {item.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between gap-2 text-sm text-eco-muted">
          <div className="flex min-w-0 items-center gap-2">
            <SafeImage src={owner?.avatar} alt="" className="h-6 w-6 rounded-full object-cover" />
            <span className="truncate">{owner?.name}</span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-eco-emerald">
            <MapPin className="h-3.5 w-3.5" />
            {formatDistance(item.distance)}
          </span>
        </div>
      </div>
    </motion.article>
  )
}
