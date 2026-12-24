import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Finance Record System',
  description: 'Manage your finance records',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-50 text-slate-900">
          <header className="border-b bg-white">
            <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
              <h1 className="text-xl font-semibold tracking-tight">Finance Records</h1>
              <nav className="flex gap-4 text-sm">
                <a href="/" className="hover:underline">Dashboard</a>
                <a href="/transactions" className="hover:underline">Transactions</a>
                <a href="/accounts" className="hover:underline">Accounts</a>
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </div>
      </body>
    </html>
  )
}
