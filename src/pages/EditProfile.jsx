import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function EditProfile() {
  const { user, updateProfile } = useApp()
  const navigate = useNavigate()
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name: user.name,
    username: user.username,
    email: user.email || '',
    phone: user.phone || '',
    bio: user.bio,
    location: user.location,
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => navigate('/profile'), 1000)
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <button
        type="button"
        onClick={() => navigate('/profile')}
        className="inline-flex items-center gap-2 text-sm text-eco-muted hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Back to profile
      </button>

      <div>
        <h1 className="font-display text-3xl font-bold">Edit Profile</h1>
        <p className="mt-1 text-sm text-eco-muted">Update how the community sees you</p>
      </div>

      <form onSubmit={handleSubmit} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <img src={user.avatar} alt="" className="h-20 w-20 rounded-2xl object-cover" />
          <button
            type="button"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
          >
            Change photo
          </button>
        </div>

        {[
          { key: 'name', label: 'Full name' },
          { key: 'username', label: 'Username' },
          { key: 'email', label: 'Email', type: 'email' },
          { key: 'phone', label: 'Phone' },
          { key: 'location', label: 'Location' },
        ].map((field) => (
          <div key={field.key}>
            <label className="mb-1.5 block text-xs font-medium text-eco-muted">{field.label}</label>
            <input
              type={field.type || 'text'}
              value={form[field.key]}
              onChange={set(field.key)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-eco-purple/50"
            />
          </div>
        ))}

        <div>
          <label className="mb-1.5 block text-xs font-medium text-eco-muted">Bio</label>
          <textarea
            rows={4}
            value={form.bio}
            onChange={set('bio')}
            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-eco-purple/50"
          />
        </div>

        <button type="submit" className="gradient-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-white">
          {saved ? (
            <>
              <CheckCircle2 className="h-5 w-5" /> Saved
            </>
          ) : (
            'Save changes'
          )}
        </button>
      </form>
    </div>
  )
}
