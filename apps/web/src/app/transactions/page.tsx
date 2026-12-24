'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { formatMoney } from '@finance/core'
import type { Account, Category, Transaction } from '@finance/core'

export default function TransactionsPage() {
  const [loading, setLoading] = useState(true)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [accounts, setAccounts] = useState<Account[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const [accountId, setAccountId] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [type, setType] = useState<'income' | 'expense'>('expense')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))

  async function load(userId: string) {
    const supabase = createClient()
    const [txRes, accRes, catRes] = await Promise.all([
      supabase.from('transactions').select('*').eq('user_id', userId).order('date', { ascending: false }).limit(50),
      supabase.from('accounts').select('*').eq('user_id', userId).eq('is_active', true).order('name'),
      supabase.from('categories').select('*').eq('user_id', userId).order('name'),
    ])

    if (txRes.error) setError(txRes.error.message)
    setTransactions((txRes.data as Transaction[]) || [])
    setAccounts((accRes.data as Account[]) || [])
    setCategories((catRes.data as Category[]) || [])

    if (accRes.data && accRes.data.length > 0 && !accountId) {
      setAccountId(accRes.data[0].id)
    }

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

    const { error } = await supabase.from('transactions').insert({
      user_id: user.id,
      account_id: accountId,
      category_id: categoryId || null,
      type,
      amount: parseFloat(amount),
      description: description || null,
      date,
    })

    setSaving(false)

    if (error) {
      setError(error.message)
      return
    }

    // Reset form
    setAmount('')
    setDescription('')
    setShowForm(false)
    await load(user.id)
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this transaction?')) return
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from('transactions').delete().eq('id', id).eq('user_id', user.id)
    await load(user.id)
  }

  const filteredCategories = categories.filter(c => c.type === type)

  if (loading) return <div className="text-slate-500">Loading transactions…</div>

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Transactions</h2>
        <button className="btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add transaction'}
        </button>
      </div>

      {error && <div className="error-box">{error}</div>}

      {showForm && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 className="section-title">New Transaction</h3>
          <form onSubmit={handleCreate} className="form-grid">
            <div>
              <label className="label">Type</label>
              <select className="input" value={type} onChange={e => setType(e.target.value as any)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label className="label">Amount</label>
              <input className="input" type="number" step="0.01" required min="0.01" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            <div>
              <label className="label">Account</label>
              <select className="input" required value={accountId} onChange={e => setAccountId(e.target.value)}>
                {accounts.length === 0 && <option value="">No accounts – create one first</option>}
                {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Category</label>
              <select className="input" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                <option value="">— None —</option>
                {filteredCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Date</label>
              <input className="input" type="date" required value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div>
              <label className="label">Description</label>
              <input className="input" value={description} onChange={e => setDescription(e.target.value)} placeholder="Coffee, Salary, etc." />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <button className="btn" type="submit" disabled={saving || accounts.length === 0}>
                {saving ? 'Saving…' : 'Add transaction'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        {transactions.length === 0 ? (
          <p className="text-muted">No transactions yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>{t.description || '—'}</td>
                  <td><span className={`badge badge-${t.type}`}>{t.type}</span></td>
                  <td className={t.type === 'expense' ? 'text-red' : 'text-green'}>
                    {formatMoney(Number(t.amount))}
                  </td>
                  <td>
                    <button className="btn-link text-red" onClick={() => handleDelete(t.id)}>Delete</button>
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
