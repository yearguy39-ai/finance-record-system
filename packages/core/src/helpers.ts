import type { Transaction, TransactionType } from './types'

/** Format money for display */
export function formatMoney(amount: number, currency = 'USD', locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount)
}

/** Signed amount helper: expense is negative for balance calculations */
export function signedAmount(type: TransactionType, amount: number): number {
  if (type === 'expense') return -Math.abs(amount)
  if (type === 'income') return Math.abs(amount)
  return amount // transfer handled separately
}

/** Group transactions by month (YYYY-MM) */
export function groupByMonth(transactions: Transaction[]): Record<string, Transaction[]> {
  return transactions.reduce((acc, t) => {
    const key = t.date.slice(0, 7)
    if (!acc[key]) acc[key] = []
    acc[key].push(t)
    return acc
  }, {} as Record<string, Transaction[]>)
}

/** Sum of signed amounts */
export function sumTransactions(transactions: Transaction[]): number {
  return transactions.reduce((sum, t) => sum + signedAmount(t.type, t.amount), 0)
}
