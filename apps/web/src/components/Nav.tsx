'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { signOut } from '@/lib/auth'

export function Nav() {
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-semibold tracking-tight">
          Finance Records
        </a>
        <nav className="flex items-center gap-4 text-sm">
          {email ? (
            <>
              <a href="/" className="hover:underline">Dashboard</a>
              <a href="/transactions" className="hover:underline">Transactions</a>
              <a href="/accounts" className="hover:underline">Accounts</a>
              <a href="/categories" className="hover:underline">Categories</a>
              <span className="text-slate-500 hidden sm:inline">{email}</span>
              <button onClick={() => signOut()} className="btn btn-outline text-sm">
                Sign out
              </button>
            </>
          ) : (
            <a href="/login" className="btn text-sm">Sign in</a>
          )}
        </nav>
      </div>
    </header>
  )
}
