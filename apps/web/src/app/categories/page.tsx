'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import type { Category } from '@finance/core'

export default function CategoriesPage() {
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<Category[]>([])
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const [name, setName] = useState('')
  const [type, setType] = useState<'income' | 'expense'>('expense')

  async function load(userId: string) {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('user_id', userId)
      .order('type')
      .order('name')

    if (error) setError(error.message)
    else setCategories((data as Category[]) || [])
    setLoading(false)
  }

  useEffect(() => {
    async function init() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        window.location.href = '/login'
        return
      }
      await load(user.id)
    }
    init()
  }, [])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { error } = await supabase.from('categories').insert({
      user_id: user.id,
      name,
      type,
    })

    setSaving(false)

    if (error) {
      setError(error.message)
      return
    }

    setName('')
    setShowForm(false)
    await load(user.id)
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this category?')) return
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from('categories').delete().eq('id', id).eq('user_id', user.id)
    await load(user.id)
  }

  if (loading) return <div className="text-slate-500">Loading categories…</div>

  const incomeCats = categories.filter(c => c.type === 'income')
  const expenseCats = categories.filter(c => c.type === 'expense')

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Categories</h2>
        <button className="btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add category'}
        </button>
      </div>

      {error && <div className="error-box">{error}</div>}

      {showForm && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 className="section-title">New Category</h3>
          <form onSubmit={handleCreate} className="form-grid">
            <div>
              <label className="label">Name</label>
              <input className="input" required value={name} onChange={e => setName(e.target.value)} placeholder="Food, Salary, Rent…" />
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={type} onChange={e => setType(e.target.value as any)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <button className="btn" type="submit" disabled={saving}>
                {saving ? 'Saving…' : 'Create category'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="stats-grid">
        <div className="card">
          <h3 className="section-title">Expense Categories</h3>
          {expenseCats.length === 0 ? (
            <p className="text-muted">None yet</p>
          ) : (
            <ul className="cat-list">
              {expenseCats.map(c => (
                <li key={c.id}>
                  <span>{c.name}</span>
                  <button className="btn-link text-red" onClick={() => handleDelete(c.id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <h3 className="section-title">Income Categories</h3>
          {incomeCats.length === 0 ? (
            <p className="text-muted">None yet</p>
          ) : (
            <ul className="cat-list">
              {incomeCats.map(c => (
                <li key={c.id}>
                  <span>{c.name}</span>
                  <button className="btn-link text-red" onClick={() => handleDelete(c.id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
