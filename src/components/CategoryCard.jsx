import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { cn } from '../utils/helpers'

export default function CategoryCard({ category, className = '', onClick }) {
  const Icon = Icons[category.icon] || Icons.Package

  const content = (
    <>
      <div
        className="flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{ background: `${category.color}22`, color: category.color }}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <h3 className="font-display text-sm font-semibold text-white">{category.name}</h3>
        <p className="mt-1 text-xs text-eco-muted">{category.count} items</p>
      </div>
    </>
  )

  const classes = cn(
    'glass flex flex-col items-center gap-3 rounded-2xl p-5 text-center transition hover:border-eco-purple/40',
    className
  )

  return (
    <motion.div whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {onClick ? (
        <button type="button" onClick={onClick} className={cn(classes, 'w-full')}>
          {content}
        </button>
      ) : (
        <Link to={`/categories?cat=${category.id}`} className={classes}>
          {content}
        </Link>
      )}
    </motion.div>
  )
}
