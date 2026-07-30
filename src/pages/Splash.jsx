import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Leaf } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Splash() {
  const navigate = useNavigate()
  const { isAuthenticated, hasOnboarded } = useApp()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasOnboarded) navigate('/onboarding', { replace: true })
      else if (!isAuthenticated) navigate('/login', { replace: true })
      else navigate('/home', { replace: true })
    }, 2400)
    return () => clearTimeout(timer)
  }, [navigate, isAuthenticated, hasOnboarded])

  return (
    <div className="bg-mesh flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 14 }}
        className="flex flex-col items-center"
      >
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-eco-purple to-eco-emerald shadow-[0_0_60px_rgba(124,58,237,0.45)]"
        >
          <Leaf className="h-12 w-12 text-white" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 font-display text-4xl font-bold tracking-tight sm:text-5xl"
        >
          Eco<span className="gradient-text">Swap</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-3 text-sm text-eco-muted"
        >
          Swap smarter. Live greener.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 1, width: 140 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-12 h-1 overflow-hidden rounded-full bg-white/10"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-eco-purple to-eco-emerald"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  )
}
