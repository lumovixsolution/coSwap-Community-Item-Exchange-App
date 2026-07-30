import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Leaf, Eye, EyeOff } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Login() {
  const [email, setEmail] = useState('ava@ecoswap.app')
  const [password, setPassword] = useState('password')
  const [show, setShow] = useState(false)
  const { login } = useApp()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    login(email)
    navigate('/home')
  }

  return (
    <div className="glass w-full max-w-md rounded-3xl p-8">
      <div className="mb-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-purple to-eco-emerald">
          <Leaf className="h-7 w-7 text-white" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-eco-muted">Sign in to continue swapping sustainably</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-eco-muted">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-eco-purple/50"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-eco-muted">Password</label>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-11 text-sm focus:border-eco-purple/50"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-eco-muted"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className="flex justify-end">
          <button type="button" className="text-xs text-eco-emerald hover:underline">
            Forgot password?
          </button>
        </div>
        <button type="submit" className="gradient-btn w-full rounded-xl py-3.5 font-semibold text-white">
          Sign In
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-eco-muted">
        New to EcoSwap?{' '}
        <Link to="/register" className="font-medium text-eco-purple-light hover:underline">
          Create account
        </Link>
      </p>
    </div>
  )
}
