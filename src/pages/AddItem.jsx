import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ImagePlus, CheckCircle2 } from 'lucide-react'
import { categories } from '../data'

const empty = {
  name: '',
  category: 'electronics',
  condition: 'Good',
  description: '',
  preferredExchange: '',
  distance: 1,
}

export default function AddItem() {
  const [form, setForm] = useState(empty)
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => navigate('/home'), 1600)
  }

  if (submitted) {
    return (
      <div className="glass mx-auto flex max-w-md flex-col items-center rounded-3xl p-12 text-center">
        <CheckCircle2 className="h-14 w-14 text-eco-emerald" />
        <h2 className="mt-4 font-display text-2xl font-bold">Item listed!</h2>
        <p className="mt-2 text-sm text-eco-muted">Your item is now visible to the community.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Add Item</h1>
        <p className="mt-1 text-sm text-eco-muted">List something for the community to swap</p>
      </div>

      <form onSubmit={handleSubmit} className="glass space-y-5 rounded-3xl p-6 sm:p-8">
        <div className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-10 text-center transition hover:border-eco-purple/40">
          <ImagePlus className="h-10 w-10 text-eco-purple-light" />
          <p className="mt-3 text-sm font-medium text-white">Upload photos</p>
          <p className="mt-1 text-xs text-eco-muted">UI demo — images are mocked</p>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-eco-muted">Item name</label>
          <input
            required
            value={form.name}
            onChange={set('name')}
            placeholder="e.g. Vintage Camera"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-eco-purple/50"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-eco-muted">Category</label>
            <select
              value={form.category}
              onChange={set('category')}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-eco-muted">Condition</label>
            <select
              value={form.condition}
              onChange={set('condition')}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
            >
              {['Like New', 'Good', 'Fair'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-eco-muted">Description</label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={set('description')}
            placeholder="Tell others about the item..."
            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-eco-purple/50"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-eco-muted">
            Preferred exchange (comma separated)
          </label>
          <input
            value={form.preferredExchange}
            onChange={set('preferredExchange')}
            placeholder="Books, Headphones, Plants"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:border-eco-purple/50"
          />
        </div>

        <button type="submit" className="gradient-btn w-full rounded-xl py-3.5 font-semibold text-white">
          Publish Item
        </button>
      </form>
    </div>
  )
}
