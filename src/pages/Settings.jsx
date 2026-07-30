import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  Mail,
  Moon,
  MapPin,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cn } from '../utils/helpers'

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-6 w-11 rounded-full transition',
        checked ? 'bg-gradient-to-r from-eco-purple to-eco-emerald' : 'bg-white/15'
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 h-5 w-5 rounded-full bg-white transition',
          checked ? 'left-5.5' : 'left-0.5'
        )}
        style={{ left: checked ? '1.35rem' : '0.125rem' }}
      />
    </button>
  )
}

export default function Settings() {
  const { user, updateProfile, logout } = useApp()
  const navigate = useNavigate()
  const [prefs, setPrefs] = useState(user.preferences || {
    notifications: true,
    emailUpdates: true,
    darkMode: true,
    locationSharing: true,
  })

  const setPref = (key, value) => {
    const next = { ...prefs, [key]: value }
    setPrefs(next)
    updateProfile({ preferences: next })
  }

  const toggles = [
    { key: 'notifications', label: 'Push notifications', desc: 'Swap requests and messages', icon: Bell },
    { key: 'emailUpdates', label: 'Email updates', desc: 'Weekly eco digest', icon: Mail },
    { key: 'darkMode', label: 'Dark mode', desc: 'Always on for EcoSwap', icon: Moon },
    { key: 'locationSharing', label: 'Location sharing', desc: 'Show distance on listings', icon: MapPin },
  ]

  const links = [
    { label: 'Privacy & safety', icon: Shield },
    { label: 'Help & support', icon: HelpCircle },
  ]

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-eco-muted">Manage preferences and account</p>
      </div>

      <div className="glass space-y-1 rounded-3xl p-2">
        {toggles.map(({ key, label, desc, icon: Icon }) => (
          <div key={key} className="flex items-center gap-4 rounded-2xl px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-eco-purple-light">
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{label}</p>
              <p className="text-xs text-eco-muted">{desc}</p>
            </div>
            <Toggle checked={!!prefs[key]} onChange={(v) => setPref(key, v)} />
          </div>
        ))}
      </div>

      <div className="glass space-y-1 rounded-3xl p-2">
        {links.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left hover:bg-white/5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-eco-muted">
              <Icon className="h-5 w-5" />
            </div>
            <span className="flex-1 text-sm font-medium text-white">{label}</span>
            <ChevronRight className="h-4 w-4 text-eco-muted" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          logout()
          navigate('/login')
        }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 py-3.5 text-sm font-semibold text-red-300 hover:bg-red-500/20"
      >
        <LogOut className="h-4 w-4" />
        Log out
      </button>
    </div>
  )
}
