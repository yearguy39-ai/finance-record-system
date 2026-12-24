'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { formatMoney } from '@finance/core'
import type { Account } from '@finance/core'

const ACCOUNT_TYPES = ['checking', 'savings', 'credit', 'cash', 'investment', 'other'] as const

export default function AccountsPage() {
  const [loading, setLoading] = useState(true)
  const [accounts, setAccounts] = useState<Account[]>([])
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const [name, setName] = useState('')
  const [type, setType] = useState<typeof ACCOUNT_TYPES[number]>('checking')
  const [balance, setBalance] = useState('0')
  const [currency, setCurrency] = useState('USD')

  async function load(userId: string) {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true)
      .order('name')

    if (error) setError(error.message)
    else setAccounts((data as Account[]) || [])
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

    const { error } = await supabase.from('accounts').insert({
      user_id: user.id,
      name,
      type,
      balance: parseFloat(balance) || 0,
      currency,
    })

    setSaving(false)

    if (error) {
      setError(error.message)
      return
    }

    setName('')
    setType('checking')
    setBalance('0')
    setShowForm(false)
    await load(user.id)
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this account?')) return
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from('accounts').update({ is_active: false }).eq('id', id).eq('user_id', user.id)
    await load(user.id)
  }

  if (loading) return <div className="text-slate-500">Loading accounts…</div>

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Accounts</h2>
        <button className="btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add account'}
        </button>
      </div>

      {error && <div className="error-box">{error}</div>}

      {showForm && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 className="section-title">New Account</h3>
          <form onSubmit={handleCreate} className="form-grid">
            <div>
              <label className="label">Name</label>
              <input className="input" required value={name} onChange={e => setName(e.target.value)} placeholder="Main Checking" />
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={type} onChange={e => setType(e.target.value as any)}>
                {ACCOUNT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Opening Balance</label>
              <input className="input" type="number" step="0.01" value={balance} onChange={e => setBalance(e.target.value)} />
            </div>
            <div>
              <label className="label">Currency</label>
              <input className="input" value={currency} onChange={e => setCurrency(e.target.value)} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <button className="btn" type="submit" disabled={saving}>
                {saving ? 'Saving…' : 'Create account'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        {accounts.length === 0 ? (
          <p className="text-muted">No accounts yet. Create your first one.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Balance</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {accounts.map(a => (
                <tr key={a.id}>
                  <td><strong>{a.name}</strong></td>
                  <td>{a.type}</td>
                  <td>{formatMoney(Number(a.balance), a.currency)}</td>
                  <td>
                    <button className="btn-link text-red" onClick={() => handleDelete(a.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
