export default function TransactionsPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Transactions</h2>
        <button className="btn">+ Add transaction</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
                No transactions yet. Connect Supabase and create your first record.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
