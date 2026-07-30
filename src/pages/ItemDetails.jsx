import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Star,
  RefreshCw,
} from 'lucide-react'
import Badge from '../components/Badge'
import SafeImage from '../components/SafeImage'
import { enrichItem, getItemById } from '../data'
import { useApp } from '../context/AppContext'
import { conditionColors, formatDistance, cn } from '../utils/helpers'

export default function ItemDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const item = enrichItem(getItemById(id) || getItemById('i1'))
  const { toggleWishlist, isWishlisted } = useApp()
  const [imgIndex, setImgIndex] = useState(0)
  const [requested, setRequested] = useState(false)
  const liked = isWishlisted(item.id)
  const owner = item.owner

  const prev = () => setImgIndex((i) => (i === 0 ? item.images.length - 1 : i - 1))
  const next = () => setImgIndex((i) => (i === item.images.length - 1 ? 0 : i + 1))

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm text-eco-muted hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-eco-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={imgIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
              >
                <SafeImage
                  src={item.images[imgIndex]}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {item.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setImgIndex(i)}
                  className={cn(
                    'h-1.5 rounded-full transition-all',
                    i === imgIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/40'
                  )}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            {item.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setImgIndex(i)}
                className={cn(
                  'h-16 w-20 overflow-hidden rounded-xl border',
                  i === imgIndex ? 'border-eco-purple' : 'border-white/10 opacity-70'
                )}
              >
                <SafeImage src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={conditionColors[item.condition]}>{item.condition}</Badge>
              <Badge variant="muted">{item.categoryInfo?.name}</Badge>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-white">{item.name}</h1>
            <p className="mt-2 flex items-center gap-1 text-sm text-eco-emerald">
              <MapPin className="h-4 w-4" />
              {formatDistance(item.distance)} away · {item.views} views
            </p>
          </div>

          <p className="text-sm leading-relaxed text-eco-muted">{item.description}</p>

          <div className="glass rounded-2xl p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-eco-muted">
              Preferred exchange
            </p>
            <div className="flex flex-wrap gap-2">
              {item.preferredExchange.map((ex) => (
                <Badge key={ex} variant="emerald">
                  <RefreshCw className="h-3 w-3" />
                  {ex}
                </Badge>
              ))}
            </div>
          </div>

          <Link
            to="/profile"
            className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-eco-purple/40"
          >
            <img src={owner.avatar} alt="" className="h-14 w-14 rounded-full object-cover" />
            <div className="flex-1">
              <p className="font-medium text-white">{owner.name}</p>
              <p className="text-xs text-eco-muted">{owner.location}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-amber-300">
                <Star className="h-3.5 w-3.5 fill-current" />
                {owner.rating} · {owner.completedSwaps} swaps
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setRequested(true)}
              className="gradient-btn flex flex-1 items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-white min-w-[160px]"
            >
              <MessageCircle className="h-4 w-4" />
              {requested ? 'Request sent!' : 'Request Swap'}
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(item.id)}
              className={cn(
                'rounded-xl border px-4 py-3.5 transition',
                liked
                  ? 'border-eco-emerald/50 bg-eco-emerald/20 text-eco-emerald'
                  : 'border-white/10 bg-white/5 text-white hover:bg-white/10'
              )}
            >
              <Heart className={cn('h-5 w-5', liked && 'fill-current')} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
