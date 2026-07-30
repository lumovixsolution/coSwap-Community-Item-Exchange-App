import {
  ArrowLeftRight,
  Leaf,
  Package,
  Heart,
  Trophy,
  Flame,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { motion } from 'framer-motion'
import StatisticsCard from '../components/StatisticsCard'
import Badge from '../components/Badge'
import { useApp } from '../context/AppContext'
import { activityData, achievements } from '../data'

const iconMap = {
  Leaf,
  Trophy,
  ShieldCheck,
  Star,
  Flame,
  Package,
}

export default function Dashboard() {
  const { user, wishlist } = useApp()
  const maxSwaps = Math.max(...activityData.map((d) => d.swaps))

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-eco-muted">Your impact at a glance, {user.name.split(' ')[0]}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatisticsCard
          title="Total swaps"
          value={user.completedSwaps}
          subtitle="+6 this month"
          icon={ArrowLeftRight}
          accent="purple"
        />
        <StatisticsCard
          title="Saved CO₂"
          value={`${user.co2Saved}kg`}
          subtitle="Equivalent to 12 trees"
          icon={Leaf}
          accent="emerald"
        />
        <StatisticsCard
          title="Listed items"
          value={user.listedItems}
          subtitle="2 pending swaps"
          icon={Package}
          accent="purple"
        />
        <StatisticsCard
          title="Wishlist"
          value={wishlist.length}
          subtitle="Items you love"
          icon={Heart}
          accent="emerald"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="glass rounded-3xl p-6 lg:col-span-3">
          <h2 className="font-display text-lg font-semibold">Weekly activity</h2>
          <p className="mt-1 text-xs text-eco-muted">Completed swaps this week (UI demo)</p>
          <div className="mt-8 flex h-48 items-end gap-3 sm:gap-4">
            {activityData.map((day) => (
              <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(day.swaps / maxSwaps) * 100}%` }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="w-full max-w-[40px] rounded-t-xl bg-gradient-to-t from-eco-purple to-eco-emerald"
                />
                <span className="text-xs text-eco-muted">{day.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold">Achievement badges</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {achievements.map((a) => {
              const Icon = iconMap[a.icon] || Trophy
              return (
                <div
                  key={a.id}
                  className={`rounded-2xl border p-3 ${
                    a.unlocked
                      ? 'border-eco-emerald/30 bg-eco-emerald/10'
                      : 'border-white/5 bg-white/[0.02] opacity-50'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${a.unlocked ? 'text-eco-emerald' : 'text-eco-muted'}`}
                  />
                  <p className="mt-2 text-sm font-medium text-white">{a.name}</p>
                  <p className="mt-0.5 text-[11px] text-eco-muted">{a.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl p-6">
        <h2 className="font-display text-lg font-semibold">Community ranking</h2>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Badge variant="emerald">Top 5% swapper</Badge>
          <Badge>Eco Warrior</Badge>
          <Badge variant="amber">Level 12</Badge>
          <p className="text-sm text-eco-muted">
            Keep swapping to climb the leaderboard and unlock Green Streak.
          </p>
        </div>
      </div>
    </div>
  )
}
