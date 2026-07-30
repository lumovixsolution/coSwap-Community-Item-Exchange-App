import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
  })
  const { register } = useApp()
  const navigate = useNavigate()

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    register(form)
    navigate('/home')
  }

  return (
    <div className="glass w-full max-w-md rounded-3xl p-8">
      <div className="mb-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-purple to-eco-emerald">
          <Leaf className="h-7 w-7 text-white" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold">Join EcoSwap</h1>
        <p className="mt-2 text-sm text-eco-muted">Start exchanging items with your community</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { key: 'name', label: 'Full name', type: 'text', placeholder: 'Ava Chen' },
          { key: 'username', label: 'Username', type: 'text', placeholder: 'avagreen' },
          { key: 'email', label: 'Email', type: 'email', placeholder: 'ava@email.com' },
          { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
        ].map((field) => (
          <div key={field.key}>
            <label className="mb-1.5 block text-xs font-medium text-eco-muted">{field.label}</label>
            <input
              type={field.type}
              required
              value={form[field.key]}
              onChange={set(field.key)}
              placeholder={field.placeholder}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-eco-muted/50 focus:border-eco-purple/50"
            />
          </div>
        ))}
        <button type="submit" className="gradient-btn w-full rounded-xl py-3.5 font-semibold text-white">
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-eco-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-eco-purple-light hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
