import { formatMoney } from '@finance/core'

export default function DashboardPage() {
  // Placeholder UI – connect real data after auth + env are set
  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>
        Dashboard
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Total Balance</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 600 }}>{formatMoney(0)}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.875rem', color: '#64748b' }}>This Month Income</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 600, color: '#16a34a' }}>{formatMoney(0)}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.875rem', color: '#64748b' }}>This Month Expense</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 600, color: '#dc2626' }}>{formatMoney(0)}</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Getting started</h3>
        <ol style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code>apps/web/.env.local</code></li>
          <li>Run the two SQL migrations in your Supabase SQL Editor</li>
          <li>Enable Email auth in Supabase Authentication settings</li>
          <li>Add real data-fetching in this page using <code>@finance/supabase</code> queries</li>
        </ol>
      </div>
    </div>
  )
}
