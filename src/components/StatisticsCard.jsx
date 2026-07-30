import { motion } from 'framer-motion'
import { cn } from '../utils/helpers'

export default function StatisticsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'purple',
  className = '',
}) {
  const accents = {
    purple: 'from-eco-purple/30 to-eco-purple/5 text-eco-purple-light',
    emerald: 'from-eco-emerald/30 to-eco-emerald/5 text-eco-emerald',
    mixed: 'from-eco-purple/25 to-eco-emerald/15 text-white',
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className={cn('glass relative overflow-hidden rounded-2xl p-5', className)}
    >
      <div
        className={cn(
          'absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-60 blur-2xl',
          accent === 'emerald' ? 'from-eco-emerald to-transparent' : 'from-eco-purple to-transparent'
        )}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-eco-muted">{title}</p>
          <p className="mt-2 font-display text-3xl font-bold text-white">{value}</p>
          {subtitle ? <p className="mt-1 text-xs text-eco-muted">{subtitle}</p> : null}
        </div>
        {Icon ? (
          <div
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br',
              accents[accent]
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
      </div>
    </motion.div>
  )
}
