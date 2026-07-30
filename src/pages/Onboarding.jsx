import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Leaf, Recycle, MapPinned, BarChart3 } from 'lucide-react'
import { onboardingSlides } from '../data'
import { useApp } from '../context/AppContext'

const icons = [Recycle, MapPinned, BarChart3]

export default function Onboarding() {
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()
  const { completeOnboarding } = useApp()
  const slide = onboardingSlides[index]
  const Icon = icons[index]
  const isLast = index === onboardingSlides.length - 1

  const finish = () => {
    completeOnboarding()
    navigate('/register')
  }

  const next = () => {
    if (isLast) finish()
    else setIndex((i) => i + 1)
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-eco-purple to-eco-emerald">
            <Leaf className="h-4 w-4 text-white" />
          </div>
          <span className="font-display font-bold">EcoSwap</span>
        </div>
        <button type="button" onClick={finish} className="text-sm text-eco-muted hover:text-white">
          Skip
        </button>
      </div>

      <div className="glass relative overflow-hidden rounded-3xl p-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={`mx-auto flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br ${slide.accent}`}
            >
              <Icon className="h-12 w-12 text-white" />
            </div>
            <h2 className="mt-8 font-display text-2xl font-bold text-white">{slide.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-eco-muted">{slide.description}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-2">
          {onboardingSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-8 bg-gradient-to-r from-eco-purple to-eco-emerald' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={next}
        className="gradient-btn mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 font-semibold text-white"
      >
        {isLast ? 'Get Started' : 'Continue'}
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  )
}
