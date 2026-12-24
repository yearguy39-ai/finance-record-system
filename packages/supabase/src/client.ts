import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export function createClient() {
  return createSupabaseClient<Database>(supabaseUrl, supabaseAnonKey)
}

/** Browser / client-side helper */
export function createBrowserClient() {
  return createClient()
}

/** Server-side helper (same client for now; later can use service role if needed) */
export function createServerClient() {
  return createClient()
}
