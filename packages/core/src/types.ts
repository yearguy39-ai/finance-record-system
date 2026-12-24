/** Core domain types – keep pure, no Supabase imports */

export type TransactionType = 'income' | 'expense' | 'transfer'

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  created_at: string
}

export interface Account {
  id: string
  user_id: string
  name: string
  type: 'checking' | 'savings' | 'credit' | 'cash' | 'investment' | 'other'
  currency: string
  balance: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  user_id: string
  name: string
  type: 'income' | 'expense'
  color: string | null
  icon: string | null
  parent_id: string | null
  created_at: string
}

export interface Transaction {
  id: string
  user_id: string
  account_id: string
  category_id: string | null
  type: TransactionType
  amount: number
  currency: string
  description: string | null
  notes: string | null
  date: string // YYYY-MM-DD
  created_at: string
  updated_at: string
}

export interface CreateTransactionInput {
  account_id: string
  category_id?: string | null
  type: TransactionType
  amount: number
  currency?: string
  description?: string
  notes?: string
  date: string
}

export interface CreateAccountInput {
  name: string
  type: Account['type']
  currency?: string
  balance?: number
}

export interface CreateCategoryInput {
  name: string
  type: 'income' | 'expense'
  color?: string
  icon?: string
  parent_id?: string | null
}
