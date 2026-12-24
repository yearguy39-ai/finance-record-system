'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { formatMoney, signedAmount } from '@finance/core'
import type { Account, Transaction } from '@finance/core'

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [accounts, setAccounts] = useState<Account[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        window.location.href = '/login'
        return
      }

      setUser(user)

      const [accRes, txRes] = await Promise.all([
        supabase.from('accounts').select('*').eq('user_id', user.id).eq('is_active', true).order('name'),
        supabase.from('transactions').select('*').eq('user_id', user.id).order('date', { ascending: false }).limit(10),
      ])

      if (accRes.error) setError(accRes.error.message)
      if (txRes.error) setError(txRes.error.message)

      setAccounts((accRes.data as Account[]) || [])
      setTransactions((txRes.data as Transaction[]) || [])
      setLoading(false)
    }

    load()
  }, [])

  if (loading) {
    return <div className="text-slate-500">Loading dashboard…</div>
  }

  const totalBalance = accounts.reduce((sum, a) => sum + Number(a.balance), 0)

  const now = new Date()
  const monthStart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`

  const thisMonth = transactions.filter(t => t.date >= monthStart)
  const income = thisMonth
    .filter(t => t.type === 'income')
    .reduce((s, t) => s + Number(t.amount), 0)
  const expense = thisMonth
    .filter(t => t.type === 'expense')
    .reduce((s, t) => s + Number(t.amount), 0)

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>

      {error && <div className="error-box">{error}</div>}

      <div className="stats-grid">
        <div className="card">
          <div className="stat-label">Total Balance</div>
          <div className="stat-value">{formatMoney(totalBalance)}</div>
        </div>
        <div className="card">
          <div className="stat-label">This Month Income</div>
          <div className="stat-value text-green">{formatMoney(income)}</div>
        </div>
        <div className="card">
          <div className="stat-label">This Month Expense</div>
          <div className="stat-value text-red">{formatMoney(expense)}</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3 className="section-title">Recent Transactions</h3>
        {transactions.length === 0 ? (
          <p className="text-muted">No transactions yet. <a href="/transactions">Add one</a></p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>{t.description || '—'}</td>
                  <td>
                    <span className={`badge badge-${t.type}`}>{t.type}</span>
                  </td>
                  <td className={t.type === 'expense' ? 'text-red' : t.type === 'income' ? 'text-green' : ''}>
                    {formatMoney(Number(t.amount))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3 className="section-title">Accounts</h3>
        {accounts.length === 0 ? (
          <p className="text-muted">No accounts yet. <a href="/accounts">Create one</a></p>
        ) : (
          <div className="accounts-list">
            {accounts.map(a => (
              <div key={a.id} className="account-item">
                <div>
                  <strong>{a.name}</strong>
                  <span className="text-muted" style={{ marginLeft: 8 }}>{a.type}</span>
                </div>
                <div className="font-semibold">{formatMoney(Number(a.balance), a.currency)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
