import { cn } from '../utils/helpers'

export default function Badge({ children, variant = 'purple', className = '' }) {
  const variants = {
    purple: 'bg-eco-purple/20 text-eco-purple-light border-eco-purple/30',
    emerald: 'bg-eco-emerald/20 text-eco-emerald border-eco-emerald/30',
    amber: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    muted: 'bg-white/5 text-eco-muted border-white/10',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant] || variants.purple,
        className
      )}
    >
      {children}
    </span>
  )
}
