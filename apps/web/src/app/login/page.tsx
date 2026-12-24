'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) window.location.href = '/'
    })
  }, [])

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    })

    setLoading(false)

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Check your email for the magic link.')
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '3rem auto' }}>
      <div className="card">
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
          Sign in
        </h2>
        <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
          Enter your email and we will send you a magic link.
        </p>

        <form onSubmit={handleMagicLink}>
          <label className="label">Email</label>
          <input
            className="input"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{ marginBottom: '1rem' }}
          />
          <button className="btn" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Sending…' : 'Send magic link'}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: message.includes('Check') ? '#16a34a' : '#dc2626' }}>
            {message}
          </p>
        )}
      </div>
    </div>
  )
}
