import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from './database.types'
import type {
  Account,
  Category,
  Transaction,
  CreateAccountInput,
  CreateCategoryInput,
  CreateTransactionInput,
} from '@finance/core'

type Client = SupabaseClient<Database>

// ---------- Accounts ----------

export async function listAccounts(client: Client, userId: string) {
  const { data, error } = await client
    .from('accounts')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .order('name')
  if (error) throw error
  return data as Account[]
}

export async function createAccount(client: Client, userId: string, input: CreateAccountInput) {
  const { data, error } = await client
    .from('accounts')
    .insert({
      user_id: userId,
      name: input.name,
      type: input.type,
      currency: input.currency ?? 'USD',
      balance: input.balance ?? 0,
    })
    .select()
    .single()
  if (error) throw error
  return data as Account
}

// ---------- Categories ----------

export async function listCategories(client: Client, userId: string) {
  const { data, error } = await client
    .from('categories')
    .select('*')
    .eq('user_id', userId)
    .order('name')
  if (error) throw error
  return data as Category[]
}

export async function createCategory(client: Client, userId: string, input: CreateCategoryInput) {
  const { data, error } = await client
    .from('categories')
    .insert({
      user_id: userId,
      name: input.name,
      type: input.type,
      color: input.color ?? null,
      icon: input.icon ?? null,
      parent_id: input.parent_id ?? null,
    })
    .select()
    .single()
  if (error) throw error
  return data as Category
}

// ---------- Transactions ----------

export async function listTransactions(
  client: Client,
  userId: string,
  opts?: { limit?: number; from?: string; to?: string }
) {
  let query = client
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false })

  if (opts?.from) query = query.gte('date', opts.from)
  if (opts?.to) query = query.lte('date', opts.to)
  if (opts?.limit) query = query.limit(opts.limit)

  const { data, error } = await query
  if (error) throw error
  return data as Transaction[]
}

export async function createTransaction(
  client: Client,
  userId: string,
  input: CreateTransactionInput
) {
  const { data, error } = await client
    .from('transactions')
    .insert({
      user_id: userId,
      account_id: input.account_id,
      category_id: input.category_id ?? null,
      type: input.type,
      amount: input.amount,
      currency: input.currency ?? 'USD',
      description: input.description ?? null,
      notes: input.notes ?? null,
      date: input.date,
    })
    .select()
    .single()
  if (error) throw error
  return data as Transaction
}

export async function deleteTransaction(client: Client, id: string, userId: string) {
  const { error } = await client
    .from('transactions')
    .delete()
    .eq('id', id)
    .eq('user_id', userId)
  if (error) throw error
}
