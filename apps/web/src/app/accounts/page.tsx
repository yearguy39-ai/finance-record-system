export default function AccountsPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Accounts</h2>
        <button className="btn">+ Add account</button>
      </div>

      <div className="card">
        <p style={{ color: '#64748b' }}>
          Accounts will appear here after you connect Supabase and create them.
        </p>
      </div>
    </div>
  )
}
