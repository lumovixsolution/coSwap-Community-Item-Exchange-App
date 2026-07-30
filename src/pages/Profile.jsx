import { Link } from 'react-router-dom'
import { MapPin, Star, Pencil, BadgeCheck } from 'lucide-react'
import ItemCard from '../components/ItemCard'
import Badge from '../components/Badge'
import { useApp } from '../context/AppContext'
import { enrichedItems, reviews, getUserById } from '../data'

export default function Profile() {
  const { user } = useApp()
  const listed = enrichedItems.filter((i) => i.ownerId === user.id)

  return (
    <div className="space-y-8">
      <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-eco-purple/40 to-eco-emerald/30" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-28 w-28 rounded-3xl object-cover ring-4 ring-eco-bg"
          />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-3xl font-bold">{user.name}</h1>
              <BadgeCheck className="h-5 w-5 text-eco-emerald" />
            </div>
            <p className="mt-1 text-sm text-eco-muted">@{user.username}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-eco-muted">{user.bio}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-eco-muted">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4 text-eco-emerald" />
                {user.location}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Star className="h-4 w-4 fill-current" />
                {user.rating} ({user.reviews} reviews)
              </span>
              <span>{user.completedSwaps} completed swaps</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {user.badges.map((b) => (
                <Badge key={b} variant="emerald">
                  {b}
                </Badge>
              ))}
            </div>
          </div>
          <Link
            to="/profile/edit"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium hover:bg-white/10"
          >
            <Pencil className="h-4 w-4" />
            Edit profile
          </Link>
        </div>
      </div>

      <section>
        <h2 className="mb-4 font-display text-xl font-semibold">Reviews</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {reviews.map((r) => {
            const reviewer = getUserById(r.userId)
            return (
              <div key={r.id} className="glass rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <img src={reviewer.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-medium text-white">{reviewer.name}</p>
                    <div className="flex items-center gap-1 text-xs text-amber-300">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <span className="ml-auto text-xs text-eco-muted">{r.date}</span>
                </div>
                <p className="mt-3 text-sm text-eco-muted">{r.text}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-xl font-semibold">Listed items</h2>
        {listed.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-sm text-eco-muted">
            No listed items yet.{' '}
            <Link to="/add-item" className="text-eco-emerald hover:underline">
              Add one
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {listed.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
